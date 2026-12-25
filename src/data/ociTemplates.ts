import { DiagramState } from '../types';

export const OCI_EXTRA_TEMPLATES: DiagramState[] = [
  // ==========================================
  // 1. OCI GLOBAL ACTIVE-ACTIVE & AUTONOMOUS DATA GUARD DR (SÃO PAULO <-> ASHBURN)
  // ==========================================
  {
    id: 'template_oci_global_autonomous_dr',
    title: 'OCI Global Active-Active & Autonomous Data Guard DR (São Paulo ↔ Ashburn)',
    description:
      'Topologia multi-região na Oracle Cloud (sa-saopaulo-1 ↔ us-ashburn-1) com OCI WAF global, Remote Peering via DRG, clusters OKE em ambas as regiões, Autonomous Database com Autonomous Data Guard cross-region e Object Storage replicado.',
    primaryProvider: 'oci',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    containers: [
      {
        id: 'c_oci_dr_edge',
        name: 'OCI Global Edge & Governance (WAF + IAM)',
        provider: 'oci',
        type: 'cloud_group',
        borderStyle: 'solid',
        x: 40,
        y: 35,
        width: 1120,
        height: 150,
        color: '#C74634'
      },
      {
        id: 'c_oci_dr_br',
        name: 'Primary Region — OCI Brazil East (sa-saopaulo-1)',
        provider: 'oci',
        type: 'region',
        cidrBlock: '10.140.0.0/16',
        borderStyle: 'solid',
        x: 40,
        y: 215,
        width: 540,
        height: 430,
        color: '#C74634'
      },
      {
        id: 'c_oci_dr_us',
        name: 'Active Standby Region — OCI US East (us-ashburn-1)',
        provider: 'oci',
        type: 'region',
        cidrBlock: '10.141.0.0/16',
        borderStyle: 'solid',
        x: 620,
        y: 215,
        width: 540,
        height: 430,
        color: '#EA580C'
      }
    ],
    nodes: [
      {
        id: 'n_oci_dr_waf',
        name: 'OCI Web Application Firewall',
        provider: 'oci',
        category: 'security',
        iconKey: 'oci_waf',
        resourceType: 'oci_waf_web_app_firewall',
        x: 280,
        y: 75,
        containerId: 'c_oci_dr_edge',
        specs: { count: 1, region: 'global' }
      },
      {
        id: 'n_oci_dr_iam',
        name: 'OCI IAM Identity Domains',
        provider: 'oci',
        category: 'security',
        iconKey: 'oci_iam',
        resourceType: 'oci_identity_domain',
        x: 720,
        y: 75,
        containerId: 'c_oci_dr_edge',
        specs: { count: 1, region: 'global' }
      },
      // Primary Region (São Paulo)
      {
        id: 'n_oci_dr_lb_br',
        name: 'OCI Load Balancer (BR)',
        provider: 'oci',
        category: 'networking',
        iconKey: 'oci_load_balancer',
        resourceType: 'oci_load_balancer_load_balancer',
        x: 90,
        y: 270,
        containerId: 'c_oci_dr_br',
        specs: { count: 1, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_dr_drg_br',
        name: 'DRG Primary (RPC)',
        provider: 'oci',
        category: 'networking',
        iconKey: 'oci_drg',
        resourceType: 'oci_core_drg',
        x: 340,
        y: 270,
        containerId: 'c_oci_dr_br',
        specs: { count: 1, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_dr_oke_br',
        name: 'OKE Cluster Primary',
        provider: 'oci',
        category: 'compute',
        iconKey: 'oci_oke',
        resourceType: 'oci_containerengine_cluster',
        x: 90,
        y: 410,
        containerId: 'c_oci_dr_br',
        specs: { count: 4, vcpu: 8, ramGb: 32, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_dr_adb_br',
        name: 'Autonomous DB (Primary)',
        provider: 'oci',
        category: 'database',
        iconKey: 'oci_autonomous_db',
        resourceType: 'oci_database_autonomous_database',
        x: 340,
        y: 410,
        containerId: 'c_oci_dr_br',
        specs: { count: 1, vcpu: 8, storageGb: 2048, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_dr_obj_br',
        name: 'Object Storage (BR)',
        provider: 'oci',
        category: 'storage',
        iconKey: 'oci_object_storage',
        resourceType: 'oci_objectstorage_bucket',
        x: 215,
        y: 535,
        containerId: 'c_oci_dr_br',
        specs: { storageGb: 5000, region: 'sa-saopaulo-1' }
      },
      // Standby Region (Ashburn)
      {
        id: 'n_oci_dr_drg_us',
        name: 'DRG Standby (RPC)',
        provider: 'oci',
        category: 'networking',
        iconKey: 'oci_drg',
        resourceType: 'oci_core_drg',
        x: 670,
        y: 270,
        containerId: 'c_oci_dr_us',
        specs: { count: 1, region: 'us-ashburn-1' }
      },
      {
        id: 'n_oci_dr_lb_us',
        name: 'OCI Load Balancer (US)',
        provider: 'oci',
        category: 'networking',
        iconKey: 'oci_load_balancer',
        resourceType: 'oci_load_balancer_load_balancer',
        x: 920,
        y: 270,
        containerId: 'c_oci_dr_us',
        specs: { count: 1, region: 'us-ashburn-1' }
      },
      {
        id: 'n_oci_dr_adb_us',
        name: 'Autonomous DB (Standby)',
        provider: 'oci',
        category: 'database',
        iconKey: 'oci_autonomous_db',
        resourceType: 'oci_database_autonomous_database',
        x: 670,
        y: 410,
        containerId: 'c_oci_dr_us',
        specs: { count: 1, vcpu: 8, storageGb: 2048, region: 'us-ashburn-1' }
      },
      {
        id: 'n_oci_dr_oke_us',
        name: 'OKE Cluster Standby',
        provider: 'oci',
        category: 'compute',
        iconKey: 'oci_oke',
        resourceType: 'oci_containerengine_cluster',
        x: 920,
        y: 410,
        containerId: 'c_oci_dr_us',
        specs: { count: 4, vcpu: 8, ramGb: 32, region: 'us-ashburn-1' }
      },
      {
        id: 'n_oci_dr_obj_us',
        name: 'Object Storage (US)',
        provider: 'oci',
        category: 'storage',
        iconKey: 'oci_object_storage',
        resourceType: 'oci_objectstorage_bucket',
        x: 795,
        y: 535,
        containerId: 'c_oci_dr_us',
        specs: { storageGb: 5000, region: 'us-ashburn-1' }
      }
    ],
    links: [
      { id: 'l_oci_dr_1', from: 'n_oci_dr_waf', to: 'n_oci_dr_lb_br', label: 'Primary HTTPS', style: 'solid', protocol: 'HTTPS' },
      { id: 'l_oci_dr_2', from: 'n_oci_dr_waf', to: 'n_oci_dr_lb_us', label: 'Failover HTTPS', style: 'dashed', protocol: 'HTTPS' },
      { id: 'l_oci_dr_3', from: 'n_oci_dr_lb_br', to: 'n_oci_dr_oke_br', label: 'Ingress Traffic', style: 'solid', protocol: 'HTTPS' },
      { id: 'l_oci_dr_4', from: 'n_oci_dr_oke_br', to: 'n_oci_dr_adb_br', label: 'mTLS Wallet', style: 'solid', protocol: 'SQL' },
      { id: 'l_oci_dr_5', from: 'n_oci_dr_oke_br', to: 'n_oci_dr_obj_br', label: 'Assets & Backups', style: 'solid', protocol: 'HTTPS' },
      { id: 'l_oci_dr_6', from: 'n_oci_dr_drg_br', to: 'n_oci_dr_drg_us', label: 'OCI Backbone RPC', style: 'solid', protocol: 'Peering' },
      { id: 'l_oci_dr_7', from: 'n_oci_dr_adb_br', to: 'n_oci_dr_adb_us', label: 'Autonomous Data Guard', style: 'dashed', protocol: 'SQL' },
      { id: 'l_oci_dr_8', from: 'n_oci_dr_obj_br', to: 'n_oci_dr_obj_us', label: 'Cross-Region Sync', style: 'dashed', protocol: 'HTTPS' },
      { id: 'l_oci_dr_9', from: 'n_oci_dr_lb_us', to: 'n_oci_dr_oke_us', label: 'Ingress Traffic', style: 'solid', protocol: 'HTTPS' },
      { id: 'l_oci_dr_10', from: 'n_oci_dr_oke_us', to: 'n_oci_dr_adb_us', label: 'Standby Read / Failover', style: 'solid', protocol: 'SQL' },
      { id: 'l_oci_dr_11', from: 'n_oci_dr_iam', to: 'n_oci_dr_oke_br', label: 'Workload Identity', style: 'dotted', protocol: 'Internal' },
      { id: 'l_oci_dr_12', from: 'n_oci_dr_iam', to: 'n_oci_dr_oke_us', label: 'Workload Identity', style: 'dotted', protocol: 'Internal' }
    ]
  },

  // ==========================================
  // 2. OCI ZERO-TRUST ENTERPRISE LANDING ZONE (CIS BENCHMARK)
  // ==========================================
  {
    id: 'template_oci_zero_trust_landing_zone',
    title: 'OCI Zero-Trust Enterprise Landing Zone (CIS + Hub-Spoke DRG + Vault)',
    description:
      'Landing Zone corporativa alinhada ao CIS OCI Benchmark com compartimentos isolados de Rede Hub (WAF, Load Balancer, DRG, NAT/Service Gateway), Spoke Workload privado (VCN, OKE, Compute, Autonomous DB) e Governança (IAM + HSM Vault).',
    primaryProvider: 'oci',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    containers: [
      {
        id: 'c_oci_lz_hub',
        name: 'Network Hub Compartment (Hub VCN — 10.0.0.0/16)',
        provider: 'oci',
        type: 'compartment',
        cidrBlock: '10.0.0.0/16',
        borderStyle: 'solid',
        x: 40,
        y: 45,
        width: 450,
        height: 585,
        color: '#C74634'
      },
      {
        id: 'c_oci_lz_spoke',
        name: 'Workload Compartment (Private Spoke VCN — 10.20.0.0/16)',
        provider: 'oci',
        type: 'compartment',
        cidrBlock: '10.20.0.0/16',
        borderStyle: 'solid',
        x: 530,
        y: 45,
        width: 560,
        height: 390,
        color: '#EA580C'
      },
      {
        id: 'c_oci_lz_sec',
        name: 'Security & Governance Compartment',
        provider: 'oci',
        type: 'compartment',
        borderStyle: 'dashed',
        x: 530,
        y: 465,
        width: 560,
        height: 165,
        color: '#7C3AED'
      }
    ],
    nodes: [
      {
        id: 'n_oci_lz_waf',
        name: 'OCI WAF Policy',
        provider: 'oci',
        category: 'security',
        iconKey: 'oci_waf',
        resourceType: 'oci_waf_web_app_firewall_policy',
        x: 85,
        y: 105,
        containerId: 'c_oci_lz_hub',
        specs: { count: 1, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_lz_lb',
        name: 'Public Load Balancer',
        provider: 'oci',
        category: 'networking',
        iconKey: 'oci_load_balancer',
        resourceType: 'oci_load_balancer_load_balancer',
        x: 295,
        y: 105,
        containerId: 'c_oci_lz_hub',
        specs: { count: 1, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_lz_drg',
        name: 'Dynamic Routing Gateway',
        provider: 'oci',
        category: 'networking',
        iconKey: 'oci_drg',
        resourceType: 'oci_core_drg',
        x: 190,
        y: 265,
        containerId: 'c_oci_lz_hub',
        specs: { count: 1, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_lz_nat',
        name: 'NAT Gateway (Egress)',
        provider: 'oci',
        category: 'networking',
        iconKey: 'oci_nat_gateway',
        resourceType: 'oci_core_nat_gateway',
        x: 85,
        y: 445,
        containerId: 'c_oci_lz_hub',
        specs: { count: 1, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_lz_sgw',
        name: 'Service Gateway (OSN)',
        provider: 'oci',
        category: 'networking',
        iconKey: 'oci_service_gateway',
        resourceType: 'oci_core_service_gateway',
        x: 295,
        y: 445,
        containerId: 'c_oci_lz_hub',
        specs: { count: 1, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_lz_vcn',
        name: 'Spoke VCN & NSGs',
        provider: 'oci',
        category: 'networking',
        iconKey: 'oci_vcn',
        resourceType: 'oci_core_vcn',
        x: 585,
        y: 105,
        containerId: 'c_oci_lz_spoke',
        specs: { count: 1, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_lz_oke',
        name: 'Private OKE Cluster',
        provider: 'oci',
        category: 'compute',
        iconKey: 'oci_oke',
        resourceType: 'oci_containerengine_cluster',
        x: 845,
        y: 105,
        containerId: 'c_oci_lz_spoke',
        specs: { count: 3, vcpu: 8, ramGb: 32, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_lz_compute',
        name: 'App Compute Fleet (Flex)',
        provider: 'oci',
        category: 'compute',
        iconKey: 'oci_compute',
        resourceType: 'oci_core_instance',
        x: 585,
        y: 270,
        containerId: 'c_oci_lz_spoke',
        specs: { count: 4, vcpu: 4, ramGb: 16, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_lz_adb',
        name: 'Private Autonomous DB',
        provider: 'oci',
        category: 'database',
        iconKey: 'oci_autonomous_db',
        resourceType: 'oci_database_autonomous_database',
        x: 845,
        y: 270,
        containerId: 'c_oci_lz_spoke',
        specs: { count: 1, vcpu: 4, storageGb: 1024, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_lz_iam',
        name: 'OCI IAM & Compartments',
        provider: 'oci',
        category: 'security',
        iconKey: 'oci_iam',
        resourceType: 'oci_identity_policy',
        x: 615,
        y: 515,
        containerId: 'c_oci_lz_sec',
        specs: { count: 1, region: 'global' }
      },
      {
        id: 'n_oci_lz_vault',
        name: 'OCI Vault (HSM CMEK)',
        provider: 'oci',
        category: 'security',
        iconKey: 'oci_vault',
        resourceType: 'oci_kms_vault',
        x: 865,
        y: 515,
        containerId: 'c_oci_lz_sec',
        specs: { count: 1, region: 'sa-saopaulo-1' }
      }
    ],
    links: [
      { id: 'l_oci_lz_1', from: 'n_oci_lz_waf', to: 'n_oci_lz_lb', label: 'Filtered HTTPS', style: 'solid', protocol: 'HTTPS' },
      { id: 'l_oci_lz_2', from: 'n_oci_lz_lb', to: 'n_oci_lz_drg', label: 'Hub Inspection', style: 'solid', protocol: 'Internal' },
      { id: 'l_oci_lz_3', from: 'n_oci_lz_drg', to: 'n_oci_lz_vcn', label: 'VCN Attachment', style: 'solid', protocol: 'Peering' },
      { id: 'l_oci_lz_4', from: 'n_oci_lz_vcn', to: 'n_oci_lz_oke', label: 'NSG Zero-Trust', style: 'solid', protocol: 'HTTPS' },
      { id: 'l_oci_lz_5', from: 'n_oci_lz_vcn', to: 'n_oci_lz_compute', label: 'Private Route', style: 'solid', protocol: 'Internal' },
      { id: 'l_oci_lz_6', from: 'n_oci_lz_oke', to: 'n_oci_lz_adb', label: 'Private mTLS', style: 'solid', protocol: 'SQL' },
      { id: 'l_oci_lz_7', from: 'n_oci_lz_compute', to: 'n_oci_lz_adb', label: 'App Queries', style: 'solid', protocol: 'SQL' },
      { id: 'l_oci_lz_8', from: 'n_oci_lz_drg', to: 'n_oci_lz_nat', label: 'Controlled Egress', style: 'dashed', protocol: 'HTTPS' },
      { id: 'l_oci_lz_9', from: 'n_oci_lz_drg', to: 'n_oci_lz_sgw', label: 'Private OSN Access', style: 'dashed', protocol: 'Internal' },
      { id: 'l_oci_lz_10', from: 'n_oci_lz_vault', to: 'n_oci_lz_adb', label: 'TDE Master Keys', style: 'dotted', protocol: 'Internal' },
      { id: 'l_oci_lz_11', from: 'n_oci_lz_iam', to: 'n_oci_lz_oke', label: 'Instance Principals', style: 'dotted', protocol: 'Internal' }
    ]
  },

  // ==========================================
  // 3. OCI MODERN DATA LAKEHOUSE & REAL-TIME ANALYTICS
  // ==========================================
  {
    id: 'template_oci_lakehouse_streaming_adw',
    title: 'OCI Modern Data Lakehouse (Streaming + Object Storage + ADW + HeatWave)',
    description:
      'Pipeline analítico moderno na Oracle Cloud com ingestão Kafka via OCI Streaming, transformação serverless em OCI Functions, Data Lake Bronze/Silver/Gold no Object Storage, Autonomous Data Warehouse e MySQL HeatWave.',
    primaryProvider: 'oci',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    containers: [
      {
        id: 'c_oci_lake_ingest',
        name: 'Ingestion & Real-Time Streaming',
        provider: 'oci',
        type: 'subnet',
        cidrBlock: '10.60.1.0/24',
        borderStyle: 'solid',
        x: 45,
        y: 55,
        width: 320,
        height: 460,
        color: '#C74634'
      },
      {
        id: 'c_oci_lake_store',
        name: 'Data Lake & Serverless ETL',
        provider: 'oci',
        type: 'subnet',
        cidrBlock: '10.60.2.0/24',
        borderStyle: 'dashed',
        x: 405,
        y: 55,
        width: 330,
        height: 460,
        color: '#EA580C'
      },
      {
        id: 'c_oci_lake_serve',
        name: 'Warehouse, HeatWave & Alerting',
        provider: 'oci',
        type: 'subnet',
        cidrBlock: '10.60.3.0/24',
        borderStyle: 'solid',
        x: 775,
        y: 55,
        width: 345,
        height: 460,
        color: '#0284C7'
      }
    ],
    nodes: [
      {
        id: 'n_oci_lake_apigw',
        name: 'OCI API Gateway',
        provider: 'oci',
        category: 'networking',
        iconKey: 'oci_api_gateway',
        resourceType: 'oci_apigateway_gateway',
        x: 120,
        y: 130,
        containerId: 'c_oci_lake_ingest',
        specs: { count: 1, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_lake_stream',
        name: 'OCI Streaming (Kafka)',
        provider: 'oci',
        category: 'integration',
        iconKey: 'oci_streaming',
        resourceType: 'oci_streaming_stream',
        x: 120,
        y: 325,
        containerId: 'c_oci_lake_ingest',
        specs: { count: 3, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_lake_fn',
        name: 'OCI Functions (ETL)',
        provider: 'oci',
        category: 'compute',
        iconKey: 'oci_functions',
        resourceType: 'oci_functions_function',
        x: 485,
        y: 130,
        containerId: 'c_oci_lake_store',
        specs: { count: 6, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_lake_obj',
        name: 'Object Storage Data Lake',
        provider: 'oci',
        category: 'storage',
        iconKey: 'oci_object_storage',
        resourceType: 'oci_objectstorage_bucket',
        x: 485,
        y: 325,
        containerId: 'c_oci_lake_store',
        specs: { storageGb: 25000, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_lake_adw',
        name: 'Autonomous Data Warehouse',
        provider: 'oci',
        category: 'database',
        iconKey: 'oci_autonomous_db',
        resourceType: 'oci_database_autonomous_database',
        x: 860,
        y: 110,
        containerId: 'c_oci_lake_serve',
        specs: { count: 1, vcpu: 16, storageGb: 4096, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_lake_heatwave',
        name: 'MySQL HeatWave Lakehouse',
        provider: 'oci',
        category: 'database',
        iconKey: 'oci_mysql_heatwave',
        resourceType: 'oci_mysql_mysql_db_system',
        x: 860,
        y: 255,
        containerId: 'c_oci_lake_serve',
        specs: { count: 2, vcpu: 8, ramGb: 64, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_lake_notif',
        name: 'OCI Notifications (KPI Alerts)',
        provider: 'oci',
        category: 'integration',
        iconKey: 'oci_notifications',
        resourceType: 'oci_ons_notification_topic',
        x: 860,
        y: 400,
        containerId: 'c_oci_lake_serve',
        specs: { count: 1, region: 'sa-saopaulo-1' }
      }
    ],
    links: [
      { id: 'l_oci_lake_1', from: 'n_oci_lake_apigw', to: 'n_oci_lake_stream', label: 'Publish Events', style: 'solid', protocol: 'Kafka' },
      { id: 'l_oci_lake_2', from: 'n_oci_lake_stream', to: 'n_oci_lake_fn', label: 'Service Connector Hub', style: 'solid', protocol: 'Kafka' },
      { id: 'l_oci_lake_3', from: 'n_oci_lake_fn', to: 'n_oci_lake_obj', label: 'Write Parquet', style: 'solid', protocol: 'HTTPS' },
      { id: 'l_oci_lake_4', from: 'n_oci_lake_obj', to: 'n_oci_lake_adw', label: 'External Tables / Load', style: 'solid', protocol: 'SQL' },
      { id: 'l_oci_lake_5', from: 'n_oci_lake_obj', to: 'n_oci_lake_heatwave', label: 'HeatWave Autopilot', style: 'solid', protocol: 'SQL' },
      { id: 'l_oci_lake_6', from: 'n_oci_lake_adw', to: 'n_oci_lake_notif', label: 'SLA & Anomaly Alerts', style: 'dashed', protocol: 'HTTPS' }
    ]
  },

  // ==========================================
  // 4. OCI ENTERPRISE GENERATIVE AI & AUTONOMOUS VECTOR SEARCH (RAG)
  // ==========================================
  {
    id: 'template_oci_generative_ai_rag',
    title: 'OCI Enterprise Generative AI & Vector Search RAG (OCI GenAI + Autonomous 23ai)',
    description:
      'Plataforma corporativa de IA Generativa na OCI combinando OCI WAF, API Gateway, orquestração RAG em OKE, clusters dedicados do OCI Generative AI (Cohere/Llama), Oracle Autonomous Database 23ai AI Vector Search e Object Storage.',
    primaryProvider: 'oci',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    containers: [
      {
        id: 'c_oci_ai_edge',
        name: 'API Security & Identity',
        provider: 'oci',
        type: 'subnet',
        cidrBlock: '10.70.1.0/24',
        borderStyle: 'solid',
        x: 45,
        y: 55,
        width: 310,
        height: 465,
        color: '#C74634'
      },
      {
        id: 'c_oci_ai_app',
        name: 'RAG Orchestration & Ingestion',
        provider: 'oci',
        type: 'cluster',
        borderStyle: 'dashed',
        x: 395,
        y: 55,
        width: 340,
        height: 465,
        color: '#7C3AED'
      },
      {
        id: 'c_oci_ai_stack',
        name: 'OCI Generative AI & Vector Knowledge Base',
        provider: 'oci',
        type: 'ai_stack',
        borderStyle: 'solid',
        x: 775,
        y: 55,
        width: 350,
        height: 465,
        color: '#059669'
      }
    ],
    nodes: [
      {
        id: 'n_oci_ai_waf',
        name: 'OCI WAF',
        provider: 'oci',
        category: 'security',
        iconKey: 'oci_waf',
        resourceType: 'oci_waf_web_app_firewall',
        x: 115,
        y: 115,
        containerId: 'c_oci_ai_edge',
        specs: { count: 1, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_ai_apigw',
        name: 'OCI API Gateway',
        provider: 'oci',
        category: 'networking',
        iconKey: 'oci_api_gateway',
        resourceType: 'oci_apigateway_gateway',
        x: 115,
        y: 260,
        containerId: 'c_oci_ai_edge',
        specs: { count: 1, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_ai_iam',
        name: 'OCI IAM Identity Domains',
        provider: 'oci',
        category: 'security',
        iconKey: 'oci_iam',
        resourceType: 'oci_identity_domain',
        x: 115,
        y: 400,
        containerId: 'c_oci_ai_edge',
        specs: { count: 1, region: 'global' }
      },
      {
        id: 'n_oci_ai_oke',
        name: 'OKE RAG Orchestrator',
        provider: 'oci',
        category: 'compute',
        iconKey: 'oci_oke',
        resourceType: 'oci_containerengine_cluster',
        x: 480,
        y: 165,
        containerId: 'c_oci_ai_app',
        specs: { count: 3, vcpu: 8, ramGb: 32, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_ai_fn',
        name: 'Chunking & Embedding Fn',
        provider: 'oci',
        category: 'compute',
        iconKey: 'oci_functions',
        resourceType: 'oci_functions_function',
        x: 480,
        y: 345,
        containerId: 'c_oci_ai_app',
        specs: { count: 4, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_ai_genai',
        name: 'OCI Generative AI Cluster',
        provider: 'oci',
        category: 'ai',
        iconKey: 'oci_generative_ai',
        resourceType: 'oci_generative_ai_dedicated_ai_cluster',
        x: 865,
        y: 115,
        containerId: 'c_oci_ai_stack',
        specs: { count: 1, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_ai_adb',
        name: 'Autonomous DB 23ai Vector',
        provider: 'oci',
        category: 'database',
        iconKey: 'oci_autonomous_db',
        resourceType: 'oci_database_autonomous_database',
        x: 865,
        y: 260,
        containerId: 'c_oci_ai_stack',
        specs: { count: 1, vcpu: 8, storageGb: 2048, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_ai_obj',
        name: 'Object Storage Corpus',
        provider: 'oci',
        category: 'storage',
        iconKey: 'oci_object_storage',
        resourceType: 'oci_objectstorage_bucket',
        x: 865,
        y: 400,
        containerId: 'c_oci_ai_stack',
        specs: { storageGb: 10000, region: 'sa-saopaulo-1' }
      }
    ],
    links: [
      { id: 'l_oci_ai_1', from: 'n_oci_ai_waf', to: 'n_oci_ai_apigw', label: 'HTTPS', style: 'solid', protocol: 'HTTPS' },
      { id: 'l_oci_ai_2', from: 'n_oci_ai_apigw', to: 'n_oci_ai_iam', label: 'JWT Verify', style: 'dotted', protocol: 'HTTPS' },
      { id: 'l_oci_ai_3', from: 'n_oci_ai_apigw', to: 'n_oci_ai_oke', label: 'Prompt API', style: 'solid', protocol: 'HTTPS' },
      { id: 'l_oci_ai_4', from: 'n_oci_ai_oke', to: 'n_oci_ai_adb', label: 'AI Vector Search', style: 'solid', protocol: 'SQL' },
      { id: 'l_oci_ai_5', from: 'n_oci_ai_oke', to: 'n_oci_ai_genai', label: 'Grounded Inference', style: 'solid', protocol: 'HTTPS' },
      { id: 'l_oci_ai_6', from: 'n_oci_ai_obj', to: 'n_oci_ai_fn', label: 'Object Event Trigger', style: 'dashed', protocol: 'HTTPS' },
      { id: 'l_oci_ai_7', from: 'n_oci_ai_fn', to: 'n_oci_ai_genai', label: 'Embed Documents', style: 'solid', protocol: 'HTTPS' },
      { id: 'l_oci_ai_8', from: 'n_oci_ai_fn', to: 'n_oci_ai_adb', label: 'Upsert Embeddings', style: 'solid', protocol: 'SQL' }
    ]
  },

  // ==========================================
  // 5. OCI ENTERPRISE ERP & EXADATA HYBRID CLOUD
  // ==========================================
  {
    id: 'template_oci_hybrid_exadata_erp',
    title: 'OCI Enterprise ERP & Exadata Hybrid Cloud (FastConnect + Exadata + NFS)',
    description:
      'Arquitetura híbrida de missão crítica para Oracle EBS, SAP ou ERP corporativo em São Paulo (sa-saopaulo-1) conectada via FastConnect dedicado 10 Gbps, com Exadata Database Service RAC, OCI File Storage NFS, Block Volume e Vault TDE.',
    primaryProvider: 'oci',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    containers: [
      {
        id: 'c_oci_exa_onprem',
        name: 'Corporate Datacenter (On-Premises)',
        provider: 'onprem',
        type: 'on_premise',
        borderStyle: 'dashed',
        x: 40,
        y: 120,
        width: 260,
        height: 360,
        color: '#64748B'
      },
      {
        id: 'c_oci_exa_vcn',
        name: 'OCI Production VCN — Brazil East (sa-saopaulo-1)',
        provider: 'oci',
        type: 'vpc',
        cidrBlock: '10.80.0.0/16',
        borderStyle: 'solid',
        x: 345,
        y: 45,
        width: 790,
        height: 515,
        color: '#C74634'
      }
    ],
    nodes: [
      {
        id: 'n_oci_exa_fc',
        name: 'OCI FastConnect (10 Gbps)',
        provider: 'oci',
        category: 'networking',
        iconKey: 'oci_fastconnect',
        resourceType: 'oci_core_virtual_circuit',
        x: 85,
        y: 245,
        containerId: 'c_oci_exa_onprem',
        specs: { count: 2, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_exa_drg',
        name: 'Dynamic Routing Gateway',
        provider: 'oci',
        category: 'networking',
        iconKey: 'oci_drg',
        resourceType: 'oci_core_drg',
        x: 395,
        y: 245,
        containerId: 'c_oci_exa_vcn',
        specs: { count: 1, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_exa_lb',
        name: 'Internal Load Balancer',
        provider: 'oci',
        category: 'networking',
        iconKey: 'oci_load_balancer',
        resourceType: 'oci_load_balancer_load_balancer',
        x: 615,
        y: 115,
        containerId: 'c_oci_exa_vcn',
        specs: { count: 1, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_exa_app',
        name: 'ERP Application Nodes',
        provider: 'oci',
        category: 'compute',
        iconKey: 'oci_compute',
        resourceType: 'oci_core_instance',
        x: 615,
        y: 265,
        containerId: 'c_oci_exa_vcn',
        specs: { count: 4, vcpu: 16, ramGb: 128, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_exa_fss',
        name: 'OCI File Storage (NFSv3)',
        provider: 'oci',
        category: 'storage',
        iconKey: 'oci_file_storage',
        resourceType: 'oci_file_storage_file_system',
        x: 615,
        y: 425,
        containerId: 'c_oci_exa_vcn',
        specs: { storageGb: 4000, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_exa_db',
        name: 'Exadata Database Service',
        provider: 'oci',
        category: 'database',
        iconKey: 'oci_exadata',
        resourceType: 'oci_database_cloud_exadata_infrastructure',
        x: 895,
        y: 135,
        containerId: 'c_oci_exa_vcn',
        specs: { count: 2, vcpu: 32, storageGb: 16384, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_exa_bv',
        name: 'Block Volume (Ultra HP)',
        provider: 'oci',
        category: 'storage',
        iconKey: 'oci_block_volume',
        resourceType: 'oci_core_volume',
        x: 895,
        y: 285,
        containerId: 'c_oci_exa_vcn',
        specs: { storageGb: 2000, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_exa_vault',
        name: 'OCI Vault (TDE Keys)',
        provider: 'oci',
        category: 'security',
        iconKey: 'oci_vault',
        resourceType: 'oci_kms_vault',
        x: 895,
        y: 425,
        containerId: 'c_oci_exa_vcn',
        specs: { count: 1, region: 'sa-saopaulo-1' }
      }
    ],
    links: [
      { id: 'l_oci_exa_1', from: 'n_oci_exa_fc', to: 'n_oci_exa_drg', label: 'Private BGP 10G', style: 'solid', protocol: 'Peering' },
      { id: 'l_oci_exa_2', from: 'n_oci_exa_drg', to: 'n_oci_exa_lb', label: 'Corporate Users', style: 'solid', protocol: 'HTTPS' },
      { id: 'l_oci_exa_3', from: 'n_oci_exa_lb', to: 'n_oci_exa_app', label: 'ERP App Tier', style: 'solid', protocol: 'HTTPS' },
      { id: 'l_oci_exa_4', from: 'n_oci_exa_app', to: 'n_oci_exa_db', label: 'SQL*Net RAC', style: 'solid', protocol: 'SQL' },
      { id: 'l_oci_exa_5', from: 'n_oci_exa_app', to: 'n_oci_exa_fss', label: 'Shared NFS Binaries', style: 'solid', protocol: 'TCP' },
      { id: 'l_oci_exa_6', from: 'n_oci_exa_app', to: 'n_oci_exa_bv', label: 'High-IOPS Storage', style: 'solid', protocol: 'Internal' },
      { id: 'l_oci_exa_7', from: 'n_oci_exa_vault', to: 'n_oci_exa_db', label: 'HSM TDE Encryption', style: 'dotted', protocol: 'Internal' }
    ]
  },

  // ==========================================
  // 6. OCI SERVERLESS EVENT-DRIVEN MICROSERVICES
  // ==========================================
  {
    id: 'template_oci_serverless_event_driven',
    title: 'OCI Serverless Event-Driven Microservices (API Gateway + Functions + NoSQL)',
    description:
      'Arquitetura 100% serverless orientada a eventos na OCI com OCI WAF, API Gateway, OCI Functions, OCI Streaming, OCI NoSQL Database de baixa latência, Object Storage e OCI Notifications para escala elástica pay-per-use.',
    primaryProvider: 'oci',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    containers: [
      {
        id: 'c_oci_srv_edge',
        name: 'Public API Edge',
        provider: 'oci',
        type: 'subnet',
        cidrBlock: '10.90.1.0/24',
        isPublicSubnet: true,
        borderStyle: 'solid',
        x: 45,
        y: 55,
        width: 300,
        height: 465,
        color: '#C74634'
      },
      {
        id: 'c_oci_srv_app',
        name: 'Serverless Compute & Event Backbone',
        provider: 'oci',
        type: 'app',
        borderStyle: 'dashed',
        x: 385,
        y: 55,
        width: 355,
        height: 465,
        color: '#EA580C'
      },
      {
        id: 'c_oci_srv_data',
        name: 'Serverless Persistence & Alerts',
        provider: 'oci',
        type: 'subnet',
        cidrBlock: '10.90.2.0/24',
        borderStyle: 'solid',
        x: 780,
        y: 55,
        width: 330,
        height: 465,
        color: '#0284C7'
      }
    ],
    nodes: [
      {
        id: 'n_oci_srv_waf',
        name: 'OCI WAF',
        provider: 'oci',
        category: 'security',
        iconKey: 'oci_waf',
        resourceType: 'oci_waf_web_app_firewall',
        x: 110,
        y: 115,
        containerId: 'c_oci_srv_edge',
        specs: { count: 1, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_srv_apigw',
        name: 'OCI API Gateway',
        provider: 'oci',
        category: 'networking',
        iconKey: 'oci_api_gateway',
        resourceType: 'oci_apigateway_gateway',
        x: 110,
        y: 260,
        containerId: 'c_oci_srv_edge',
        specs: { count: 1, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_srv_iam',
        name: 'OCI IAM Resource Principals',
        provider: 'oci',
        category: 'security',
        iconKey: 'oci_iam',
        resourceType: 'oci_identity_policy',
        x: 110,
        y: 400,
        containerId: 'c_oci_srv_edge',
        specs: { count: 1, region: 'global' }
      },
      {
        id: 'n_oci_srv_fn_cmd',
        name: 'Orders API Function',
        provider: 'oci',
        category: 'compute',
        iconKey: 'oci_functions',
        resourceType: 'oci_functions_function',
        x: 475,
        y: 115,
        containerId: 'c_oci_srv_app',
        specs: { count: 4, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_srv_stream',
        name: 'OCI Streaming Events',
        provider: 'oci',
        category: 'integration',
        iconKey: 'oci_streaming',
        resourceType: 'oci_streaming_stream',
        x: 475,
        y: 260,
        containerId: 'c_oci_srv_app',
        specs: { count: 2, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_srv_fn_wrk',
        name: 'Async Worker Function',
        provider: 'oci',
        category: 'compute',
        iconKey: 'oci_functions',
        resourceType: 'oci_functions_function',
        x: 475,
        y: 400,
        containerId: 'c_oci_srv_app',
        specs: { count: 4, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_srv_nosql',
        name: 'OCI NoSQL Database',
        provider: 'oci',
        category: 'database',
        iconKey: 'oci_nosql',
        resourceType: 'oci_nosql_table',
        x: 860,
        y: 115,
        containerId: 'c_oci_srv_data',
        specs: { storageGb: 500, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_srv_obj',
        name: 'Object Storage Archive',
        provider: 'oci',
        category: 'storage',
        iconKey: 'oci_object_storage',
        resourceType: 'oci_objectstorage_bucket',
        x: 860,
        y: 260,
        containerId: 'c_oci_srv_data',
        specs: { storageGb: 2000, region: 'sa-saopaulo-1' }
      },
      {
        id: 'n_oci_srv_notif',
        name: 'OCI Notifications',
        provider: 'oci',
        category: 'integration',
        iconKey: 'oci_notifications',
        resourceType: 'oci_ons_notification_topic',
        x: 860,
        y: 400,
        containerId: 'c_oci_srv_data',
        specs: { count: 1, region: 'sa-saopaulo-1' }
      }
    ],
    links: [
      { id: 'l_oci_srv_1', from: 'n_oci_srv_waf', to: 'n_oci_srv_apigw', label: 'HTTPS', style: 'solid', protocol: 'HTTPS' },
      { id: 'l_oci_srv_2', from: 'n_oci_srv_apigw', to: 'n_oci_srv_iam', label: 'Authorize', style: 'dotted', protocol: 'Internal' },
      { id: 'l_oci_srv_3', from: 'n_oci_srv_apigw', to: 'n_oci_srv_fn_cmd', label: 'Invoke', style: 'solid', protocol: 'HTTPS' },
      { id: 'l_oci_srv_4', from: 'n_oci_srv_fn_cmd', to: 'n_oci_srv_nosql', label: 'Write State (<5ms)', style: 'solid', protocol: 'HTTPS' },
      { id: 'l_oci_srv_5', from: 'n_oci_srv_fn_cmd', to: 'n_oci_srv_stream', label: 'Emit Domain Event', style: 'solid', protocol: 'Kafka' },
      { id: 'l_oci_srv_6', from: 'n_oci_srv_stream', to: 'n_oci_srv_fn_wrk', label: 'Consume Stream', style: 'solid', protocol: 'Kafka' },
      { id: 'l_oci_srv_7', from: 'n_oci_srv_fn_wrk', to: 'n_oci_srv_obj', label: 'Archive Payload', style: 'solid', protocol: 'HTTPS' },
      { id: 'l_oci_srv_8', from: 'n_oci_srv_fn_wrk', to: 'n_oci_srv_notif', label: 'Dispatch Alert', style: 'dashed', protocol: 'HTTPS' }
    ]
  }
];
