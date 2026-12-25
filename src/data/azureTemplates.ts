import { DiagramState } from '../types';

export const AZURE_EXTRA_TEMPLATES: DiagramState[] = [
  // ==========================================
  // 1. AZURE CLOUD-NATIVE E-COMMERCE (FRONT DOOR + CONTAINER APPS + POSTGRESQL + REDIS)
  // ==========================================
  {
    id: 'template_azure_container_apps_ecommerce',
    title: 'Azure Cloud-Native E-Commerce (Front Door + Container Apps + PostgreSQL + Redis)',
    description:
      'Arquitetura moderna de microsserviços serverless em Brazil South (brazilsouth) com Azure Front Door WAF, Azure Container Apps, Azure Functions, Service Bus, Azure Cache for Redis, PostgreSQL Flexible Server HA, Blob Storage e Key Vault.',
    primaryProvider: 'azure',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    containers: [
      {
        id: 'c_az_ec_sub',
        name: 'Azure Region — Brazil South (brazilsouth)',
        provider: 'azure',
        type: 'region',
        borderStyle: 'solid',
        x: 40,
        y: 40,
        width: 1160,
        height: 600,
        color: '#0078D4'
      },
      {
        id: 'c_az_ec_vnet',
        name: 'Azure Production VNet',
        provider: 'azure',
        type: 'vpc',
        cidrBlock: '10.210.0.0/16',
        borderStyle: 'dashed',
        x: 245,
        y: 100,
        width: 920,
        height: 510,
        color: '#0078D4'
      },
      {
        id: 'c_az_ec_edge',
        name: 'Ingress & App Gateway Subnet',
        provider: 'azure',
        type: 'subnet',
        cidrBlock: '10.210.1.0/24',
        isPublicSubnet: true,
        borderStyle: 'dashed',
        x: 275,
        y: 165,
        width: 245,
        height: 415,
        color: '#0EA5E9'
      },
      {
        id: 'c_az_ec_app',
        name: 'Private Container Apps & Messaging Subnet',
        provider: 'azure',
        type: 'subnet',
        cidrBlock: '10.210.2.0/24',
        isPublicSubnet: false,
        borderStyle: 'dashed',
        x: 550,
        y: 165,
        width: 290,
        height: 415,
        color: '#0078D4'
      },
      {
        id: 'c_az_ec_data',
        name: 'Private Data & Secrets Subnet',
        provider: 'azure',
        type: 'subnet',
        cidrBlock: '10.210.3.0/24',
        isPublicSubnet: false,
        borderStyle: 'dashed',
        x: 865,
        y: 165,
        width: 275,
        height: 415,
        color: '#6366F1'
      }
    ],
    nodes: [
      {
        id: 'n_az_ec_fd',
        name: 'Azure Front Door (CDN + WAF)',
        provider: 'azure',
        category: 'networking',
        iconKey: 'azure_front_door',
        resourceType: 'azurerm_cdn_frontdoor_profile',
        x: 80,
        y: 205,
        containerId: 'c_az_ec_sub',
        specs: { count: 1, transferGb: 1000, region: 'global' }
      },
      {
        id: 'n_az_ec_blob',
        name: 'Azure Blob Storage (Media)',
        provider: 'azure',
        category: 'storage',
        iconKey: 'azure_blob',
        resourceType: 'azurerm_storage_account',
        x: 80,
        y: 425,
        containerId: 'c_az_ec_sub',
        specs: { storageGb: 1500, region: 'brazilsouth' }
      },
      {
        id: 'n_az_ec_appgw',
        name: 'Application Gateway (WAF v2)',
        provider: 'azure',
        category: 'networking',
        iconKey: 'azure_appgw',
        resourceType: 'azurerm_application_gateway',
        x: 330,
        y: 235,
        containerId: 'c_az_ec_edge',
        specs: { count: 1, isPublic: true, region: 'brazilsouth' }
      },
      {
        id: 'n_az_ec_entra',
        name: 'Microsoft Entra ID (B2C Auth)',
        provider: 'azure',
        category: 'security',
        iconKey: 'azure_entra_id',
        resourceType: 'azuread_application',
        x: 330,
        y: 420,
        containerId: 'c_az_ec_edge',
        specs: { count: 1, region: 'global' }
      },
      {
        id: 'n_az_ec_aca',
        name: 'Azure Container Apps (Microservices)',
        provider: 'azure',
        category: 'container',
        iconKey: 'azure_container_apps',
        resourceType: 'azurerm_container_app',
        x: 620,
        y: 205,
        containerId: 'c_az_ec_app',
        specs: { count: 4, cpu: 2, memory: 4096, region: 'brazilsouth' }
      },
      {
        id: 'n_az_ec_sb',
        name: 'Azure Service Bus (Orders)',
        provider: 'azure',
        category: 'integration',
        iconKey: 'azure_service_bus',
        resourceType: 'azurerm_servicebus_namespace',
        x: 620,
        y: 350,
        containerId: 'c_az_ec_app',
        specs: { count: 1, region: 'brazilsouth' }
      },
      {
        id: 'n_az_ec_fn',
        name: 'Azure Functions (Billing Worker)',
        provider: 'azure',
        category: 'compute',
        iconKey: 'azure_functions',
        resourceType: 'azurerm_linux_function_app',
        x: 620,
        y: 480,
        containerId: 'c_az_ec_app',
        specs: { count: 3, region: 'brazilsouth' }
      },
      {
        id: 'n_az_ec_redis',
        name: 'Azure Cache for Redis',
        provider: 'azure',
        category: 'database',
        iconKey: 'azure_redis',
        resourceType: 'azurerm_redis_cache',
        x: 935,
        y: 205,
        containerId: 'c_az_ec_data',
        specs: { count: 2, tier: 'Standard', region: 'brazilsouth' }
      },
      {
        id: 'n_az_ec_pg',
        name: 'Azure Database for PostgreSQL HA',
        provider: 'azure',
        category: 'database',
        iconKey: 'azure_postgres',
        resourceType: 'azurerm_postgresql_flexible_server',
        x: 935,
        y: 350,
        containerId: 'c_az_ec_data',
        specs: { instanceType: 'GP_Standard_D4s_v3', count: 2, storageGb: 512, region: 'brazilsouth' }
      },
      {
        id: 'n_az_ec_kv',
        name: 'Azure Key Vault',
        provider: 'azure',
        category: 'security',
        iconKey: 'azure_key_vault',
        resourceType: 'azurerm_key_vault',
        x: 935,
        y: 480,
        containerId: 'c_az_ec_data',
        specs: { count: 1, region: 'brazilsouth' }
      }
    ],
    links: [
      { id: 'laz_ec_1', from: 'n_az_ec_fd', to: 'n_az_ec_appgw', label: 'Anycast HTTPS', style: 'solid', protocol: 'HTTPS' },
      { id: 'laz_ec_2', from: 'n_az_ec_fd', to: 'n_az_ec_blob', label: 'Static Assets', style: 'dashed', protocol: 'HTTPS' },
      { id: 'laz_ec_3', from: 'n_az_ec_entra', to: 'n_az_ec_appgw', label: 'OIDC / JWT', style: 'dashed', protocol: 'HTTPS' },
      { id: 'laz_ec_4', from: 'n_az_ec_appgw', to: 'n_az_ec_aca', label: 'Private Ingress', style: 'solid', protocol: 'HTTPS' },
      { id: 'laz_ec_5', from: 'n_az_ec_aca', to: 'n_az_ec_redis', label: 'Session & Cart', style: 'solid', protocol: 'Redis' },
      { id: 'laz_ec_6', from: 'n_az_ec_aca', to: 'n_az_ec_pg', label: 'Private Endpoint', style: 'solid', protocol: 'SQL' },
      { id: 'laz_ec_7', from: 'n_az_ec_aca', to: 'n_az_ec_sb', label: 'Order Topics', style: 'solid', protocol: 'AMQP' },
      { id: 'laz_ec_8', from: 'n_az_ec_sb', to: 'n_az_ec_fn', label: 'Async Consumer', style: 'solid', protocol: 'AMQP' },
      { id: 'laz_ec_9', from: 'n_az_ec_fn', to: 'n_az_ec_kv', label: 'Managed Identity', style: 'dashed', protocol: 'HTTPS' }
    ]
  },

  // ==========================================
  // 2. AZURE GLOBAL ACTIVE-ACTIVE DR (FRONT DOOR + AKS + COSMOS DB MULTI-REGION)
  // ==========================================
  {
    id: 'template_azure_global_cosmos_dr',
    title: 'Azure Global Active-Active DR (Front Door + AKS Multi-Region + Cosmos DB)',
    description:
      'Topologia global Active-Active entre Brazil South (brazilsouth) e East US (eastus) com Azure Front Door, clusters AKS em ambas regiões, Cosmos DB com escrita multi-região (99.999% SLA), Blob Geo-Redundant (GRS) e Azure Monitor.',
    primaryProvider: 'azure',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    containers: [
      {
        id: 'c_az_dr_global',
        name: 'Azure Global Routing & Observability (global)',
        provider: 'azure',
        type: 'cloud_group',
        borderStyle: 'solid',
        x: 40,
        y: 35,
        width: 1120,
        height: 155,
        color: '#0078D4'
      },
      {
        id: 'c_az_dr_br',
        name: 'Primary Region — Azure Brazil South (brazilsouth)',
        provider: 'azure',
        type: 'region',
        cidrBlock: '10.220.0.0/16',
        borderStyle: 'solid',
        x: 40,
        y: 220,
        width: 540,
        height: 410,
        color: '#0078D4'
      },
      {
        id: 'c_az_dr_us',
        name: 'Active Secondary Region — Azure East US (eastus)',
        provider: 'azure',
        type: 'region',
        cidrBlock: '10.221.0.0/16',
        borderStyle: 'solid',
        x: 620,
        y: 220,
        width: 540,
        height: 410,
        color: '#0EA5E9'
      }
    ],
    nodes: [
      {
        id: 'n_az_dr_fd',
        name: 'Azure Front Door Premium (WAF)',
        provider: 'azure',
        category: 'networking',
        iconKey: 'azure_front_door',
        resourceType: 'azurerm_cdn_frontdoor_profile',
        x: 240,
        y: 80,
        containerId: 'c_az_dr_global',
        specs: { count: 1, isPublic: true, region: 'global' }
      },
      {
        id: 'n_az_dr_entra',
        name: 'Microsoft Entra ID Global',
        provider: 'azure',
        category: 'security',
        iconKey: 'azure_entra_id',
        resourceType: 'azuread_application',
        x: 560,
        y: 80,
        containerId: 'c_az_dr_global',
        specs: { count: 1, region: 'global' }
      },
      {
        id: 'n_az_dr_mon',
        name: 'Azure Monitor (Global Alerts)',
        provider: 'azure',
        category: 'devops',
        iconKey: 'azure_monitor',
        resourceType: 'azurerm_monitor_action_group',
        x: 880,
        y: 80,
        containerId: 'c_az_dr_global',
        specs: { count: 1, region: 'global' }
      },
      {
        id: 'n_az_dr_aks_br',
        name: 'AKS Cluster (Brazil South)',
        provider: 'azure',
        category: 'container',
        iconKey: 'azure_aks',
        resourceType: 'azurerm_kubernetes_cluster',
        x: 100,
        y: 295,
        containerId: 'c_az_dr_br',
        specs: { instanceType: 'Standard_D4s_v5', count: 4, region: 'brazilsouth' }
      },
      {
        id: 'n_az_dr_redis_br',
        name: 'Azure Redis Geo-Replica (BR)',
        provider: 'azure',
        category: 'database',
        iconKey: 'azure_redis',
        resourceType: 'azurerm_redis_cache',
        x: 340,
        y: 295,
        containerId: 'c_az_dr_br',
        specs: { count: 2, tier: 'Premium', region: 'brazilsouth' }
      },
      {
        id: 'n_az_dr_cosmos_br',
        name: 'Cosmos DB Multi-Write (BR)',
        provider: 'azure',
        category: 'database',
        iconKey: 'azure_cosmos',
        resourceType: 'azurerm_cosmosdb_account',
        x: 100,
        y: 470,
        containerId: 'c_az_dr_br',
        specs: { count: 1, storageGb: 500, region: 'brazilsouth' }
      },
      {
        id: 'n_az_dr_blob_br',
        name: 'Blob Storage RA-GRS (BR)',
        provider: 'azure',
        category: 'storage',
        iconKey: 'azure_blob',
        resourceType: 'azurerm_storage_account',
        x: 340,
        y: 470,
        containerId: 'c_az_dr_br',
        specs: { storageGb: 2000, region: 'brazilsouth' }
      },
      {
        id: 'n_az_dr_aks_us',
        name: 'AKS Cluster (East US)',
        provider: 'azure',
        category: 'container',
        iconKey: 'azure_aks',
        resourceType: 'azurerm_kubernetes_cluster',
        x: 680,
        y: 295,
        containerId: 'c_az_dr_us',
        specs: { instanceType: 'Standard_D4s_v5', count: 4, region: 'eastus' }
      },
      {
        id: 'n_az_dr_redis_us',
        name: 'Azure Redis Geo-Replica (US)',
        provider: 'azure',
        category: 'database',
        iconKey: 'azure_redis',
        resourceType: 'azurerm_redis_cache',
        x: 920,
        y: 295,
        containerId: 'c_az_dr_us',
        specs: { count: 2, tier: 'Premium', region: 'eastus' }
      },
      {
        id: 'n_az_dr_cosmos_us',
        name: 'Cosmos DB Multi-Write (US)',
        provider: 'azure',
        category: 'database',
        iconKey: 'azure_cosmos',
        resourceType: 'azurerm_cosmosdb_account',
        x: 680,
        y: 470,
        containerId: 'c_az_dr_us',
        specs: { count: 1, storageGb: 500, region: 'eastus' }
      },
      {
        id: 'n_az_dr_blob_us',
        name: 'Blob Storage Replica (US)',
        provider: 'azure',
        category: 'storage',
        iconKey: 'azure_blob',
        resourceType: 'azurerm_storage_account',
        x: 920,
        y: 470,
        containerId: 'c_az_dr_us',
        specs: { storageGb: 2000, region: 'eastus' }
      }
    ],
    links: [
      { id: 'laz_dr_1', from: 'n_az_dr_fd', to: 'n_az_dr_aks_br', label: 'Active LATAM', style: 'solid', protocol: 'HTTPS' },
      { id: 'laz_dr_2', from: 'n_az_dr_fd', to: 'n_az_dr_aks_us', label: 'Active US / Failover', style: 'solid', protocol: 'HTTPS' },
      { id: 'laz_dr_3', from: 'n_az_dr_entra', to: 'n_az_dr_fd', label: 'Zero-Trust Auth', style: 'dashed', protocol: 'HTTPS' },
      { id: 'laz_dr_4', from: 'n_az_dr_aks_br', to: 'n_az_dr_redis_br', label: 'Local Cache', style: 'solid', protocol: 'Redis' },
      { id: 'laz_dr_5', from: 'n_az_dr_aks_br', to: 'n_az_dr_cosmos_br', label: 'Local Write (<10ms)', style: 'solid', protocol: 'HTTPS' },
      { id: 'laz_dr_6', from: 'n_az_dr_aks_us', to: 'n_az_dr_redis_us', label: 'Local Cache', style: 'solid', protocol: 'Redis' },
      { id: 'laz_dr_7', from: 'n_az_dr_aks_us', to: 'n_az_dr_cosmos_us', label: 'Local Write (<10ms)', style: 'solid', protocol: 'HTTPS' },
      { id: 'laz_dr_8', from: 'n_az_dr_cosmos_br', to: 'n_az_dr_cosmos_us', label: 'Active-Active Sync', style: 'dashed', protocol: 'HTTPS' },
      { id: 'laz_dr_9', from: 'n_az_dr_blob_br', to: 'n_az_dr_blob_us', label: 'GRS Replication', style: 'dashed', protocol: 'HTTPS' },
      { id: 'laz_dr_10', from: 'n_az_dr_fd', to: 'n_az_dr_mon', label: 'Health Probes', style: 'dashed', protocol: 'HTTPS' }
    ]
  },

  // ==========================================
  // 3. AZURE OPENAI ENTERPRISE GENAI & RAG PLATFORM
  // ==========================================
  {
    id: 'template_azure_openai_rag_platform',
    title: 'Azure OpenAI Enterprise GenAI & RAG Platform (Container Apps + Cosmos DB + Key Vault)',
    description:
      'Plataforma corporativa de IA Generativa no Microsoft Azure (eastus) com Application Gateway WAF, Entra ID SSO, Container Apps RAG Orchestrator, Azure OpenAI Service (GPT-4o & Embeddings), Cosmos DB Vector Search, Blob Storage e Key Vault.',
    primaryProvider: 'azure',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    containers: [
      {
        id: 'c_az_ai_region',
        name: 'Azure AI Region (eastus)',
        provider: 'azure',
        type: 'region',
        borderStyle: 'solid',
        x: 40,
        y: 40,
        width: 1140,
        height: 580,
        color: '#0078D4'
      },
      {
        id: 'c_az_ai_edge',
        name: 'Ingress & Identity Boundary',
        provider: 'azure',
        type: 'subnet',
        cidrBlock: '10.230.1.0/24',
        isPublicSubnet: true,
        borderStyle: 'dashed',
        x: 80,
        y: 115,
        width: 280,
        height: 465,
        color: '#0EA5E9'
      },
      {
        id: 'c_az_ai_stack',
        name: 'Private Azure OpenAI & RAG Stack',
        provider: 'azure',
        type: 'ai_stack',
        borderStyle: 'dashed',
        x: 395,
        y: 115,
        width: 745,
        height: 465,
        color: '#6366F1'
      }
    ],
    nodes: [
      {
        id: 'n_az_ai_appgw',
        name: 'Application Gateway (WAF)',
        provider: 'azure',
        category: 'networking',
        iconKey: 'azure_appgw',
        resourceType: 'azurerm_application_gateway',
        x: 135,
        y: 185,
        containerId: 'c_az_ai_edge',
        specs: { count: 1, isPublic: true, region: 'eastus' }
      },
      {
        id: 'n_az_ai_entra',
        name: 'Microsoft Entra ID (SSO / RBAC)',
        provider: 'azure',
        category: 'security',
        iconKey: 'azure_entra_id',
        resourceType: 'azuread_application',
        x: 135,
        y: 345,
        containerId: 'c_az_ai_edge',
        specs: { count: 1, region: 'global' }
      },
      {
        id: 'n_az_ai_mon',
        name: 'Azure Monitor (Token & Latency)',
        provider: 'azure',
        category: 'devops',
        iconKey: 'azure_monitor',
        resourceType: 'azurerm_application_insights',
        x: 135,
        y: 480,
        containerId: 'c_az_ai_edge',
        specs: { count: 1, region: 'eastus' }
      },
      {
        id: 'n_az_ai_aca',
        name: 'Container Apps (Copilot API)',
        provider: 'azure',
        category: 'container',
        iconKey: 'azure_container_apps',
        resourceType: 'azurerm_container_app',
        x: 455,
        y: 235,
        containerId: 'c_az_ai_stack',
        specs: { count: 3, cpu: 2, memory: 4096, region: 'eastus' }
      },
      {
        id: 'n_az_ai_redis',
        name: 'Azure Redis (Semantic Cache)',
        provider: 'azure',
        category: 'database',
        iconKey: 'azure_redis',
        resourceType: 'azurerm_redis_cache',
        x: 455,
        y: 430,
        containerId: 'c_az_ai_stack',
        specs: { count: 2, tier: 'Standard', region: 'eastus' }
      },
      {
        id: 'n_az_ai_oai',
        name: 'Azure OpenAI (GPT-4o & Embeddings)',
        provider: 'azure',
        category: 'ai',
        iconKey: 'azure_openai',
        resourceType: 'azurerm_cognitive_account',
        x: 725,
        y: 235,
        containerId: 'c_az_ai_stack',
        specs: { count: 1, region: 'eastus' }
      },
      {
        id: 'n_az_ai_cosmos',
        name: 'Cosmos DB (Vector Index & Memory)',
        provider: 'azure',
        category: 'database',
        iconKey: 'azure_cosmos',
        resourceType: 'azurerm_cosmosdb_account',
        x: 725,
        y: 430,
        containerId: 'c_az_ai_stack',
        specs: { count: 1, storageGb: 300, region: 'eastus' }
      },
      {
        id: 'n_az_ai_blob',
        name: 'Blob Storage (Enterprise Docs)',
        provider: 'azure',
        category: 'storage',
        iconKey: 'azure_blob',
        resourceType: 'azurerm_storage_account',
        x: 970,
        y: 235,
        containerId: 'c_az_ai_stack',
        specs: { storageGb: 2000, region: 'eastus' }
      },
      {
        id: 'n_az_ai_kv',
        name: 'Azure Key Vault (API Keys & CMK)',
        provider: 'azure',
        category: 'security',
        iconKey: 'azure_key_vault',
        resourceType: 'azurerm_key_vault',
        x: 970,
        y: 430,
        containerId: 'c_az_ai_stack',
        specs: { count: 1, region: 'eastus' }
      }
    ],
    links: [
      { id: 'laz_ai_1', from: 'n_az_ai_appgw', to: 'n_az_ai_aca', label: 'Private HTTPS', style: 'solid', protocol: 'HTTPS' },
      { id: 'laz_ai_2', from: 'n_az_ai_entra', to: 'n_az_ai_aca', label: 'Entra Token Auth', style: 'dashed', protocol: 'HTTPS' },
      { id: 'laz_ai_3', from: 'n_az_ai_aca', to: 'n_az_ai_redis', label: 'Semantic Lookup', style: 'solid', protocol: 'Redis' },
      { id: 'laz_ai_4', from: 'n_az_ai_aca', to: 'n_az_ai_oai', label: 'Private Link API', style: 'solid', protocol: 'HTTPS' },
      { id: 'laz_ai_5', from: 'n_az_ai_aca', to: 'n_az_ai_cosmos', label: 'Vector RAG & Chat', style: 'solid', protocol: 'HTTPS' },
      { id: 'laz_ai_6', from: 'n_az_ai_blob', to: 'n_az_ai_oai', label: 'Chunk & Embed', style: 'dashed', protocol: 'HTTPS' },
      { id: 'laz_ai_7', from: 'n_az_ai_aca', to: 'n_az_ai_kv', label: 'Managed Identity', style: 'dashed', protocol: 'HTTPS' },
      { id: 'laz_ai_8', from: 'n_az_ai_aca', to: 'n_az_ai_mon', label: 'Telemetry', style: 'dashed', protocol: 'HTTPS' }
    ]
  },

  // ==========================================
  // 4. AZURE MODERN DATA LAKEHOUSE (EVENT HUBS + DATABRICKS + SYNAPSE)
  // ==========================================
  {
    id: 'template_azure_lakehouse_databricks_synapse',
    title: 'Azure Modern Data Lakehouse & Analytics (Event Hubs + Databricks + Synapse)',
    description:
      'Plataforma de Engenharia de Dados e Lakehouse no Azure (brazilsouth) com ingestão em tempo real via Event Hubs, armazenamento ADLS Gen2 (Blob Storage), processamento Medallion no Azure Databricks, Data Warehouse Synapse Analytics e Azure SQL.',
    primaryProvider: 'azure',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    containers: [
      {
        id: 'c_az_lh_region',
        name: 'Azure Analytics Region (brazilsouth)',
        provider: 'azure',
        type: 'region',
        borderStyle: 'solid',
        x: 40,
        y: 40,
        width: 1140,
        height: 570,
        color: '#0078D4'
      },
      {
        id: 'c_az_lh_ingest',
        name: 'Ingestion & ADLS Gen2 Storage',
        provider: 'azure',
        type: 'subnet',
        cidrBlock: '10.240.1.0/24',
        borderStyle: 'dashed',
        x: 80,
        y: 115,
        width: 280,
        height: 455,
        color: '#0EA5E9'
      },
      {
        id: 'c_az_lh_proc',
        name: 'Lakehouse Processing (Delta Lake)',
        provider: 'azure',
        type: 'subnet',
        cidrBlock: '10.240.2.0/24',
        borderStyle: 'dashed',
        x: 395,
        y: 115,
        width: 315,
        height: 455,
        color: '#F97316'
      },
      {
        id: 'c_az_lh_serve',
        name: 'Warehouse, Serving & Governance',
        provider: 'azure',
        type: 'subnet',
        cidrBlock: '10.240.3.0/24',
        borderStyle: 'dashed',
        x: 745,
        y: 115,
        width: 395,
        height: 455,
        color: '#6366F1'
      }
    ],
    nodes: [
      {
        id: 'n_az_lh_eh',
        name: 'Azure Event Hubs (Kafka Streaming)',
        provider: 'azure',
        category: 'integration',
        iconKey: 'azure_event_hubs',
        resourceType: 'azurerm_eventhub_namespace',
        x: 135,
        y: 185,
        containerId: 'c_az_lh_ingest',
        specs: { count: 2, region: 'brazilsouth' }
      },
      {
        id: 'n_az_lh_adls',
        name: 'Blob Storage / ADLS Gen2 Lake',
        provider: 'azure',
        category: 'storage',
        iconKey: 'azure_blob',
        resourceType: 'azurerm_storage_account',
        x: 135,
        y: 395,
        containerId: 'c_az_lh_ingest',
        specs: { storageGb: 15000, region: 'brazilsouth' }
      },
      {
        id: 'n_az_lh_dbx',
        name: 'Azure Databricks (Spark & Delta)',
        provider: 'azure',
        category: 'analytics',
        iconKey: 'azure_databricks',
        resourceType: 'azurerm_databricks_workspace',
        x: 465,
        y: 225,
        containerId: 'c_az_lh_proc',
        specs: { instanceType: 'Standard_DS4_v2', count: 4, region: 'brazilsouth' }
      },
      {
        id: 'n_az_lh_kv',
        name: 'Azure Key Vault (Secrets)',
        provider: 'azure',
        category: 'security',
        iconKey: 'azure_key_vault',
        resourceType: 'azurerm_key_vault',
        x: 465,
        y: 415,
        containerId: 'c_az_lh_proc',
        specs: { count: 1, region: 'brazilsouth' }
      },
      {
        id: 'n_az_lh_synapse',
        name: 'Azure Synapse Analytics',
        provider: 'azure',
        category: 'analytics',
        iconKey: 'azure_synapse',
        resourceType: 'azurerm_synapse_workspace',
        x: 795,
        y: 185,
        containerId: 'c_az_lh_serve',
        specs: { count: 1, region: 'brazilsouth' }
      },
      {
        id: 'n_az_lh_sql',
        name: 'Azure SQL Serving Mart',
        provider: 'azure',
        category: 'database',
        iconKey: 'azure_sql',
        resourceType: 'azurerm_mssql_database',
        x: 795,
        y: 395,
        containerId: 'c_az_lh_serve',
        specs: { count: 1, storageGb: 1000, region: 'brazilsouth' }
      },
      {
        id: 'n_az_lh_mon',
        name: 'Azure Monitor Pipelines',
        provider: 'azure',
        category: 'devops',
        iconKey: 'azure_monitor',
        resourceType: 'azurerm_log_analytics_workspace',
        x: 985,
        y: 290,
        containerId: 'c_az_lh_serve',
        specs: { count: 1, region: 'brazilsouth' }
      }
    ],
    links: [
      { id: 'laz_lh_1', from: 'n_az_lh_eh', to: 'n_az_lh_dbx', label: 'Structured Streaming', style: 'solid', protocol: 'Kafka' },
      { id: 'laz_lh_2', from: 'n_az_lh_eh', to: 'n_az_lh_adls', label: 'Capture Bronze', style: 'dashed', protocol: 'HTTPS' },
      { id: 'laz_lh_3', from: 'n_az_lh_adls', to: 'n_az_lh_dbx', label: 'Medallion ETL', style: 'solid', protocol: 'HTTPS' },
      { id: 'laz_lh_4', from: 'n_az_lh_dbx', to: 'n_az_lh_synapse', label: 'Gold Delta Tables', style: 'solid', protocol: 'HTTPS' },
      { id: 'laz_lh_5', from: 'n_az_lh_synapse', to: 'n_az_lh_sql', label: 'Aggregated Marts', style: 'solid', protocol: 'SQL' },
      { id: 'laz_lh_6', from: 'n_az_lh_kv', to: 'n_az_lh_dbx', label: 'Scoped Credentials', style: 'dashed', protocol: 'HTTPS' },
      { id: 'laz_lh_7', from: 'n_az_lh_synapse', to: 'n_az_lh_mon', label: 'Diagnostic Logs', style: 'dashed', protocol: 'HTTPS' }
    ]
  },

  // ==========================================
  // 5. AZURE ZERO-TRUST HUB-AND-SPOKE LANDING ZONE
  // ==========================================
  {
    id: 'template_azure_zero_trust_landing_zone',
    title: 'Azure Zero-Trust Hub-and-Spoke Landing Zone (ExpressRoute + Firewall + AKS + Entra ID)',
    description:
      'Arquitetura Cloud Adoption Framework (CAF) no Azure com conexão privada ExpressRoute, Hub VNet com Azure Firewall e Load Balancer, Spoke de Produção (AKS + Azure SQL) e camada de governança Zero-Trust (Entra ID, Key Vault e Azure Monitor).',
    primaryProvider: 'azure',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    containers: [
      {
        id: 'c_az_zt_hub',
        name: 'Connectivity Hub VNet (Subscription Hub)',
        provider: 'azure',
        type: 'azure_subscription',
        cidrBlock: '10.250.0.0/16',
        borderStyle: 'solid',
        x: 40,
        y: 50,
        width: 340,
        height: 530,
        color: '#0078D4'
      },
      {
        id: 'c_az_zt_spoke',
        name: 'Production Landing Zone Spoke VNet',
        provider: 'azure',
        type: 'vpc',
        cidrBlock: '10.251.0.0/16',
        borderStyle: 'dashed',
        x: 415,
        y: 50,
        width: 410,
        height: 530,
        color: '#10B981'
      },
      {
        id: 'c_az_zt_gov',
        name: 'Identity, Secrets & Observability Plane',
        provider: 'azure',
        type: 'resource_group',
        borderStyle: 'dashed',
        x: 860,
        y: 50,
        width: 300,
        height: 530,
        color: '#6366F1'
      }
    ],
    nodes: [
      {
        id: 'n_az_zt_er',
        name: 'Azure ExpressRoute',
        provider: 'azure',
        category: 'networking',
        iconKey: 'azure_expressroute',
        resourceType: 'azurerm_express_route_circuit',
        x: 130,
        y: 135,
        containerId: 'c_az_zt_hub',
        specs: { count: 1, region: 'brazilsouth' }
      },
      {
        id: 'n_az_zt_fw',
        name: 'Azure Firewall Premium (IDPS)',
        provider: 'azure',
        category: 'security',
        iconKey: 'azure_firewall',
        resourceType: 'azurerm_firewall',
        x: 130,
        y: 295,
        containerId: 'c_az_zt_hub',
        specs: { count: 1, region: 'brazilsouth' }
      },
      {
        id: 'n_az_zt_lb',
        name: 'Azure Load Balancer Standard',
        provider: 'azure',
        category: 'networking',
        iconKey: 'azure_load_balancer',
        resourceType: 'azurerm_lb',
        x: 130,
        y: 455,
        containerId: 'c_az_zt_hub',
        specs: { count: 1, region: 'brazilsouth' }
      },
      {
        id: 'n_az_zt_aks',
        name: 'Private AKS Cluster',
        provider: 'azure',
        category: 'container',
        iconKey: 'azure_aks',
        resourceType: 'azurerm_kubernetes_cluster',
        x: 540,
        y: 145,
        containerId: 'c_az_zt_spoke',
        specs: { instanceType: 'Standard_D4s_v5', count: 3, region: 'brazilsouth' }
      },
      {
        id: 'n_az_zt_vm',
        name: 'Azure Virtual Machines (App Tier)',
        provider: 'azure',
        category: 'compute',
        iconKey: 'azure_vm',
        resourceType: 'azurerm_linux_virtual_machine',
        x: 540,
        y: 305,
        containerId: 'c_az_zt_spoke',
        specs: { instanceType: 'Standard_D2s_v5', count: 2, region: 'brazilsouth' }
      },
      {
        id: 'n_az_zt_sql',
        name: 'Azure SQL Private Link',
        provider: 'azure',
        category: 'database',
        iconKey: 'azure_sql',
        resourceType: 'azurerm_mssql_database',
        x: 540,
        y: 455,
        containerId: 'c_az_zt_spoke',
        specs: { count: 1, storageGb: 500, region: 'brazilsouth' }
      },
      {
        id: 'n_az_zt_entra',
        name: 'Microsoft Entra ID (Conditional Access)',
        provider: 'azure',
        category: 'security',
        iconKey: 'azure_entra_id',
        resourceType: 'azuread_application',
        x: 930,
        y: 145,
        containerId: 'c_az_zt_gov',
        specs: { count: 1, region: 'global' }
      },
      {
        id: 'n_az_zt_kv',
        name: 'Azure Key Vault (HSM)',
        provider: 'azure',
        category: 'security',
        iconKey: 'azure_key_vault',
        resourceType: 'azurerm_key_vault',
        x: 930,
        y: 305,
        containerId: 'c_az_zt_gov',
        specs: { count: 1, region: 'brazilsouth' }
      },
      {
        id: 'n_az_zt_mon',
        name: 'Azure Monitor & Log Analytics',
        provider: 'azure',
        category: 'devops',
        iconKey: 'azure_monitor',
        resourceType: 'azurerm_log_analytics_workspace',
        x: 930,
        y: 455,
        containerId: 'c_az_zt_gov',
        specs: { count: 1, region: 'brazilsouth' }
      }
    ],
    links: [
      { id: 'laz_zt_1', from: 'n_az_zt_er', to: 'n_az_zt_fw', label: 'Private Peering', style: 'solid', protocol: 'Peering' },
      { id: 'laz_zt_2', from: 'n_az_zt_lb', to: 'n_az_zt_fw', label: 'UDR Inspection', style: 'solid', protocol: 'TCP' },
      { id: 'laz_zt_3', from: 'n_az_zt_fw', to: 'n_az_zt_aks', label: 'VNet Peering', style: 'solid', protocol: 'HTTPS' },
      { id: 'laz_zt_4', from: 'n_az_zt_fw', to: 'n_az_zt_vm', label: 'Allowed Subnets', style: 'solid', protocol: 'TCP' },
      { id: 'laz_zt_5', from: 'n_az_zt_aks', to: 'n_az_zt_sql', label: 'Private Endpoint', style: 'solid', protocol: 'SQL' },
      { id: 'laz_zt_6', from: 'n_az_zt_vm', to: 'n_az_zt_sql', label: 'Private Endpoint', style: 'solid', protocol: 'SQL' },
      { id: 'laz_zt_7', from: 'n_az_zt_aks', to: 'n_az_zt_entra', label: 'Workload Identity', style: 'dashed', protocol: 'HTTPS' },
      { id: 'laz_zt_8', from: 'n_az_zt_aks', to: 'n_az_zt_kv', label: 'CSI Secrets Driver', style: 'dashed', protocol: 'HTTPS' },
      { id: 'laz_zt_9', from: 'n_az_zt_fw', to: 'n_az_zt_mon', label: 'SIEM / Flow Logs', style: 'dashed', protocol: 'HTTPS' }
    ]
  },

  // ==========================================
  // 6. AZURE ENTERPRISE EVENT-DRIVEN INTEGRATION (EVENT GRID + LOGIC APPS + SERVICE BUS)
  // ==========================================
  {
    id: 'template_azure_event_driven_integration',
    title: 'Azure Enterprise Integration & Automation (Event Grid + Logic Apps + Functions + Service Bus)',
    description:
      'Barramento corporativo de integração B2B/ERP no Microsoft Azure (brazilsouth) conectando App Service, Event Grid, Logic Apps (workflows low-code), Azure Functions, Service Bus e bancos gerenciados Azure SQL e Cosmos DB.',
    primaryProvider: 'azure',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    containers: [
      {
        id: 'c_az_int_rg',
        name: 'Azure Integration Platform (brazilsouth)',
        provider: 'azure',
        type: 'region',
        borderStyle: 'solid',
        x: 40,
        y: 40,
        width: 1120,
        height: 550,
        color: '#0078D4'
      },
      {
        id: 'c_az_int_front',
        name: 'Web & Partner Ingress',
        provider: 'azure',
        type: 'subnet',
        cidrBlock: '10.260.1.0/24',
        isPublicSubnet: true,
        borderStyle: 'dashed',
        x: 80,
        y: 115,
        width: 260,
        height: 435,
        color: '#0EA5E9'
      },
      {
        id: 'c_az_int_bus',
        name: 'Serverless Event & Workflow Mesh',
        provider: 'azure',
        type: 'subnet',
        cidrBlock: '10.260.2.0/24',
        isPublicSubnet: false,
        borderStyle: 'dashed',
        x: 375,
        y: 115,
        width: 400,
        height: 435,
        color: '#0078D4'
      },
      {
        id: 'c_az_int_data',
        name: 'Operational Persistence',
        provider: 'azure',
        type: 'subnet',
        cidrBlock: '10.260.3.0/24',
        isPublicSubnet: false,
        borderStyle: 'dashed',
        x: 810,
        y: 115,
        width: 310,
        height: 435,
        color: '#6366F1'
      }
    ],
    nodes: [
      {
        id: 'n_az_int_appgw',
        name: 'Application Gateway WAF',
        provider: 'azure',
        category: 'networking',
        iconKey: 'azure_appgw',
        resourceType: 'azurerm_application_gateway',
        x: 135,
        y: 185,
        containerId: 'c_az_int_front',
        specs: { count: 1, isPublic: true, region: 'brazilsouth' }
      },
      {
        id: 'n_az_int_appsvc',
        name: 'Azure App Service (Portal)',
        provider: 'azure',
        category: 'compute',
        iconKey: 'azure_app_service',
        resourceType: 'azurerm_linux_web_app',
        x: 135,
        y: 385,
        containerId: 'c_az_int_front',
        specs: { count: 2, region: 'brazilsouth' }
      },
      {
        id: 'n_az_int_eg',
        name: 'Azure Event Grid',
        provider: 'azure',
        category: 'integration',
        iconKey: 'azure_event_grid',
        resourceType: 'azurerm_eventgrid_topic',
        x: 435,
        y: 185,
        containerId: 'c_az_int_bus',
        specs: { count: 1, region: 'brazilsouth' }
      },
      {
        id: 'n_az_int_logic',
        name: 'Azure Logic Apps (ERP/SAP)',
        provider: 'azure',
        category: 'integration',
        iconKey: 'azure_logic_apps',
        resourceType: 'azurerm_logic_app_standard',
        x: 625,
        y: 185,
        containerId: 'c_az_int_bus',
        specs: { count: 2, region: 'brazilsouth' }
      },
      {
        id: 'n_az_int_sb',
        name: 'Azure Service Bus Queues',
        provider: 'azure',
        category: 'integration',
        iconKey: 'azure_service_bus',
        resourceType: 'azurerm_servicebus_namespace',
        x: 435,
        y: 385,
        containerId: 'c_az_int_bus',
        specs: { count: 1, region: 'brazilsouth' }
      },
      {
        id: 'n_az_int_fn',
        name: 'Azure Functions (Transforms)',
        provider: 'azure',
        category: 'compute',
        iconKey: 'azure_functions',
        resourceType: 'azurerm_linux_function_app',
        x: 625,
        y: 385,
        containerId: 'c_az_int_bus',
        specs: { count: 4, region: 'brazilsouth' }
      },
      {
        id: 'n_az_int_sql',
        name: 'Azure SQL Database',
        provider: 'azure',
        category: 'database',
        iconKey: 'azure_sql',
        resourceType: 'azurerm_mssql_database',
        x: 885,
        y: 185,
        containerId: 'c_az_int_data',
        specs: { count: 1, storageGb: 400, region: 'brazilsouth' }
      },
      {
        id: 'n_az_int_cosmos',
        name: 'Azure Cosmos DB (Event Store)',
        provider: 'azure',
        category: 'database',
        iconKey: 'azure_cosmos',
        resourceType: 'azurerm_cosmosdb_account',
        x: 885,
        y: 385,
        containerId: 'c_az_int_data',
        specs: { count: 1, storageGb: 250, region: 'brazilsouth' }
      }
    ],
    links: [
      { id: 'laz_int_1', from: 'n_az_int_appgw', to: 'n_az_int_appsvc', label: 'HTTPS Ingress', style: 'solid', protocol: 'HTTPS' },
      { id: 'laz_int_2', from: 'n_az_int_appsvc', to: 'n_az_int_eg', label: 'Domain Events', style: 'solid', protocol: 'HTTPS' },
      { id: 'laz_int_3', from: 'n_az_int_eg', to: 'n_az_int_logic', label: 'B2B Workflows', style: 'solid', protocol: 'HTTPS' },
      { id: 'laz_int_4', from: 'n_az_int_eg', to: 'n_az_int_sb', label: 'Guaranteed Delivery', style: 'solid', protocol: 'AMQP' },
      { id: 'laz_int_5', from: 'n_az_int_sb', to: 'n_az_int_fn', label: 'Queue Trigger', style: 'solid', protocol: 'AMQP' },
      { id: 'laz_int_6', from: 'n_az_int_logic', to: 'n_az_int_sql', label: 'ERP Sync', style: 'solid', protocol: 'SQL' },
      { id: 'laz_int_7', from: 'n_az_int_fn', to: 'n_az_int_cosmos', label: 'Audit Trail', style: 'solid', protocol: 'HTTPS' }
    ]
  }
];
