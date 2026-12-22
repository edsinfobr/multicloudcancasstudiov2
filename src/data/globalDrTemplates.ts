import { DiagramState } from '../types';

export const GLOBAL_DR_TEMPLATES: DiagramState[] = [
  // ==========================================
  // 1. GLOBAL ACTIVE-ACTIVE MULTI-CLOUD (BRASIL + EUA + EUROPA + ÁSIA)
  // ==========================================
  {
    id: 'template_global_active_active_multicloud',
    title: 'Global Active-Active Multi-Cloud (Brasil + EUA + Europa + Ásia)',
    description:
      'Arquitetura global de baixa latência distribuída em 4 continentes (MGC São Paulo, AWS N. Virginia, Azure Amsterdã e GCP Tóquio) com roteamento DNS Anycast e replicação multi-região ativa-ativa.',
    primaryProvider: 'aws',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    containers: [
      {
        id: 'c_glob_edge',
        name: 'Global Edge / Anycast DNS & CDN',
        provider: 'generic',
        type: 'cloud_group',
        borderStyle: 'solid',
        x: 40,
        y: 35,
        width: 1120,
        height: 155,
        color: '#6366F1'
      },
      {
        id: 'c_glob_mgc_br',
        name: 'MGC Region Sudeste (br-se1)',
        provider: 'magalu',
        type: 'region',
        borderStyle: 'solid',
        x: 40,
        y: 225,
        width: 260,
        height: 365,
        color: '#0086FF'
      },
      {
        id: 'c_glob_aws_us',
        name: 'AWS US East (us-east-1)',
        provider: 'aws',
        type: 'region',
        borderStyle: 'solid',
        x: 325,
        y: 225,
        width: 260,
        height: 365,
        color: '#FF9900'
      },
      {
        id: 'c_glob_az_eu',
        name: 'Azure West Europe (westeurope)',
        provider: 'azure',
        type: 'region',
        borderStyle: 'solid',
        x: 610,
        y: 225,
        width: 260,
        height: 365,
        color: '#0078D4'
      },
      {
        id: 'c_glob_gcp_ap',
        name: 'GCP Asia Northeast (asia-northeast1)',
        provider: 'gcp',
        type: 'region',
        borderStyle: 'solid',
        x: 895,
        y: 225,
        width: 265,
        height: 365,
        color: '#34A853'
      }
    ],
    nodes: [
      {
        id: 'n_glob_dns',
        name: 'Global Anycast DNS & Geo-Routing',
        provider: 'generic',
        category: 'networking',
        iconKey: 'aws_route53',
        resourceType: 'aws_route53_zone',
        x: 360,
        y: 72,
        containerId: 'c_glob_edge',
        specs: { count: 1, region: 'global-edge' }
      },
      {
        id: 'n_glob_cdn',
        name: 'Global Edge WAF & CDN',
        provider: 'generic',
        category: 'networking',
        iconKey: 'aws_cloudfront',
        resourceType: 'aws_cloudfront_distribution',
        x: 680,
        y: 72,
        containerId: 'c_glob_edge',
        specs: { count: 1, region: 'global-edge' }
      },
      // MGC Brasil (br-se1)
      {
        id: 'n_glob_mgc_mks',
        name: 'MGC MKS Cluster LATAM',
        provider: 'magalu',
        category: 'container',
        iconKey: 'magalu_kubernetes',
        resourceType: 'mgc_kubernetes_cluster',
        x: 115,
        y: 280,
        containerId: 'c_glob_mgc_br',
        specs: { count: 3, region: 'br-se1', instanceType: 'cloud-bs1.medium' }
      },
      {
        id: 'n_glob_mgc_db',
        name: 'MGC DBaaS Active Node (BR)',
        provider: 'magalu',
        category: 'database',
        iconKey: 'magalu_databases',
        resourceType: 'mgc_dbaas_instances',
        x: 115,
        y: 440,
        containerId: 'c_glob_mgc_br',
        specs: { count: 2, region: 'br-se1', storageGb: 500 }
      },
      // AWS US East (us-east-1)
      {
        id: 'n_glob_aws_eks',
        name: 'AWS EKS Cluster North America',
        provider: 'aws',
        category: 'container',
        iconKey: 'aws_eks',
        resourceType: 'aws_eks_cluster',
        x: 400,
        y: 280,
        containerId: 'c_glob_aws_us',
        specs: { count: 4, region: 'us-east-1', instanceType: 'm6i.xlarge' }
      },
      {
        id: 'n_glob_aws_aurora',
        name: 'Aurora Global Primary (US)',
        provider: 'aws',
        category: 'database',
        iconKey: 'aws_aurora',
        resourceType: 'aws_rds_cluster',
        x: 400,
        y: 440,
        containerId: 'c_glob_aws_us',
        specs: { count: 2, region: 'us-east-1', storageGb: 1000 }
      },
      // Azure West Europe (westeurope)
      {
        id: 'n_glob_az_aks',
        name: 'Azure AKS Cluster Europe',
        provider: 'azure',
        category: 'container',
        iconKey: 'azure_aks',
        resourceType: 'azurerm_kubernetes_cluster',
        x: 685,
        y: 280,
        containerId: 'c_glob_az_eu',
        specs: { count: 3, region: 'westeurope', instanceType: 'Standard_D4s_v5' }
      },
      {
        id: 'n_glob_az_cosmos',
        name: 'Cosmos DB Multi-Master (EU)',
        provider: 'azure',
        category: 'database',
        iconKey: 'azure_cosmos',
        resourceType: 'azurerm_cosmosdb_account',
        x: 685,
        y: 440,
        containerId: 'c_glob_az_eu',
        specs: { count: 2, region: 'westeurope', storageGb: 800 }
      },
      // GCP Asia Northeast (asia-northeast1)
      {
        id: 'n_glob_gcp_lb',
        name: 'GCP Global LB & Compute APAC',
        provider: 'gcp',
        category: 'networking',
        iconKey: 'gcp_cloud_load_balancing',
        resourceType: 'google_compute_global_forwarding_rule',
        x: 970,
        y: 280,
        containerId: 'c_glob_gcp_ap',
        specs: { count: 3, region: 'asia-northeast1' }
      },
      {
        id: 'n_glob_gcp_fs',
        name: 'Cloud Firestore Multi-Region (APAC)',
        provider: 'gcp',
        category: 'database',
        iconKey: 'gcp_firestore',
        resourceType: 'google_firestore_database',
        x: 970,
        y: 440,
        containerId: 'c_glob_gcp_ap',
        specs: { count: 1, region: 'asia-northeast1', storageGb: 600 }
      }
    ],
    links: [
      { id: 'l_glob_1', from: 'n_glob_dns', to: 'n_glob_cdn', label: 'Anycast Routing', protocol: 'HTTPS', style: 'solid' },
      { id: 'l_glob_2', from: 'n_glob_cdn', to: 'n_glob_mgc_mks', label: 'Geo-Route LATAM', protocol: 'HTTPS', style: 'solid' },
      { id: 'l_glob_3', from: 'n_glob_cdn', to: 'n_glob_aws_eks', label: 'Geo-Route NA', protocol: 'HTTPS', style: 'solid' },
      { id: 'l_glob_4', from: 'n_glob_cdn', to: 'n_glob_az_aks', label: 'Geo-Route EMEA', protocol: 'HTTPS', style: 'solid' },
      { id: 'l_glob_5', from: 'n_glob_cdn', to: 'n_glob_gcp_lb', label: 'Geo-Route APAC', protocol: 'HTTPS', style: 'solid' },
      { id: 'l_glob_6', from: 'n_glob_mgc_mks', to: 'n_glob_mgc_db', label: 'Local Read/Write', protocol: 'SQL', style: 'solid' },
      { id: 'l_glob_7', from: 'n_glob_aws_eks', to: 'n_glob_aws_aurora', label: 'Local Read/Write', protocol: 'SQL', style: 'solid' },
      { id: 'l_glob_8', from: 'n_glob_az_aks', to: 'n_glob_az_cosmos', label: 'Local Read/Write', protocol: 'HTTPS', style: 'solid' },
      { id: 'l_glob_9', from: 'n_glob_gcp_lb', to: 'n_glob_gcp_fs', label: 'Local Read/Write', protocol: 'gRPC', style: 'solid' },
      { id: 'l_glob_10', from: 'n_glob_mgc_db', to: 'n_glob_aws_aurora', label: 'Active-Active CDC Sync', protocol: 'TCP', style: 'dashed' },
      { id: 'l_glob_11', from: 'n_glob_aws_aurora', to: 'n_glob_az_cosmos', label: 'Transatlantic Event Mesh', protocol: 'HTTPS', style: 'dashed' },
      { id: 'l_glob_12', from: 'n_glob_az_cosmos', to: 'n_glob_gcp_fs', label: 'Eurasia Async Replication', protocol: 'gRPC', style: 'dashed' }
    ]
  },

  // ==========================================
  // 2. DISASTER RECOVERY MULTI-REGIÃO ATIVO-PASSIVO (SÃO PAULO ↔ VIRGINIA ↔ FRANKFURT)
  // ==========================================
  {
    id: 'template_dr_transatlantic_active_passive',
    title: 'Disaster Recovery Multi-Região Ativo-Passivo (São Paulo ↔ Virginia ↔ Frankfurt)',
    description:
      'Topologia resiliente de Disaster Recovery (Warm Standby + Cofre Imutável) com operação primária em São Paulo (sa-east-1), failover automatizado via Route 53 para N. Virginia (us-east-1) e backup imutável cross-region em Frankfurt (eu-central-1).',
    primaryProvider: 'aws',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    containers: [
      {
        id: 'c_dr_global_dns',
        name: 'Global Edge — Route 53 Failover Health Checks',
        provider: 'generic',
        type: 'cloud_group',
        borderStyle: 'solid',
        x: 40,
        y: 35,
        width: 1100,
        height: 145,
        color: '#6366F1'
      },
      {
        id: 'c_dr_primary_sp',
        name: 'AWS Região Primária — São Paulo (sa-east-1)',
        provider: 'aws',
        type: 'region',
        borderStyle: 'solid',
        x: 40,
        y: 215,
        width: 420,
        height: 410,
        color: '#10B981'
      },
      {
        id: 'c_dr_standby_us',
        name: 'AWS DR Warm Standby — N. Virginia (us-east-1)',
        provider: 'aws',
        type: 'region',
        borderStyle: 'dashed',
        x: 490,
        y: 215,
        width: 390,
        height: 410,
        color: '#F59E0B'
      },
      {
        id: 'c_dr_vault_eu',
        name: 'AWS DR Cold Backup Vault — Frankfurt (eu-central-1)',
        provider: 'aws',
        type: 'region',
        borderStyle: 'dashed',
        x: 910,
        y: 215,
        width: 230,
        height: 410,
        color: '#8B5CF6'
      }
    ],
    nodes: [
      {
        id: 'n_dr_r53',
        name: 'Route 53 Active-Passive Failover',
        provider: 'generic',
        category: 'networking',
        iconKey: 'aws_route53',
        resourceType: 'aws_route53_zone',
        x: 520,
        y: 68,
        containerId: 'c_dr_global_dns',
        specs: { count: 1, region: 'global-edge' }
      },
      // Primary: São Paulo (sa-east-1)
      {
        id: 'n_dr_sp_alb',
        name: 'ALB Produção (SP)',
        provider: 'aws',
        category: 'networking',
        iconKey: 'aws_alb',
        resourceType: 'aws_lb',
        x: 90,
        y: 280,
        containerId: 'c_dr_primary_sp',
        specs: { count: 2, region: 'sa-east-1', isPublic: true }
      },
      {
        id: 'n_dr_sp_eks',
        name: 'EKS Core Banking (SP)',
        provider: 'aws',
        category: 'container',
        iconKey: 'aws_eks',
        resourceType: 'aws_eks_cluster',
        x: 280,
        y: 280,
        containerId: 'c_dr_primary_sp',
        specs: { count: 6, region: 'sa-east-1', instanceType: 'c6i.2xlarge' }
      },
      {
        id: 'n_dr_sp_aurora',
        name: 'Aurora Global Primary (SP)',
        provider: 'aws',
        category: 'database',
        iconKey: 'aws_aurora',
        resourceType: 'aws_rds_cluster',
        x: 280,
        y: 465,
        containerId: 'c_dr_primary_sp',
        specs: { count: 2, region: 'sa-east-1', storageGb: 2000 }
      },
      {
        id: 'n_dr_sp_s3',
        name: 'S3 Data Lake Primário (SP)',
        provider: 'aws',
        category: 'storage',
        iconKey: 'aws_s3',
        resourceType: 'aws_s3_bucket',
        x: 90,
        y: 465,
        containerId: 'c_dr_primary_sp',
        specs: { count: 1, region: 'sa-east-1', storageGb: 5000 }
      },
      // Warm Standby: N. Virginia (us-east-1)
      {
        id: 'n_dr_us_eks',
        name: 'EKS Warm Standby DR (VA)',
        provider: 'aws',
        category: 'container',
        iconKey: 'aws_eks',
        resourceType: 'aws_eks_cluster',
        x: 545,
        y: 280,
        containerId: 'c_dr_standby_us',
        specs: { count: 2, region: 'us-east-1', instanceType: 'c6i.xlarge' }
      },
      {
        id: 'n_dr_us_aurora',
        name: 'Aurora Secondary DR Replica (VA)',
        provider: 'aws',
        category: 'database',
        iconKey: 'aws_aurora',
        resourceType: 'aws_rds_cluster',
        x: 720,
        y: 465,
        containerId: 'c_dr_standby_us',
        specs: { count: 2, region: 'us-east-1', storageGb: 2000 }
      },
      {
        id: 'n_dr_us_s3',
        name: 'S3 CRR Standby Replica (VA)',
        provider: 'aws',
        category: 'storage',
        iconKey: 'aws_s3',
        resourceType: 'aws_s3_bucket',
        x: 545,
        y: 465,
        containerId: 'c_dr_standby_us',
        specs: { count: 1, region: 'us-east-1', storageGb: 5000 }
      },
      // Cold Compliance Vault: Frankfurt (eu-central-1)
      {
        id: 'n_dr_eu_vault',
        name: 'S3 Object Lock DR Vault (EU)',
        provider: 'aws',
        category: 'storage',
        iconKey: 'aws_s3',
        resourceType: 'aws_s3_bucket',
        x: 965,
        y: 465,
        containerId: 'c_dr_vault_eu',
        specs: { count: 1, region: 'eu-central-1', storageGb: 10000 }
      }
    ],
    links: [
      { id: 'l_dr_1', from: 'n_dr_r53', to: 'n_dr_sp_alb', label: 'Primary Route (100%)', protocol: 'HTTPS', style: 'solid' },
      { id: 'l_dr_2', from: 'n_dr_r53', to: 'n_dr_us_eks', label: 'Failover Standby Route', protocol: 'HTTPS', style: 'dashed' },
      { id: 'l_dr_3', from: 'n_dr_sp_alb', to: 'n_dr_sp_eks', label: 'TLS Ingress', protocol: 'HTTPS', style: 'solid' },
      { id: 'l_dr_4', from: 'n_dr_sp_eks', to: 'n_dr_sp_aurora', label: 'Read/Write', protocol: 'SQL', style: 'solid' },
      { id: 'l_dr_5', from: 'n_dr_sp_eks', to: 'n_dr_sp_s3', label: 'Audit Logs', protocol: 'HTTPS', style: 'solid' },
      { id: 'l_dr_6', from: 'n_dr_sp_aurora', to: 'n_dr_us_aurora', label: 'DR Async Replication (RPO < 1s)', protocol: 'TCP', style: 'dashed' },
      { id: 'l_dr_7', from: 'n_dr_sp_s3', to: 'n_dr_us_s3', label: 'S3 Cross-Region Replication', protocol: 'HTTPS', style: 'dashed' },
      { id: 'l_dr_8', from: 'n_dr_us_s3', to: 'n_dr_eu_vault', label: 'DR Immutable Archive (EU)', protocol: 'HTTPS', style: 'dashed' },
      { id: 'l_dr_9', from: 'n_dr_us_eks', to: 'n_dr_us_aurora', label: 'Standby Ready', protocol: 'SQL', style: 'dashed' }
    ]
  }
];
