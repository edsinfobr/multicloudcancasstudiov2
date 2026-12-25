import { DiagramState } from '../types';

export const AWS_EXTRA_TEMPLATES: DiagramState[] = [
  // ==========================================
  // 1. AWS GLOBAL ACTIVE-ACTIVE DR (ROUTE 53 + AURORA GLOBAL + DYNAMODB GLOBAL)
  // ==========================================
  {
    id: 'template_aws_global_active_active_dr',
    title: 'AWS Global Active-Active DR (Route 53 + Aurora Global + DynamoDB Global)',
    description:
      'Topologia global Active-Active entre São Paulo (sa-east-1) e Norte da Virgínia (us-east-1) com Route 53 latency routing, CloudFront, WAF, clusters EKS, Aurora Global Database (RPO < 1s) e DynamoDB Global Tables.',
    primaryProvider: 'aws',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    containers: [
      {
        id: 'c_aws_dr_edge',
        name: 'AWS Global Edge (Route 53 + CloudFront + WAF)',
        provider: 'aws',
        type: 'cloud_group',
        borderStyle: 'solid',
        x: 40,
        y: 35,
        width: 1120,
        height: 155,
        color: '#FF9900'
      },
      {
        id: 'c_aws_dr_sa',
        name: 'Primary Region — AWS São Paulo (sa-east-1)',
        provider: 'aws',
        type: 'region',
        cidrBlock: '10.110.0.0/16',
        borderStyle: 'solid',
        x: 40,
        y: 220,
        width: 540,
        height: 410,
        color: '#FF9900'
      },
      {
        id: 'c_aws_dr_us',
        name: 'Active Secondary Region — AWS Virginia (us-east-1)',
        provider: 'aws',
        type: 'region',
        cidrBlock: '10.111.0.0/16',
        borderStyle: 'solid',
        x: 620,
        y: 220,
        width: 540,
        height: 410,
        color: '#F59E0B'
      }
    ],
    nodes: [
      {
        id: 'n_aws_dr_r53',
        name: 'Route 53 (Latency & Health Checks)',
        provider: 'aws',
        category: 'networking',
        iconKey: 'aws_route53',
        resourceType: 'aws_route53_zone',
        x: 130,
        y: 80,
        containerId: 'c_aws_dr_edge',
        specs: { count: 1, region: 'global' }
      },
      {
        id: 'n_aws_dr_cf',
        name: 'CloudFront Global CDN',
        provider: 'aws',
        category: 'networking',
        iconKey: 'aws_cloudfront',
        resourceType: 'aws_cloudfront_distribution',
        x: 420,
        y: 80,
        containerId: 'c_aws_dr_edge',
        specs: { count: 1, transferGb: 2000, region: 'global' }
      },
      {
        id: 'n_aws_dr_waf',
        name: 'AWS WAF Global Shield',
        provider: 'aws',
        category: 'security',
        iconKey: 'aws_waf',
        resourceType: 'aws_wafv2_web_acl',
        x: 710,
        y: 80,
        containerId: 'c_aws_dr_edge',
        specs: { count: 1, region: 'global' }
      },
      {
        id: 'n_aws_dr_cw',
        name: 'CloudWatch Synthetics & Alarms',
        provider: 'aws',
        category: 'devops',
        iconKey: 'aws_cloudwatch',
        resourceType: 'aws_cloudwatch_metric_alarm',
        x: 970,
        y: 80,
        containerId: 'c_aws_dr_edge',
        specs: { count: 1, region: 'global' }
      },
      {
        id: 'n_aws_dr_alb_sa',
        name: 'ALB Ingress (sa-east-1)',
        provider: 'aws',
        category: 'networking',
        iconKey: 'aws_alb',
        resourceType: 'aws_lb',
        x: 100,
        y: 295,
        containerId: 'c_aws_dr_sa',
        specs: { count: 1, isPublic: true, region: 'sa-east-1' }
      },
      {
        id: 'n_aws_dr_eks_sa',
        name: 'EKS Production Cluster (SP)',
        provider: 'aws',
        category: 'container',
        iconKey: 'aws_eks',
        resourceType: 'aws_eks_cluster',
        x: 340,
        y: 295,
        containerId: 'c_aws_dr_sa',
        specs: { instanceType: 'm6i.xlarge', count: 4, region: 'sa-east-1' }
      },
      {
        id: 'n_aws_dr_aurora_sa',
        name: 'Aurora Global Primary (SP)',
        provider: 'aws',
        category: 'database',
        iconKey: 'aws_aurora',
        resourceType: 'aws_rds_cluster',
        x: 100,
        y: 470,
        containerId: 'c_aws_dr_sa',
        specs: { instanceType: 'db.r6g.xlarge', count: 2, storageGb: 500, region: 'sa-east-1' }
      },
      {
        id: 'n_aws_dr_ddb_sa',
        name: 'DynamoDB Global Table (SP)',
        provider: 'aws',
        category: 'database',
        iconKey: 'aws_dynamodb',
        resourceType: 'aws_dynamodb_table',
        x: 340,
        y: 470,
        containerId: 'c_aws_dr_sa',
        specs: { count: 1, storageGb: 300, region: 'sa-east-1' }
      },
      {
        id: 'n_aws_dr_alb_us',
        name: 'ALB Ingress (us-east-1)',
        provider: 'aws',
        category: 'networking',
        iconKey: 'aws_alb',
        resourceType: 'aws_lb',
        x: 680,
        y: 295,
        containerId: 'c_aws_dr_us',
        specs: { count: 1, isPublic: true, region: 'us-east-1' }
      },
      {
        id: 'n_aws_dr_eks_us',
        name: 'EKS Production Cluster (US)',
        provider: 'aws',
        category: 'container',
        iconKey: 'aws_eks',
        resourceType: 'aws_eks_cluster',
        x: 920,
        y: 295,
        containerId: 'c_aws_dr_us',
        specs: { instanceType: 'm6i.xlarge', count: 4, region: 'us-east-1' }
      },
      {
        id: 'n_aws_dr_aurora_us',
        name: 'Aurora Global Secondary (US)',
        provider: 'aws',
        category: 'database',
        iconKey: 'aws_aurora',
        resourceType: 'aws_rds_cluster',
        x: 680,
        y: 470,
        containerId: 'c_aws_dr_us',
        specs: { instanceType: 'db.r6g.xlarge', count: 2, storageGb: 500, region: 'us-east-1' }
      },
      {
        id: 'n_aws_dr_ddb_us',
        name: 'DynamoDB Global Replica (US)',
        provider: 'aws',
        category: 'database',
        iconKey: 'aws_dynamodb',
        resourceType: 'aws_dynamodb_table',
        x: 920,
        y: 470,
        containerId: 'c_aws_dr_us',
        specs: { count: 1, storageGb: 300, region: 'us-east-1' }
      }
    ],
    links: [
      { id: 'law_dr_1', from: 'n_aws_dr_r53', to: 'n_aws_dr_cf', label: 'DNS Routing', style: 'solid', protocol: 'UDP' },
      { id: 'law_dr_2', from: 'n_aws_dr_cf', to: 'n_aws_dr_waf', label: 'Edge Inspection', style: 'solid', protocol: 'HTTPS' },
      { id: 'law_dr_3', from: 'n_aws_dr_waf', to: 'n_aws_dr_alb_sa', label: 'Active LATAM', style: 'solid', protocol: 'HTTPS' },
      { id: 'law_dr_4', from: 'n_aws_dr_waf', to: 'n_aws_dr_alb_us', label: 'Active US / Failover', style: 'solid', protocol: 'HTTPS' },
      { id: 'law_dr_5', from: 'n_aws_dr_alb_sa', to: 'n_aws_dr_eks_sa', label: 'Target Group', style: 'solid', protocol: 'HTTPS' },
      { id: 'law_dr_6', from: 'n_aws_dr_eks_sa', to: 'n_aws_dr_aurora_sa', label: 'Primary RW', style: 'solid', protocol: 'SQL' },
      { id: 'law_dr_7', from: 'n_aws_dr_eks_sa', to: 'n_aws_dr_ddb_sa', label: 'Multi-Active RW', style: 'solid', protocol: 'DynamoDB' },
      { id: 'law_dr_8', from: 'n_aws_dr_alb_us', to: 'n_aws_dr_eks_us', label: 'Target Group', style: 'solid', protocol: 'HTTPS' },
      { id: 'law_dr_9', from: 'n_aws_dr_eks_us', to: 'n_aws_dr_aurora_us', label: 'Local Read / Write Fwd', style: 'solid', protocol: 'SQL' },
      { id: 'law_dr_10', from: 'n_aws_dr_eks_us', to: 'n_aws_dr_ddb_us', label: 'Multi-Active RW', style: 'solid', protocol: 'DynamoDB' },
      { id: 'law_dr_11', from: 'n_aws_dr_aurora_sa', to: 'n_aws_dr_aurora_us', label: 'Storage Replication (<1s)', style: 'dashed', protocol: 'SQL' },
      { id: 'law_dr_12', from: 'n_aws_dr_ddb_sa', to: 'n_aws_dr_ddb_us', label: 'Bi-Directional Sync', style: 'dashed', protocol: 'DynamoDB' },
      { id: 'law_dr_13', from: 'n_aws_dr_waf', to: 'n_aws_dr_cw', label: 'Metrics & Health', style: 'dashed', protocol: 'HTTPS' }
    ]
  },

  // ==========================================
  // 2. AWS MODERN DATA LAKEHOUSE & BI (KINESIS + S3 + GLUE + REDSHIFT + QUICKSIGHT)
  // ==========================================
  {
    id: 'template_aws_lakehouse_analytics',
    title: 'AWS Modern Data Lakehouse & BI (Kinesis + S3 + Glue + Redshift + QuickSight)',
    description:
      'Plataforma corporativa de Data Lakehouse na AWS (us-east-1) com ingestão streaming via Kinesis, S3 Data Lake governado por Lake Formation, catalogação AWS Glue, consultas ad-hoc no Athena, Data Warehouse Redshift e painéis QuickSight.',
    primaryProvider: 'aws',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    containers: [
      {
        id: 'c_aws_lh_region',
        name: 'AWS Analytics Region (us-east-1)',
        provider: 'aws',
        type: 'region',
        borderStyle: 'solid',
        x: 40,
        y: 40,
        width: 1160,
        height: 590,
        color: '#FF9900'
      },
      {
        id: 'c_aws_lh_ingest',
        name: 'Ingestion & Bronze/Silver Lake',
        provider: 'aws',
        type: 'subnet',
        cidrBlock: '10.120.1.0/24',
        borderStyle: 'dashed',
        x: 80,
        y: 115,
        width: 280,
        height: 475,
        color: '#F59E0B'
      },
      {
        id: 'c_aws_lh_gov',
        name: 'Catalog, ETL & Governance Zone',
        provider: 'aws',
        type: 'subnet',
        cidrBlock: '10.120.2.0/24',
        borderStyle: 'dashed',
        x: 395,
        y: 115,
        width: 315,
        height: 475,
        color: '#FF9900'
      },
      {
        id: 'c_aws_lh_bi',
        name: 'Warehouse, Query & BI Serving Zone',
        provider: 'aws',
        type: 'subnet',
        cidrBlock: '10.120.3.0/24',
        borderStyle: 'dashed',
        x: 745,
        y: 115,
        width: 415,
        height: 475,
        color: '#10B981'
      }
    ],
    nodes: [
      {
        id: 'n_aws_lh_kinesis',
        name: 'Amazon Kinesis Data Streams',
        provider: 'aws',
        category: 'analytics',
        iconKey: 'aws_kinesis',
        resourceType: 'aws_kinesis_stream',
        x: 135,
        y: 185,
        containerId: 'c_aws_lh_ingest',
        specs: { shardCount: 6, region: 'us-east-1' }
      },
      {
        id: 'n_aws_lh_s3',
        name: 'Amazon S3 (Bronze / Silver / Gold)',
        provider: 'aws',
        category: 'storage',
        iconKey: 'aws_s3',
        resourceType: 'aws_s3_bucket',
        x: 135,
        y: 395,
        containerId: 'c_aws_lh_ingest',
        specs: { storageGb: 20000, region: 'us-east-1' }
      },
      {
        id: 'n_aws_lh_glue',
        name: 'AWS Glue Data Catalog & ETL',
        provider: 'aws',
        category: 'analytics',
        iconKey: 'aws_glue_data_catalog',
        resourceType: 'aws_glue_catalog_database',
        x: 465,
        y: 185,
        containerId: 'c_aws_lh_gov',
        specs: { count: 1, region: 'us-east-1' }
      },
      {
        id: 'n_aws_lh_lf',
        name: 'AWS Lake Formation Governance',
        provider: 'aws',
        category: 'analytics',
        iconKey: 'aws_lake_formation_data_lake',
        resourceType: 'aws_lakeformation_data_lake_settings',
        x: 465,
        y: 395,
        containerId: 'c_aws_lh_gov',
        specs: { count: 1, region: 'us-east-1' }
      },
      {
        id: 'n_aws_lh_athena',
        name: 'Amazon Athena (Serverless SQL)',
        provider: 'aws',
        category: 'analytics',
        iconKey: 'aws_athena',
        resourceType: 'aws_athena_workgroup',
        x: 795,
        y: 185,
        containerId: 'c_aws_lh_bi',
        specs: { count: 1, region: 'us-east-1' }
      },
      {
        id: 'n_aws_lh_redshift',
        name: 'Amazon Redshift Warehouse',
        provider: 'aws',
        category: 'analytics',
        iconKey: 'aws_redshift',
        resourceType: 'aws_redshift_cluster',
        x: 795,
        y: 385,
        containerId: 'c_aws_lh_bi',
        specs: { instanceType: 'ra3.xlplus', count: 2, region: 'us-east-1' }
      },
      {
        id: 'n_aws_lh_qs',
        name: 'Amazon QuickSight BI',
        provider: 'aws',
        category: 'analytics',
        iconKey: 'aws_quicksight_paginated_reports',
        resourceType: 'aws_quicksight_account_subscription',
        x: 995,
        y: 285,
        containerId: 'c_aws_lh_bi',
        specs: { count: 1, region: 'us-east-1' }
      }
    ],
    links: [
      { id: 'law_lh_1', from: 'n_aws_lh_kinesis', to: 'n_aws_lh_s3', label: 'Firehose Parquet', style: 'solid', protocol: 'HTTPS' },
      { id: 'law_lh_2', from: 'n_aws_lh_s3', to: 'n_aws_lh_glue', label: 'Crawler & Spark ETL', style: 'solid', protocol: 'HTTPS' },
      { id: 'law_lh_3', from: 'n_aws_lh_glue', to: 'n_aws_lh_lf', label: 'Fine-Grained RBAC', style: 'dashed', protocol: 'Internal' },
      { id: 'law_lh_4', from: 'n_aws_lh_lf', to: 'n_aws_lh_athena', label: 'Governed Tables', style: 'solid', protocol: 'SQL' },
      { id: 'law_lh_5', from: 'n_aws_lh_glue', to: 'n_aws_lh_redshift', label: 'Spectrum / COPY', style: 'solid', protocol: 'SQL' },
      { id: 'law_lh_6', from: 'n_aws_lh_athena', to: 'n_aws_lh_qs', label: 'Ad-hoc Datasets', style: 'solid', protocol: 'HTTPS' },
      { id: 'law_lh_7', from: 'n_aws_lh_redshift', to: 'n_aws_lh_qs', label: 'SPICE Executive BI', style: 'solid', protocol: 'SQL' }
    ]
  },

  // ==========================================
  // 3. AWS BEDROCK ENTERPRISE GENAI & RAG PLATFORM
  // ==========================================
  {
    id: 'template_aws_bedrock_genai_rag',
    title: 'AWS Bedrock Enterprise GenAI & RAG Platform (OpenSearch + Lambda + Cognito)',
    description:
      'Plataforma corporativa de IA Generativa na AWS (us-east-1) com CloudFront, Cognito Auth, API Gateway, Lambda Orchestrator, Amazon Bedrock Knowledge Bases, OpenSearch Serverless Vector DB, S3 Document Corpus e DynamoDB Chat Memory.',
    primaryProvider: 'aws',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    containers: [
      {
        id: 'c_aws_ai_region',
        name: 'AWS GenAI Region (us-east-1)',
        provider: 'aws',
        type: 'region',
        borderStyle: 'solid',
        x: 40,
        y: 40,
        width: 1140,
        height: 580,
        color: '#FF9900'
      },
      {
        id: 'c_aws_ai_edge',
        name: 'Edge, Auth & API Layer',
        provider: 'aws',
        type: 'subnet',
        cidrBlock: '10.130.1.0/24',
        isPublicSubnet: true,
        borderStyle: 'dashed',
        x: 80,
        y: 115,
        width: 280,
        height: 465,
        color: '#3B82F6'
      },
      {
        id: 'c_aws_ai_rag',
        name: 'RAG Orchestration & Foundation Models',
        provider: 'aws',
        type: 'ai_stack',
        borderStyle: 'dashed',
        x: 395,
        y: 115,
        width: 745,
        height: 465,
        color: '#8B5CF6'
      }
    ],
    nodes: [
      {
        id: 'n_aws_ai_cf',
        name: 'CloudFront + WAF',
        provider: 'aws',
        category: 'networking',
        iconKey: 'aws_cloudfront',
        resourceType: 'aws_cloudfront_distribution',
        x: 135,
        y: 175,
        containerId: 'c_aws_ai_edge',
        specs: { count: 1, region: 'global' }
      },
      {
        id: 'n_aws_ai_cognito',
        name: 'Amazon Cognito (OIDC/JWT)',
        provider: 'aws',
        category: 'security',
        iconKey: 'aws_cognito',
        resourceType: 'aws_cognito_user_pool',
        x: 135,
        y: 325,
        containerId: 'c_aws_ai_edge',
        specs: { count: 1, region: 'us-east-1' }
      },
      {
        id: 'n_aws_ai_apigw',
        name: 'Amazon API Gateway',
        provider: 'aws',
        category: 'networking',
        iconKey: 'aws_api_gateway',
        resourceType: 'aws_api_gateway_rest_api',
        x: 135,
        y: 470,
        containerId: 'c_aws_ai_edge',
        specs: { count: 1, region: 'us-east-1' }
      },
      {
        id: 'n_aws_ai_lambda',
        name: 'AWS Lambda (RAG Orchestrator)',
        provider: 'aws',
        category: 'compute',
        iconKey: 'aws_lambda',
        resourceType: 'aws_lambda_function',
        x: 455,
        y: 235,
        containerId: 'c_aws_ai_rag',
        specs: { count: 4, memoryMb: 2048, region: 'us-east-1' }
      },
      {
        id: 'n_aws_ai_ddb',
        name: 'DynamoDB (Session & Prompt Audit)',
        provider: 'aws',
        category: 'database',
        iconKey: 'aws_dynamodb',
        resourceType: 'aws_dynamodb_table',
        x: 455,
        y: 430,
        containerId: 'c_aws_ai_rag',
        specs: { count: 1, storageGb: 200, region: 'us-east-1' }
      },
      {
        id: 'n_aws_ai_bedrock',
        name: 'Amazon Bedrock (Claude / Titan / Guardrails)',
        provider: 'aws',
        category: 'ai',
        iconKey: 'aws_bedrock',
        resourceType: 'aws_bedrock_guardrail',
        x: 725,
        y: 235,
        containerId: 'c_aws_ai_rag',
        specs: { count: 1, region: 'us-east-1' }
      },
      {
        id: 'n_aws_ai_os',
        name: 'OpenSearch Vector Store',
        provider: 'aws',
        category: 'analytics',
        iconKey: 'aws_opensearch_data_node',
        resourceType: 'aws_opensearchserverless_collection',
        x: 725,
        y: 430,
        containerId: 'c_aws_ai_rag',
        specs: { count: 2, region: 'us-east-1' }
      },
      {
        id: 'n_aws_ai_s3',
        name: 'S3 Knowledge Base Docs',
        provider: 'aws',
        category: 'storage',
        iconKey: 'aws_s3',
        resourceType: 'aws_s3_bucket',
        x: 970,
        y: 235,
        containerId: 'c_aws_ai_rag',
        specs: { storageGb: 1000, region: 'us-east-1' }
      },
      {
        id: 'n_aws_ai_kms',
        name: 'AWS KMS (CMEK Encryption)',
        provider: 'aws',
        category: 'security',
        iconKey: 'aws_kms',
        resourceType: 'aws_kms_key',
        x: 970,
        y: 430,
        containerId: 'c_aws_ai_rag',
        specs: { count: 1, region: 'us-east-1' }
      }
    ],
    links: [
      { id: 'law_ai_1', from: 'n_aws_ai_cf', to: 'n_aws_ai_apigw', label: 'HTTPS SPA / API', style: 'solid', protocol: 'HTTPS' },
      { id: 'law_ai_2', from: 'n_aws_ai_cognito', to: 'n_aws_ai_apigw', label: 'JWT Authorizer', style: 'dashed', protocol: 'HTTPS' },
      { id: 'law_ai_3', from: 'n_aws_ai_apigw', to: 'n_aws_ai_lambda', label: 'Streaming Invoke', style: 'solid', protocol: 'HTTPS' },
      { id: 'law_ai_4', from: 'n_aws_ai_lambda', to: 'n_aws_ai_ddb', label: 'Chat History', style: 'solid', protocol: 'DynamoDB' },
      { id: 'law_ai_5', from: 'n_aws_ai_lambda', to: 'n_aws_ai_bedrock', label: 'Converse API', style: 'solid', protocol: 'HTTPS' },
      { id: 'law_ai_6', from: 'n_aws_ai_bedrock', to: 'n_aws_ai_os', label: 'k-NN Vector Retrieval', style: 'solid', protocol: 'HTTPS' },
      { id: 'law_ai_7', from: 'n_aws_ai_s3', to: 'n_aws_ai_os', label: 'Embeddings Sync', style: 'dashed', protocol: 'HTTPS' },
      { id: 'law_ai_8', from: 'n_aws_ai_kms', to: 'n_aws_ai_os', label: 'Encrypt Vectors', style: 'dashed', protocol: 'Internal' }
    ]
  },

  // ==========================================
  // 4. AWS SERVERLESS CONTAINERS E-COMMERCE (ECS FARGATE + AURORA + ELASTICACHE)
  // ==========================================
  {
    id: 'template_aws_ecs_fargate_microservices',
    title: 'AWS Serverless Containers E-Commerce (ECS Fargate + Aurora + ElastiCache + SQS)',
    description:
      'Arquitetura de microsserviços em containers serverless em São Paulo (sa-east-1) com CloudFront, WAF, ALB, ECS Fargate, Amazon ECR, SQS, ElastiCache Redis, Aurora PostgreSQL Multi-AZ e Secrets Manager.',
    primaryProvider: 'aws',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    containers: [
      {
        id: 'c_aws_ecs_region',
        name: 'AWS Region (sa-east-1 — São Paulo)',
        provider: 'aws',
        type: 'region',
        borderStyle: 'solid',
        x: 40,
        y: 40,
        width: 1160,
        height: 600,
        color: '#FF9900'
      },
      {
        id: 'c_aws_ecs_vpc',
        name: 'AWS Production VPC',
        provider: 'aws',
        type: 'vpc',
        cidrBlock: '10.140.0.0/16',
        borderStyle: 'dashed',
        x: 245,
        y: 100,
        width: 920,
        height: 510,
        color: '#FF9900'
      },
      {
        id: 'c_aws_ecs_pub',
        name: 'Public Subnet (Ingress)',
        provider: 'aws',
        type: 'subnet',
        cidrBlock: '10.140.1.0/24',
        isPublicSubnet: true,
        borderStyle: 'dashed',
        x: 275,
        y: 165,
        width: 245,
        height: 415,
        color: '#10B981'
      },
      {
        id: 'c_aws_ecs_app',
        name: 'Private App Subnet (ECS Fargate)',
        provider: 'aws',
        type: 'subnet',
        cidrBlock: '10.140.2.0/24',
        isPublicSubnet: false,
        borderStyle: 'dashed',
        x: 550,
        y: 165,
        width: 290,
        height: 415,
        color: '#3B82F6'
      },
      {
        id: 'c_aws_ecs_data',
        name: 'Private Data Subnet (Multi-AZ)',
        provider: 'aws',
        type: 'subnet',
        cidrBlock: '10.140.3.0/24',
        isPublicSubnet: false,
        borderStyle: 'dashed',
        x: 865,
        y: 165,
        width: 275,
        height: 415,
        color: '#EF4444'
      }
    ],
    nodes: [
      {
        id: 'n_aws_ecs_cf',
        name: 'CloudFront CDN',
        provider: 'aws',
        category: 'networking',
        iconKey: 'aws_cloudfront',
        resourceType: 'aws_cloudfront_distribution',
        x: 80,
        y: 205,
        containerId: 'c_aws_ecs_region',
        specs: { count: 1, transferGb: 800, region: 'global' }
      },
      {
        id: 'n_aws_ecs_ecr',
        name: 'Amazon ECR Registry',
        provider: 'aws',
        category: 'container',
        iconKey: 'aws_ecr_registry',
        resourceType: 'aws_ecr_repository',
        x: 80,
        y: 425,
        containerId: 'c_aws_ecs_region',
        specs: { count: 1, region: 'sa-east-1' }
      },
      {
        id: 'n_aws_ecs_waf',
        name: 'AWS WAF',
        provider: 'aws',
        category: 'security',
        iconKey: 'aws_waf',
        resourceType: 'aws_wafv2_web_acl',
        x: 330,
        y: 225,
        containerId: 'c_aws_ecs_pub',
        specs: { count: 1, region: 'sa-east-1' }
      },
      {
        id: 'n_aws_ecs_alb',
        name: 'Application Load Balancer',
        provider: 'aws',
        category: 'networking',
        iconKey: 'aws_alb',
        resourceType: 'aws_lb',
        x: 330,
        y: 410,
        containerId: 'c_aws_ecs_pub',
        specs: { count: 1, isPublic: true, region: 'sa-east-1' }
      },
      {
        id: 'n_aws_ecs_fargate',
        name: 'ECS Fargate Services',
        provider: 'aws',
        category: 'container',
        iconKey: 'aws_fargate',
        resourceType: 'aws_ecs_service',
        x: 620,
        y: 225,
        containerId: 'c_aws_ecs_app',
        specs: { count: 6, cpu: 2, memory: 4096, region: 'sa-east-1' }
      },
      {
        id: 'n_aws_ecs_sqs',
        name: 'Amazon SQS (Order Queue)',
        provider: 'aws',
        category: 'integration',
        iconKey: 'aws_sqs',
        resourceType: 'aws_sqs_queue',
        x: 620,
        y: 410,
        containerId: 'c_aws_ecs_app',
        specs: { count: 1, region: 'sa-east-1' }
      },
      {
        id: 'n_aws_ecs_redis',
        name: 'ElastiCache Redis Cluster',
        provider: 'aws',
        category: 'database',
        iconKey: 'aws_elasticache',
        resourceType: 'aws_elasticache_cluster',
        x: 935,
        y: 205,
        containerId: 'c_aws_ecs_data',
        specs: { nodeType: 'cache.r6g.large', count: 2, region: 'sa-east-1' }
      },
      {
        id: 'n_aws_ecs_aurora',
        name: 'Aurora PostgreSQL Multi-AZ',
        provider: 'aws',
        category: 'database',
        iconKey: 'aws_aurora',
        resourceType: 'aws_rds_cluster',
        x: 935,
        y: 350,
        containerId: 'c_aws_ecs_data',
        specs: { instanceType: 'db.r6g.large', count: 2, storageGb: 400, region: 'sa-east-1' }
      },
      {
        id: 'n_aws_ecs_sec',
        name: 'AWS Secrets Manager',
        provider: 'aws',
        category: 'security',
        iconKey: 'aws_secrets_manager',
        resourceType: 'aws_secretsmanager_secret',
        x: 935,
        y: 480,
        containerId: 'c_aws_ecs_data',
        specs: { count: 1, region: 'sa-east-1' }
      }
    ],
    links: [
      { id: 'law_ecs_1', from: 'n_aws_ecs_cf', to: 'n_aws_ecs_waf', label: 'Edge HTTPS', style: 'solid', protocol: 'HTTPS' },
      { id: 'law_ecs_2', from: 'n_aws_ecs_waf', to: 'n_aws_ecs_alb', label: 'Filtered Traffic', style: 'solid', protocol: 'HTTPS' },
      { id: 'law_ecs_3', from: 'n_aws_ecs_alb', to: 'n_aws_ecs_fargate', label: 'Dynamic Targets', style: 'solid', protocol: 'HTTPS' },
      { id: 'law_ecs_4', from: 'n_aws_ecs_ecr', to: 'n_aws_ecs_fargate', label: 'Pull Images', style: 'dashed', protocol: 'Docker' },
      { id: 'law_ecs_5', from: 'n_aws_ecs_fargate', to: 'n_aws_ecs_sqs', label: 'Async Jobs', style: 'solid', protocol: 'SQS' },
      { id: 'law_ecs_6', from: 'n_aws_ecs_fargate', to: 'n_aws_ecs_redis', label: 'Cart & Session', style: 'solid', protocol: 'Redis' },
      { id: 'law_ecs_7', from: 'n_aws_ecs_fargate', to: 'n_aws_ecs_aurora', label: 'Transactions', style: 'solid', protocol: 'SQL' },
      { id: 'law_ecs_8', from: 'n_aws_ecs_fargate', to: 'n_aws_ecs_sec', label: 'DB Credentials', style: 'dashed', protocol: 'HTTPS' }
    ]
  },

  // ==========================================
  // 5. AWS ENTERPRISE HUB-AND-SPOKE NETWORK (TRANSIT GATEWAY + MULTI-VPC)
  // ==========================================
  {
    id: 'template_aws_hybrid_transit_gateway',
    title: 'AWS Enterprise Hub-and-Spoke Network (Transit Gateway + Inspection + Shared Services)',
    description:
      'Topologia de rede corporativa multi-VPC na AWS (us-east-1) centralizada no AWS Transit Gateway interligando VPC de Inspeção/Egress (NAT + WAF), Spoke de Produção (EKS + RDS), Spoke de Shared Services (VPC Endpoints + IAM/KMS) e Datacenter On-Premises.',
    primaryProvider: 'aws',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    containers: [
      {
        id: 'c_aws_net_onprem',
        name: 'Corporate Datacenter (On-Premises)',
        provider: 'onprem',
        type: 'on_premise',
        cidrBlock: '192.168.0.0/16',
        borderStyle: 'dashed',
        x: 40,
        y: 60,
        width: 240,
        height: 510,
        color: '#64748B'
      },
      {
        id: 'c_aws_net_hub',
        name: 'Network Hub VPC (Inspection & Egress)',
        provider: 'aws',
        type: 'vpc',
        cidrBlock: '10.150.0.0/16',
        borderStyle: 'solid',
        x: 315,
        y: 60,
        width: 315,
        height: 510,
        color: '#FF9900'
      },
      {
        id: 'c_aws_net_prod',
        name: 'Spoke VPC — Production Workloads',
        provider: 'aws',
        type: 'vpc',
        cidrBlock: '10.151.0.0/16',
        borderStyle: 'dashed',
        x: 665,
        y: 60,
        width: 500,
        height: 240,
        color: '#10B981'
      },
      {
        id: 'c_aws_net_shared',
        name: 'Spoke VPC — Shared Services & Endpoints',
        provider: 'aws',
        type: 'vpc',
        cidrBlock: '10.152.0.0/16',
        borderStyle: 'dashed',
        x: 665,
        y: 330,
        width: 500,
        height: 240,
        color: '#3B82F6'
      }
    ],
    nodes: [
      {
        id: 'n_aws_net_dc',
        name: 'On-Prem Firewall / BGP Router',
        provider: 'onprem',
        category: 'networking',
        iconKey: 'onprem_firewall_appliance',
        resourceType: 'onprem_firewall_appliance',
        x: 95,
        y: 265,
        containerId: 'c_aws_net_onprem',
        specs: { count: 2 }
      },
      {
        id: 'n_aws_net_tgw',
        name: 'AWS Transit Gateway',
        provider: 'aws',
        category: 'networking',
        iconKey: 'aws_transit_gateway',
        resourceType: 'aws_ec2_transit_gateway',
        x: 395,
        y: 265,
        containerId: 'c_aws_net_hub',
        specs: { count: 1, region: 'us-east-1' }
      },
      {
        id: 'n_aws_net_nat',
        name: 'Centralized NAT Gateway (Multi-AZ)',
        provider: 'aws',
        category: 'networking',
        iconKey: 'aws_nat_gateway',
        resourceType: 'aws_nat_gateway',
        x: 395,
        y: 120,
        containerId: 'c_aws_net_hub',
        specs: { count: 2, region: 'us-east-1' }
      },
      {
        id: 'n_aws_net_waf',
        name: 'Edge ALB + AWS WAF',
        provider: 'aws',
        category: 'security',
        iconKey: 'aws_waf',
        resourceType: 'aws_wafv2_web_acl',
        x: 395,
        y: 425,
        containerId: 'c_aws_net_hub',
        specs: { count: 1, region: 'us-east-1' }
      },
      {
        id: 'n_aws_net_eks',
        name: 'Amazon EKS Private Cluster',
        provider: 'aws',
        category: 'container',
        iconKey: 'aws_eks',
        resourceType: 'aws_eks_cluster',
        x: 735,
        y: 135,
        containerId: 'c_aws_net_prod',
        specs: { instanceType: 'm6i.large', count: 3, region: 'us-east-1' }
      },
      {
        id: 'n_aws_net_rds',
        name: 'Amazon RDS Multi-AZ',
        provider: 'aws',
        category: 'database',
        iconKey: 'aws_rds',
        resourceType: 'aws_db_instance',
        x: 975,
        y: 135,
        containerId: 'c_aws_net_prod',
        specs: { instanceType: 'db.m6i.large', count: 2, storageGb: 300, region: 'us-east-1' }
      },
      {
        id: 'n_aws_net_vpce',
        name: 'AWS PrivateLink / VPC Endpoints',
        provider: 'aws',
        category: 'networking',
        iconKey: 'aws_vpc_endpoint',
        resourceType: 'aws_vpc_endpoint',
        x: 735,
        y: 410,
        containerId: 'c_aws_net_shared',
        specs: { count: 4, region: 'us-east-1' }
      },
      {
        id: 'n_aws_net_cw',
        name: 'Central CloudWatch & Flow Logs',
        provider: 'aws',
        category: 'devops',
        iconKey: 'aws_cloudwatch',
        resourceType: 'aws_cloudwatch_log_group',
        x: 975,
        y: 410,
        containerId: 'c_aws_net_shared',
        specs: { count: 1, region: 'us-east-1' }
      }
    ],
    links: [
      { id: 'law_net_1', from: 'n_aws_net_dc', to: 'n_aws_net_tgw', label: 'Direct Connect / VPN', style: 'solid', protocol: 'Peering' },
      { id: 'law_net_2', from: 'n_aws_net_tgw', to: 'n_aws_net_nat', label: 'Central Egress', style: 'solid', protocol: 'TCP' },
      { id: 'law_net_3', from: 'n_aws_net_waf', to: 'n_aws_net_tgw', label: 'Inspected Ingress', style: 'solid', protocol: 'HTTPS' },
      { id: 'law_net_4', from: 'n_aws_net_tgw', to: 'n_aws_net_eks', label: 'TGW Attachment', style: 'solid', protocol: 'Peering' },
      { id: 'law_net_5', from: 'n_aws_net_eks', to: 'n_aws_net_rds', label: 'Private DB Traffic', style: 'solid', protocol: 'SQL' },
      { id: 'law_net_6', from: 'n_aws_net_tgw', to: 'n_aws_net_vpce', label: 'Private AWS APIs', style: 'solid', protocol: 'HTTPS' },
      { id: 'law_net_7', from: 'n_aws_net_vpce', to: 'n_aws_net_cw', label: 'Central Telemetry', style: 'dashed', protocol: 'HTTPS' }
    ]
  },

  // ==========================================
  // 6. AWS EVENT-DRIVEN PAYMENTS & ORCHESTRATION (STEP FUNCTIONS + EVENTBRIDGE)
  // ==========================================
  {
    id: 'template_aws_step_functions_fintech',
    title: 'AWS Fintech Payments Orchestration (API Gateway + Step Functions + EventBridge + KMS)',
    description:
      'Motor financeiro orientado a eventos na AWS (sa-east-1) com Cognito, API Gateway, Step Functions (Saga Pattern), EventBridge, Lambda Workers, SQS/SNS, DynamoDB Ledger e criptografia AWS KMS.',
    primaryProvider: 'aws',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    containers: [
      {
        id: 'c_aws_fin_region',
        name: 'AWS Fintech Region (sa-east-1)',
        provider: 'aws',
        type: 'region',
        borderStyle: 'solid',
        x: 40,
        y: 40,
        width: 1140,
        height: 570,
        color: '#FF9900'
      },
      {
        id: 'c_aws_fin_api',
        name: 'Secure Payment API Boundary',
        provider: 'aws',
        type: 'subnet',
        cidrBlock: '10.160.1.0/24',
        isPublicSubnet: true,
        borderStyle: 'dashed',
        x: 80,
        y: 115,
        width: 270,
        height: 455,
        color: '#10B981'
      },
      {
        id: 'c_aws_fin_orch',
        name: 'Saga Orchestration & Event Bus',
        provider: 'aws',
        type: 'subnet',
        cidrBlock: '10.160.2.0/24',
        isPublicSubnet: false,
        borderStyle: 'dashed',
        x: 385,
        y: 115,
        width: 390,
        height: 455,
        color: '#FF9900'
      },
      {
        id: 'c_aws_fin_ledger',
        name: 'Ledger, Notifications & Security',
        provider: 'aws',
        type: 'subnet',
        cidrBlock: '10.160.3.0/24',
        isPublicSubnet: false,
        borderStyle: 'dashed',
        x: 810,
        y: 115,
        width: 330,
        height: 455,
        color: '#EF4444'
      }
    ],
    nodes: [
      {
        id: 'n_aws_fin_waf',
        name: 'AWS WAF (PCI Rules)',
        provider: 'aws',
        category: 'security',
        iconKey: 'aws_waf',
        resourceType: 'aws_wafv2_web_acl',
        x: 135,
        y: 175,
        containerId: 'c_aws_fin_api',
        specs: { count: 1, region: 'sa-east-1' }
      },
      {
        id: 'n_aws_fin_apigw',
        name: 'API Gateway (mTLS)',
        provider: 'aws',
        category: 'networking',
        iconKey: 'aws_api_gateway',
        resourceType: 'aws_api_gateway_rest_api',
        x: 135,
        y: 335,
        containerId: 'c_aws_fin_api',
        specs: { count: 1, region: 'sa-east-1' }
      },
      {
        id: 'n_aws_fin_cog',
        name: 'Amazon Cognito',
        provider: 'aws',
        category: 'security',
        iconKey: 'aws_cognito',
        resourceType: 'aws_cognito_user_pool',
        x: 135,
        y: 475,
        containerId: 'c_aws_fin_api',
        specs: { count: 1, region: 'sa-east-1' }
      },
      {
        id: 'n_aws_fin_sfn',
        name: 'AWS Step Functions (Payment Saga)',
        provider: 'aws',
        category: 'integration',
        iconKey: 'aws_step_functions',
        resourceType: 'aws_sfn_state_machine',
        x: 445,
        y: 195,
        containerId: 'c_aws_fin_orch',
        specs: { count: 1, region: 'sa-east-1' }
      },
      {
        id: 'n_aws_fin_lambda',
        name: 'Lambda (Anti-Fraud & Settlement)',
        provider: 'aws',
        category: 'compute',
        iconKey: 'aws_lambda',
        resourceType: 'aws_lambda_function',
        x: 635,
        y: 195,
        containerId: 'c_aws_fin_orch',
        specs: { count: 6, memoryMb: 1024, region: 'sa-east-1' }
      },
      {
        id: 'n_aws_fin_eb',
        name: 'Amazon EventBridge',
        provider: 'aws',
        category: 'integration',
        iconKey: 'aws_eventbridge',
        resourceType: 'aws_cloudwatch_event_bus',
        x: 445,
        y: 405,
        containerId: 'c_aws_fin_orch',
        specs: { count: 1, region: 'sa-east-1' }
      },
      {
        id: 'n_aws_fin_sqs',
        name: 'Amazon SQS FIFO (Settlement)',
        provider: 'aws',
        category: 'integration',
        iconKey: 'aws_sqs',
        resourceType: 'aws_sqs_queue',
        x: 635,
        y: 405,
        containerId: 'c_aws_fin_orch',
        specs: { count: 1, region: 'sa-east-1' }
      },
      {
        id: 'n_aws_fin_ddb',
        name: 'DynamoDB (Transaction Ledger)',
        provider: 'aws',
        category: 'database',
        iconKey: 'aws_dynamodb',
        resourceType: 'aws_dynamodb_table',
        x: 885,
        y: 175,
        containerId: 'c_aws_fin_ledger',
        specs: { count: 1, storageGb: 500, region: 'sa-east-1' }
      },
      {
        id: 'n_aws_fin_sns',
        name: 'Amazon SNS (Webhooks & Alerts)',
        provider: 'aws',
        category: 'integration',
        iconKey: 'aws_sns',
        resourceType: 'aws_sns_topic',
        x: 885,
        y: 335,
        containerId: 'c_aws_fin_ledger',
        specs: { count: 1, region: 'sa-east-1' }
      },
      {
        id: 'n_aws_fin_kms',
        name: 'AWS KMS (Tokenization)',
        provider: 'aws',
        category: 'security',
        iconKey: 'aws_kms',
        resourceType: 'aws_kms_key',
        x: 885,
        y: 475,
        containerId: 'c_aws_fin_ledger',
        specs: { count: 1, region: 'sa-east-1' }
      }
    ],
    links: [
      { id: 'law_fin_1', from: 'n_aws_fin_waf', to: 'n_aws_fin_apigw', label: 'PCI Filtered', style: 'solid', protocol: 'HTTPS' },
      { id: 'law_fin_2', from: 'n_aws_fin_cog', to: 'n_aws_fin_apigw', label: 'OAuth2 Scope', style: 'dashed', protocol: 'HTTPS' },
      { id: 'law_fin_3', from: 'n_aws_fin_apigw', to: 'n_aws_fin_sfn', label: 'Start Execution', style: 'solid', protocol: 'HTTPS' },
      { id: 'law_fin_4', from: 'n_aws_fin_sfn', to: 'n_aws_fin_lambda', label: 'Validate & Authorize', style: 'solid', protocol: 'HTTPS' },
      { id: 'law_fin_5', from: 'n_aws_fin_sfn', to: 'n_aws_fin_eb', label: 'Payment Events', style: 'solid', protocol: 'AMQP' },
      { id: 'law_fin_6', from: 'n_aws_fin_eb', to: 'n_aws_fin_sqs', label: 'Ordered FIFO', style: 'solid', protocol: 'SQS' },
      { id: 'law_fin_7', from: 'n_aws_fin_lambda', to: 'n_aws_fin_ddb', label: 'Idempotent Ledger', style: 'solid', protocol: 'DynamoDB' },
      { id: 'law_fin_8', from: 'n_aws_fin_eb', to: 'n_aws_fin_sns', label: 'Customer Alerts', style: 'solid', protocol: 'SNS' },
      { id: 'law_fin_9', from: 'n_aws_fin_lambda', to: 'n_aws_fin_kms', label: 'Sign & Encrypt', style: 'dashed', protocol: 'HTTPS' }
    ]
  }
];
