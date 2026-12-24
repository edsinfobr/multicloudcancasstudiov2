import express from "express";
import path from "path";
import fs from "fs";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import {
  ActiveCloudSecrets,
  RealCloudProvider,
  deleteCloudSession,
  getCloudSession,
  listSanitizedCloudSessions,
  sanitizeConnectionForClient,
  upsertCloudSession,
} from "./server/cloudSessionStore";
import {
  controlCloudResource,
  discoverCloudResources,
  verifyCloudConnection,
} from "./server/cloudAuthVerifier";
import {
  getTerraformJob,
  getTerraformStatus,
  readTerraformState,
  startTerraformJob,
  syncWorkspaceFiles,
} from "./server/terraformEngine";

dotenv.config();

async function startServer() {
  const app = express();
  const portArgIndex = process.argv.indexOf("--port");
  const portEqArg = process.argv.find((arg) => arg.startsWith("--port="));
  const cliPort =
    portEqArg
      ? parseInt(portEqArg.split("=")[1], 10)
      : portArgIndex !== -1 && process.argv[portArgIndex + 1]
        ? parseInt(process.argv[portArgIndex + 1], 10)
        : NaN;
  const isProd = process.env.NODE_ENV === "production";
  const defaultAppPort = process.env.DEFAULT_APP_PORT
    ? parseInt(process.env.DEFAULT_APP_PORT, 10)
    : NaN;
  const envPort = process.env.PORT ? parseInt(process.env.PORT, 10) : NaN;
  const PORT = !Number.isNaN(cliPort)
    ? cliPort
    : isProd
      ? !Number.isNaN(envPort)
        ? envPort
        : 3000
      : !Number.isNaN(defaultAppPort)
        ? defaultAppPort
        : 3000;

  app.use(express.json({ limit: "10mb" }));

  // Lazy / Safe initialization helper for Gemini
  const getAiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return null;
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  };

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Google OAuth Client Config endpoint
  app.get("/api/auth/google/config", (req, res) => {
    let clientId =
      process.env.GOOGLE_CLIENT_ID ||
      process.env.VITE_GOOGLE_CLIENT_ID ||
      process.env.OAUTH_CLIENT_ID ||
      process.env.CLIENT_ID ||
      "";

    if (!clientId) {
      try {
        const configPath = path.join(process.cwd(), "firebase-applet-config.json");
        if (fs.existsSync(configPath)) {
          const config = JSON.parse(fs.readFileSync(configPath, "utf-8"));
          if (config.oAuthClientId) {
            clientId = config.oAuthClientId;
          }
        }
      } catch (e) {
        console.warn("Could not read oAuthClientId from firebase-applet-config.json", e);
      }
    }

    res.json({ clientId });
  });

  // AI Prompt -> Architecture Generator
  app.post("/api/ai/generate-architecture", async (req, res) => {
    try {
      const ai = getAiClient();
      if (!ai) {
        return res.status(400).json({
          error: "GEMINI_API_KEY environment variable is missing. Please configure it in Settings.",
        });
      }

      const { prompt } = req.body;
      if (!prompt || typeof prompt !== "string") {
        return res.status(400).json({ error: "Prompt string is required" });
      }

      const systemInstruction = `You are a Principal Cloud Architect expert in AWS, Azure, GCP, OCI, MGC (Magalu Cloud), Huawei Cloud, and Alibaba Cloud.
Convert the user's architectural request into a structured cloud diagram payload.
Supported cloud providers: "aws", "azure", "gcp", "oci", "magalu", "huawei", "alibaba", "onprem", "generic".
Supported resource categories: "compute", "storage", "database", "networking", "security", "analytics", "ai", "container", "serverless", "devops".

Valid iconKey examples:
- AWS: "aws_ec2", "aws_eks", "aws_lambda", "aws_s3", "aws_rds", "aws_aurora", "aws_dynamodb", "aws_elasticache", "aws_alb", "aws_cloudfront", "aws_route53", "aws_waf", "aws_api_gateway", "aws_sqs", "aws_sns", "aws_vpc", "aws_nat_gateway", "aws_kms", "aws_cloudwatch"
- Azure: "azure_vm", "azure_aks", "azure_functions", "azure_blob", "azure_sql", "azure_cosmos", "azure_redis", "azure_app_gateway", "azure_front_door", "azure_openai", "azure_key_vault", "azure_entra_id", "azure_monitor"
- GCP: "gcp_compute", "gcp_gke", "gcp_cloud_run", "gcp_cloud_functions", "gcp_gcs", "gcp_cloudsql", "gcp_firestore", "gcp_bigquery", "gcp_memorystore", "gcp_pubsub", "gcp_cloud_load_balancing", "gcp_cloud_cdn", "gcp_cloud_armor", "gcp_vpc", "gcp_vertex_ai"
- OCI: "oci_compute", "oci_oke", "oci_autonomous_db", "oci_object_storage", "oci_load_balancer", "oci_vcn", "oci_vault"
- MGC (Magalu Cloud, provider "magalu"): "magalu_vm", "magalu_kubernetes", "magalu_container_registry", "magalu_block_storage", "magalu_object_storage", "magalu_vpc", "magalu_databases"
- Huawei Cloud (provider "huawei"): "huawei_ecs", "huawei_cce", "huawei_functiongraph", "huawei_obs", "huawei_evs", "huawei_rds", "huawei_gaussdb", "huawei_dcs", "huawei_vpc", "huawei_elb", "huawei_waf", "huawei_cdn", "huawei_modelarts", "huawei_dws"
- Alibaba Cloud (provider "alibaba"): "alibaba_ecs", "alibaba_ack", "alibaba_fc", "alibaba_oss", "alibaba_nas", "alibaba_rds", "alibaba_polardb", "alibaba_redis", "alibaba_vpc", "alibaba_slb", "alibaba_waf", "alibaba_cdn", "alibaba_pai", "alibaba_maxcompute"
- Generic: "generic_user", "generic_internet", "generic_firewall", "generic_load_balancer", "generic_server", "generic_database", "generic_cicd"

Container rules:
- Use types: "region", "vpc", "subnet", "resource_group", "compartment", "cloud_group", "cluster", "asg".
- Do NOT put CIDR addresses inside VPC/Subnet "name"; put them in the "cidrBlock" property.
- Leave clean vertical space at the top of containers (at least 95px below container y for VPC/Subnet, 70px for others) so headers never overlap child icons.
- Space nodes at least 160px apart horizontally and 150px apart vertically.`;

      const interaction = await ai.interactions.create({
        model: "gemini-helium",
        input: prompt,
        system_instruction: systemInstruction,
        store: false,
        generation_config: { thinking_level: "medium" },
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: {
            type: "object",
            properties: {
              title: { type: "string" },
              provider: { type: "string" },
              description: { type: "string" },
              containers: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    id: { type: "string" },
                    name: { type: "string" },
                    provider: { type: "string" },
                    type: { type: "string" },
                    cidrBlock: { type: "string" },
                    isPublicSubnet: { type: "boolean" },
                    borderStyle: { type: "string" },
                    color: { type: "string" },
                    x: { type: "number" },
                    y: { type: "number" },
                    width: { type: "number" },
                    height: { type: "number" },
                  },
                  required: ["id", "name", "provider", "type", "x", "y", "width", "height"],
                },
              },
              nodes: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    id: { type: "string" },
                    name: { type: "string" },
                    provider: { type: "string" },
                    category: { type: "string" },
                    iconKey: { type: "string" },
                    resourceType: { type: "string" },
                    containerId: { type: "string" },
                    x: { type: "number" },
                    y: { type: "number" },
                    specs: {
                      type: "object",
                      properties: {
                        instanceType: { type: "string" },
                        count: { type: "number" },
                        storageGb: { type: "number" },
                        region: { type: "string" },
                        isPublic: { type: "boolean" },
                      },
                    },
                  },
                  required: ["id", "name", "provider", "category", "iconKey", "x", "y"],
                },
              },
              links: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    id: { type: "string" },
                    from: { type: "string" },
                    to: { type: "string" },
                    label: { type: "string" },
                    protocol: { type: "string" },
                    style: { type: "string" },
                  },
                  required: ["id", "from", "to"],
                },
              },
            },
            required: ["title", "provider", "description", "containers", "nodes", "links"],
          },
        },
      });

      const json = JSON.parse(interaction.output_text || "{}");
      res.json({ success: true, diagram: json });
    } catch (err: any) {
      console.error("AI Generation Error:", err);
      res.status(500).json({ error: err.message || "Failed to generate architecture" });
    }
  });

  // AI Natural-Language Architecture Modifier (edits the EXISTING diagram in place)
  app.post("/api/ai/modify-architecture", async (req, res) => {
    try {
      const ai = getAiClient();
      if (!ai) {
        return res.status(400).json({
          error: "GEMINI_API_KEY não configurada. Verifique em Settings > Secrets.",
        });
      }

      const { diagram, instruction, recentHistory } = req.body || {};
      if (!instruction || typeof instruction !== "string" || !instruction.trim()) {
        return res.status(400).json({ error: "Informe uma instrução em linguagem natural." });
      }
      if (!diagram || typeof diagram !== "object") {
        return res.status(400).json({ error: "Estado atual do diagrama é obrigatório." });
      }

      const compactDiagram = {
        title: diagram.title || "Arquitetura MultiCloud",
        description: diagram.description || "",
        primaryProvider: diagram.primaryProvider || "aws",
        containers: (diagram.containers || []).map((c: any) => ({
          id: c.id,
          name: c.name,
          provider: c.provider,
          type: c.type,
          cidrBlock: c.cidrBlock,
          isPublicSubnet: c.isPublicSubnet,
          borderStyle: c.borderStyle,
          color: c.color,
          x: Math.round(c.x || 0),
          y: Math.round(c.y || 0),
          width: Math.round(c.width || 300),
          height: Math.round(c.height || 200),
        })),
        nodes: (diagram.nodes || []).map((n: any) => ({
          id: n.id,
          name: n.name,
          provider: n.provider,
          category: n.category,
          iconKey: n.iconKey,
          resourceType: n.resourceType,
          containerId: n.containerId,
          x: Math.round(n.x || 0),
          y: Math.round(n.y || 0),
          specs: n.specs || {},
          notes: n.notes,
        })),
        links: (diagram.links || []).map((l: any) => ({
          id: l.id,
          from: l.from,
          to: l.to,
          label: l.label,
          protocol: l.protocol,
          style: l.style || "solid",
          port: l.port,
        })),
      };

      const historyBlock =
        Array.isArray(recentHistory) && recentHistory.length > 0
          ? `\nRecent conversation edits already applied:\n${recentHistory
              .slice(-4)
              .map((h: any, idx: number) => `${idx + 1}. User: "${h.instruction}" -> Applied: "${h.summary}"`)
              .join("\n")}\n`
          : "";

      const systemInstruction = `You are a Principal Multi-Cloud Solutions Architect operating an interactive visual architecture canvas (AWS, Azure, GCP, OCI, MGC/Magalu Cloud, Huawei Cloud, Alibaba Cloud, On-Premises).
Your job is to MODIFY the user's EXISTING cloud architecture diagram according to their natural-language request, returning the COMPLETE updated diagram plus a concise changelog in Brazilian Portuguese.

CRITICAL PRESERVATION & EDITING RULES:
1. PRESERVE all existing containers, nodes, IDs, coordinates (x, y, width, height), specs, and links that are NOT impacted by the user's request. Only add, update, migrate, or remove what the user asked for (and adjust containers/links logically to keep the architecture coherent and well-connected).
2. If the user asks to MIGRATE to another cloud (e.g., AWS -> MGC, AWS -> Huawei Cloud, AWS -> Alibaba Cloud, AWS -> Azure, AWS -> GCP), convert providers, iconKey, resourceType, regions, container names/colors, and primaryProvider appropriately while maintaining logical connections and layout.
3. If the user asks to ADD Disaster Recovery (DR) or Multi-Region, create a new "region" container positioned cleanly beside or below the existing region (with realistic region codes like "br-ne1" for MGC DR, "sa-brazil-1" / "la-south-2" for Huawei Cloud, "ap-southeast-1" / "eu-central-1" / "us-east-1" for Alibaba Cloud, "us-east-1" / "sa-east-1" / "eu-central-1" for AWS, "eastus" / "westeurope" for Azure, "southamerica-east1" / "us-central1" for GCP), add standby resources with explicit specs.region, and connect cross-region DR replication links with style: "dashed".
4. Valid providers: "aws", "azure", "gcp", "oci", "magalu", "huawei", "alibaba", "onprem", "generic". (Note: MGC / Magalu Cloud uses provider: "magalu", Huawei Cloud uses "huawei", Alibaba Cloud uses "alibaba").
5. Valid iconKey values:
   - AWS: "aws_ec2", "aws_eks", "aws_ecs", "aws_lambda", "aws_s3", "aws_rds", "aws_aurora", "aws_dynamodb", "aws_elasticache", "aws_alb", "aws_cloudfront", "aws_route53", "aws_waf", "aws_api_gateway", "aws_sqs", "aws_sns", "aws_vpc", "aws_nat_gateway", "aws_kms", "aws_cloudwatch", "aws_cognito", "aws_bedrock"
   - Azure: "azure_vm", "azure_aks", "azure_functions", "azure_app_service", "azure_blob", "azure_sql", "azure_cosmos", "azure_redis", "azure_app_gateway", "azure_front_door", "azure_openai", "azure_key_vault", "azure_entra_id", "azure_monitor", "azure_synapse"
   - GCP: "gcp_compute", "gcp_gke", "gcp_cloud_run", "gcp_cloud_functions", "gcp_gcs", "gcp_cloudsql", "gcp_firestore", "gcp_bigquery", "gcp_memorystore", "gcp_pubsub", "gcp_cloud_load_balancing", "gcp_cloud_cdn", "gcp_cloud_armor", "gcp_vpc", "gcp_vertex_ai", "gcp_cloud_dns"
   - OCI: "oci_compute", "oci_oke", "oci_autonomous_db", "oci_object_storage", "oci_load_balancer", "oci_vcn", "oci_vault"
   - MGC (provider "magalu"): "magalu_vm", "magalu_kubernetes", "magalu_container_registry", "magalu_block_storage", "magalu_object_storage", "magalu_vpc", "magalu_databases"
   - Huawei Cloud (provider "huawei"): "huawei_ecs", "huawei_cce", "huawei_functiongraph", "huawei_obs", "huawei_evs", "huawei_rds", "huawei_gaussdb", "huawei_dcs", "huawei_vpc", "huawei_elb", "huawei_waf", "huawei_cdn", "huawei_modelarts", "huawei_dws"
   - Alibaba Cloud (provider "alibaba"): "alibaba_ecs", "alibaba_ack", "alibaba_fc", "alibaba_oss", "alibaba_nas", "alibaba_rds", "alibaba_polardb", "alibaba_redis", "alibaba_vpc", "alibaba_slb", "alibaba_waf", "alibaba_cdn", "alibaba_pai", "alibaba_maxcompute"
   - Generic/AI: "generic_user", "generic_internet", "generic_firewall", "generic_load_balancer", "generic_server", "generic_database", "generic_cicd", "ai_openai", "ai_gemini", "ai_claude"
6. Container & Layout rules:
   - Supported container types: "region", "vpc", "subnet", "resource_group", "compartment", "cloud_group", "on_premise", "cluster", "asg".
   - NEVER put CIDR addresses inside VPC or Subnet names — put them ONLY in the "cidrBlock" property.
   - Ensure every link's "from" and "to" reference existing node IDs in the returned "nodes" array (remove dangling links if a node is deleted).
   - Place newly added nodes at non-overlapping (x, y) coordinates (>= 160px horizontally or >= 150px vertically from existing nodes) and expand any parent container width/height to comfortably enclose new nodes.
7. Write "summary" and each item in "changes" in clear, concise Brazilian Portuguese.`;

      const userPrompt = `CURRENT ARCHITECTURE JSON:
${JSON.stringify(compactDiagram)}
${historyBlock}
USER MODIFICATION REQUEST:
${instruction.trim()}`;

      const interaction = await ai.interactions.create({
        model: "gemini-helium",
        input: userPrompt,
        system_instruction: systemInstruction,
        store: false,
        generation_config: { thinking_level: "medium" },
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: {
            type: "object",
            properties: {
              summary: {
                type: "string",
                description: "Resumo claro em português das alterações feitas na arquitetura.",
              },
              changes: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    action: {
                      type: "string",
                      enum: ["added", "modified", "removed"],
                    },
                    target: { type: "string" },
                    detail: { type: "string" },
                  },
                  required: ["action", "target", "detail"],
                },
              },
              diagram: {
                type: "object",
                properties: {
                  title: { type: "string" },
                  description: { type: "string" },
                  primaryProvider: { type: "string" },
                  containers: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        id: { type: "string" },
                        name: { type: "string" },
                        provider: { type: "string" },
                        type: { type: "string" },
                        cidrBlock: { type: "string" },
                        isPublicSubnet: { type: "boolean" },
                        borderStyle: { type: "string" },
                        color: { type: "string" },
                        x: { type: "number" },
                        y: { type: "number" },
                        width: { type: "number" },
                        height: { type: "number" },
                      },
                      required: ["id", "name", "provider", "type", "x", "y", "width", "height"],
                    },
                  },
                  nodes: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        id: { type: "string" },
                        name: { type: "string" },
                        provider: { type: "string" },
                        category: { type: "string" },
                        iconKey: { type: "string" },
                        resourceType: { type: "string" },
                        containerId: { type: "string" },
                        x: { type: "number" },
                        y: { type: "number" },
                        notes: { type: "string" },
                        specs: {
                          type: "object",
                          properties: {
                            instanceType: { type: "string" },
                            count: { type: "number" },
                            storageGb: { type: "number" },
                            region: { type: "string" },
                            isPublic: { type: "boolean" },
                            engine: { type: "string" },
                            cidrBlock: { type: "string" },
                          },
                        },
                      },
                      required: ["id", "name", "provider", "category", "iconKey", "x", "y"],
                    },
                  },
                  links: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        id: { type: "string" },
                        from: { type: "string" },
                        to: { type: "string" },
                        label: { type: "string" },
                        protocol: { type: "string" },
                        style: { type: "string" },
                        port: { type: "string" },
                      },
                      required: ["id", "from", "to"],
                    },
                  },
                },
                required: ["title", "description", "primaryProvider", "containers", "nodes", "links"],
              },
            },
            required: ["summary", "changes", "diagram"],
          },
        },
      });

      const parsed = JSON.parse(interaction.output_text || "{}");
      if (!parsed || !parsed.diagram || !Array.isArray(parsed.diagram.nodes)) {
        return res.status(502).json({
          error: "A IA não retornou uma estrutura de diagrama válida. Tente reformular o pedido.",
        });
      }

      res.json({
        success: true,
        summary: parsed.summary || "Arquitetura atualizada conforme solicitado.",
        changes: Array.isArray(parsed.changes) ? parsed.changes : [],
        diagram: parsed.diagram,
      });
    } catch (err: any) {
      console.error("AI Modify Architecture Error:", err);
      res.status(500).json({ error: err.message || "Erro ao modificar arquitetura com IA." });
    }
  });

  // AI Architecture Security & Optimization Review
  app.post("/api/ai/review-architecture", async (req, res) => {
    try {
      const ai = getAiClient();
      if (!ai) {
        return res.status(400).json({
          error: "GEMINI_API_KEY environment variable is missing.",
        });
      }

      const { diagram } = req.body;
      if (!diagram) {
        return res.status(400).json({ error: "Diagram state is required" });
      }

      const systemInstruction = `You are a Senior Cloud Solutions Architect & Security Auditor.
Analyze the provided cloud architecture JSON. Provide a comprehensive audit report covering:
1. High Availability & Fault Tolerance rating (1-10) and evaluation.
2. Security & Compliance assessment (Public exposure, Encryption, IAM practices).
3. Cost Optimization recommendations.
4. Top 3 actionable improvement items.

Return JSON matching the schema.`;

      const interaction = await ai.interactions.create({
        model: "gemini-helium",
        input: JSON.stringify(diagram),
        system_instruction: systemInstruction,
        store: false,
        generation_config: { thinking_level: "medium" },
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: {
            type: "object",
            properties: {
              haScore: { type: "number" },
              securityScore: { type: "number" },
              costScore: { type: "number" },
              overallRating: { type: "string" },
              summary: { type: "string" },
              securityFindings: {
                type: "array",
                items: { type: "string" },
              },
              haRecommendations: {
                type: "array",
                items: { type: "string" },
              },
              costSavingsTips: {
                type: "array",
                items: { type: "string" },
              },
              suggestedAdditions: {
                type: "array",
                items: { type: "string" },
              },
            },
            required: [
              "haScore",
              "securityScore",
              "costScore",
              "overallRating",
              "summary",
              "securityFindings",
              "haRecommendations",
              "costSavingsTips",
            ],
          },
        },
      });

      const audit = JSON.parse(interaction.output_text || "{}");
      res.json({ success: true, audit });
    } catch (err: any) {
      console.error("AI Audit Error:", err);
      res.status(500).json({ error: err.message || "Failed to review architecture" });
    }
  });

  // =========================================================================
  // MULTI-CLOUD CONNECTION, DISCOVERY & LIVE CONTROL API
  // =========================================================================

  app.get("/api/cloud/connections", (_req, res) => {
    res.json({ success: true, connections: listSanitizedCloudSessions() });
  });

  app.post("/api/cloud/connect", async (req, res) => {
    try {
      const body = req.body || {};
      const provider = body.provider as RealCloudProvider;
      if (!["aws", "gcp", "azure", "oci"].includes(provider)) {
        return res.status(400).json({ error: "Provedor inválido. Use aws, gcp, azure ou oci." });
      }

      const region = String(
        body.region ||
          (provider === "aws"
            ? "us-east-1"
            : provider === "azure"
            ? "eastus"
            : provider === "gcp"
            ? "us-central1"
            : "us-ashburn-1")
      ).trim();

      const secrets: ActiveCloudSecrets = {
        provider,
        region,
        awsAccessKeyId: body.awsAccessKeyId,
        awsSecretAccessKey: body.awsSecretAccessKey,
        awsSessionToken: body.awsSessionToken,
        gcpProjectId: body.gcpProjectId,
        gcpServiceAccountJson: body.gcpServiceAccountJson,
        azureTenantId: body.azureTenantId,
        azureClientId: body.azureClientId,
        azureClientSecret: body.azureClientSecret,
        azureSubscriptionId: body.azureSubscriptionId,
        ociTenancyOcid: body.ociTenancyOcid,
        ociUserOcid: body.ociUserOcid,
        ociFingerprint: body.ociFingerprint,
        ociPrivateKeyPem: body.ociPrivateKeyPem,
        ociCompartmentId: body.ociCompartmentId,
      };

      const verification = await verifyCloudConnection(secrets);
      const now = new Date().toISOString();
      const id =
        typeof body.id === "string" && body.id.trim()
          ? body.id.trim().replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 80)
          : `conn_${provider}_${Date.now()}`;

      const stored = upsertCloudSession({
        id,
        label: String(body.label || `${provider.toUpperCase()} (${region})`).slice(0, 100),
        provider,
        region,
        accountHint: verification.accountHint,
        status: "connected",
        lastTestedAt: now,
        createdAt: now,
        updatedAt: now,
        metadata: verification.metadata,
        secrets,
      });

      res.json({
        success: true,
        message: verification.message,
        connection: sanitizeConnectionForClient(stored),
      });
    } catch (err: any) {
      console.error("[/api/cloud/connect] Error:", err);
      res.status(400).json({
        success: false,
        error: err?.message || "Falha ao validar credenciais na nuvem.",
      });
    }
  });

  app.post("/api/cloud/test/:id", async (req, res) => {
    try {
      const session = getCloudSession(req.params.id);
      if (!session) {
        return res.status(404).json({
          success: false,
          error: "Sessão não encontrada em memória. Reinsira a chave secreta para reconectar.",
        });
      }
      const verification = await verifyCloudConnection(session.secrets);
      session.status = "connected";
      session.lastTestedAt = new Date().toISOString();
      session.updatedAt = session.lastTestedAt;
      session.accountHint = verification.accountHint;
      session.metadata = { ...session.metadata, ...verification.metadata };
      upsertCloudSession(session);

      res.json({
        success: true,
        message: verification.message,
        connection: sanitizeConnectionForClient(session),
      });
    } catch (err: any) {
      res.status(400).json({
        success: false,
        error: err?.message || "Falha no teste de conexão.",
      });
    }
  });

  app.delete("/api/cloud/connections/:id", (req, res) => {
    const deleted = deleteCloudSession(req.params.id);
    res.json({ success: true, deleted });
  });

  app.get("/api/cloud/resources/:connectionId", async (req, res) => {
    try {
      const session = getCloudSession(req.params.connectionId);
      if (!session) {
        return res.status(404).json({
          success: false,
          error: "Sessão de credenciais não ativa. Reconecte a conta cloud primeiro.",
        });
      }
      const resources = await discoverCloudResources(session.secrets);
      res.json({ success: true, resources, region: session.region, provider: session.provider });
    } catch (err: any) {
      res.status(500).json({
        success: false,
        error: err?.message || "Falha ao listar recursos da conta cloud.",
      });
    }
  });

  app.post("/api/cloud/control", async (req, res) => {
    try {
      const { connectionId, resourceId, resourceType, action } = req.body || {};
      if (!connectionId || !resourceId || !["start", "stop", "reboot"].includes(action)) {
        return res.status(400).json({
          success: false,
          error: "connectionId, resourceId e action (start|stop|reboot) são obrigatórios.",
        });
      }
      const session = getCloudSession(connectionId);
      if (!session) {
        return res.status(404).json({
          success: false,
          error: "Sessão da conta cloud não está ativa no servidor. Reconecte suas credenciais.",
        });
      }
      const result = await controlCloudResource(
        session.secrets,
        String(resourceId),
        String(resourceType || ""),
        action
      );
      res.json({ success: true, ...result });
    } catch (err: any) {
      res.status(400).json({
        success: false,
        error: err?.message || "Falha ao executar comando no recurso cloud.",
      });
    }
  });

  // =========================================================================
  // REAL TERRAFORM EXECUTION ENGINE API
  // =========================================================================

  app.get("/api/terraform/status", async (_req, res) => {
    const status = await getTerraformStatus();
    res.json({ success: true, ...status });
  });

  app.post("/api/terraform/workspace", async (req, res) => {
    try {
      const { workspaceId, files, hclElementMap } = req.body || {};
      if (!workspaceId || !files || typeof files !== "object") {
        return res.status(400).json({ error: "workspaceId e files são obrigatórios." });
      }
      const result = syncWorkspaceFiles(String(workspaceId), files, hclElementMap);
      const tfStatus = await getTerraformStatus();
      res.json({ success: true, ...result, terraform: tfStatus });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err?.message || "Erro ao sincronizar workspace." });
    }
  });

  app.post("/api/terraform/run", (req, res) => {
    try {
      const { workspaceId, connectionId, action, targetAddress } = req.body || {};
      const validActions = [
        "init",
        "validate",
        "plan",
        "apply",
        "refresh",
        "destroy",
        "replace-target",
        "destroy-target",
      ];
      if (!workspaceId || !validActions.includes(action)) {
        return res.status(400).json({ error: "workspaceId e action válidos são obrigatórios." });
      }
      const job = startTerraformJob({
        workspaceId: String(workspaceId),
        connectionId: connectionId ? String(connectionId) : undefined,
        action,
        targetAddress: targetAddress ? String(targetAddress) : undefined,
      });
      res.json({ success: true, job });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err?.message || "Erro ao iniciar execução Terraform." });
    }
  });

  app.get("/api/terraform/jobs/:jobId", (req, res) => {
    const job = getTerraformJob(req.params.jobId);
    if (!job) {
      return res.status(404).json({ success: false, error: "Job Terraform não encontrado." });
    }
    res.json({ success: true, job });
  });

  app.get("/api/terraform/state/:workspaceId", async (req, res) => {
    try {
      const connectionId = req.query.connectionId ? String(req.query.connectionId) : undefined;
      const state = await readTerraformState(req.params.workspaceId, connectionId);
      res.json({ success: true, ...state });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err?.message || "Erro ao ler estado Terraform." });
    }
  });

  // Vite middleware for development (initialized asynchronously so port 3000 binds immediately)
  let viteServer: {
    middlewares: express.RequestHandler;
    close: () => Promise<void>;
  } | null = null;
  let viteReadyPromise: Promise<void> | null = null;
  let viteInitError: Error | null = null;

  if (!isProd) {
    if (process.env.DISABLE_HMR === undefined) {
      process.env.DISABLE_HMR = "true";
    }

    viteReadyPromise = (async () => {
      try {
        const { createServer: createViteServer } = await import("vite");
        const vite = await createViteServer({
          server: {
            middlewareMode: true,
            allowedHosts: true,
            hmr: false,
            ws: false,
            watch: null,
          },
          appType: "spa",
        });
        viteServer = vite;
      } catch (err) {
        viteInitError = err instanceof Error ? err : new Error(String(err));
        console.error("Failed to initialize Vite middleware:", viteInitError);
      }
    })();

    app.use(async (req, res, next) => {
      if (!viteServer && viteReadyPromise) {
        await viteReadyPromise;
      }
      if (viteServer) {
        return viteServer.middlewares(req, res, next);
      }
      res
        .status(503)
        .send(
          `Development server is still initializing or failed to load: ${viteInitError?.message || "Unknown error"}`
        );
    });
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  const server = app.listen(PORT, "0.0.0.0", () => {
    console.log(`CloudCraft Server running on http://0.0.0.0:${PORT}`);
  });

  server.on("error", (err) => {
    console.error("HTTP server error:", err);
    process.exit(1);
  });

  let shuttingDown = false;
  const shutdown = () => {
    if (shuttingDown) return;
    shuttingDown = true;
    server.close(() => {
      if (viteServer) {
        viteServer.close().finally(() => process.exit(0));
      } else {
        process.exit(0);
      }
    });
    server.closeAllConnections?.();
    setTimeout(() => process.exit(0), 1500).unref();
  };

  process.once("SIGTERM", shutdown);
  process.once("SIGINT", shutdown);
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
