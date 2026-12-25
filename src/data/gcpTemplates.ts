import { DiagramState } from '../types';

export const GCP_EXTRA_TEMPLATES: DiagramState[] = [
  // ==========================================
  // 1. GCP SERVERLESS E-COMMERCE (CLOUD RUN + CLOUD ARMOR + ALLOYDB + MEMORYSTORE)
  // ==========================================
  {
    id: 'template_gcp_serverless_cloudrun_ecommerce',
    title: 'GCP Serverless E-Commerce Alta Disponibilidade (Cloud Run + AlloyDB + Memorystore)',
    description:
      'Arquitetura serverless de alta disponibilidade em São Paulo (southamerica-east1) com Cloud DNS, Cloud CDN, Cloud Armor WAF, Global HTTPS Load Balancer, Cloud Run, Cloud Functions, Pub/Sub, Memorystore Redis, AlloyDB PostgreSQL HA e Secret Manager.',
    primaryProvider: 'gcp',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    containers: [
      {
        id: 'c_gcp_ec_region',
        name: 'GCP Region (southamerica-east1 — São Paulo)',
        provider: 'gcp',
        type: 'region',
        borderStyle: 'solid',
        x: 40,
        y: 40,
        width: 1180,
        height: 620,
        color: '#4285F4'
      },
      {
        id: 'c_gcp_ec_vpc',
        name: 'GCP Production VPC',
        provider: 'gcp',
        type: 'vpc',
        cidrBlock: '10.30.0.0/16',
        borderStyle: 'dashed',
        x: 260,
        y: 100,
        width: 930,
        height: 530,
        color: '#4285F4'
      },
      {
        id: 'c_gcp_ec_edge',
        name: 'Edge & Ingress Subnet',
        provider: 'gcp',
        type: 'subnet',
        cidrBlock: '10.30.1.0/24',
        isPublicSubnet: true,
        borderStyle: 'dashed',
        x: 290,
        y: 165,
        width: 240,
        height: 435,
        color: '#34A853'
      },
      {
        id: 'c_gcp_ec_app',
        name: 'Private Serverless & Messaging Subnet',
        provider: 'gcp',
        type: 'subnet',
        cidrBlock: '10.30.2.0/24',
        isPublicSubnet: false,
        borderStyle: 'dashed',
        x: 555,
        y: 165,
        width: 295,
        height: 435,
        color: '#4285F4'
      },
      {
        id: 'c_gcp_ec_data',
        name: 'Private Data & Secrets Subnet',
        provider: 'gcp',
        type: 'subnet',
        cidrBlock: '10.30.3.0/24',
        isPublicSubnet: false,
        borderStyle: 'dashed',
        x: 875,
        y: 165,
        width: 285,
        height: 435,
        color: '#EA4335'
      }
    ],
    nodes: [
      {
        id: 'n_gcp_ec_dns',
        name: 'Cloud DNS',
        provider: 'gcp',
        category: 'networking',
        iconKey: 'gcp_cloud_dns',
        resourceType: 'google_dns_managed_zone',
        x: 80,
        y: 185,
        containerId: 'c_gcp_ec_region',
        specs: { count: 1, region: 'global' }
      },
      {
        id: 'n_gcp_ec_cdn',
        name: 'Cloud CDN',
        provider: 'gcp',
        category: 'networking',
        iconKey: 'gcp_cloud_cdn',
        resourceType: 'google_compute_backend_bucket',
        x: 80,
        y: 345,
        containerId: 'c_gcp_ec_region',
        specs: { count: 1, transferGb: 1000, region: 'global' }
      },
      {
        id: 'n_gcp_ec_gcs',
        name: 'Cloud Storage (Mídia & Assets)',
        provider: 'gcp',
        category: 'storage',
        iconKey: 'gcp_cloud_storage',
        resourceType: 'google_storage_bucket',
        x: 80,
        y: 495,
        containerId: 'c_gcp_ec_region',
        specs: { count: 1, storageGb: 1500, region: 'southamerica-east1' }
      },
      {
        id: 'n_gcp_ec_armor',
        name: 'Cloud Armor (WAF / DDoS)',
        provider: 'gcp',
        category: 'security',
        iconKey: 'gcp_cloud_armor',
        resourceType: 'google_compute_security_policy',
        x: 340,
        y: 230,
        containerId: 'c_gcp_ec_edge',
        specs: { count: 1, region: 'global' }
      },
      {
        id: 'n_gcp_ec_lb',
        name: 'Global HTTPS Load Balancer',
        provider: 'gcp',
        category: 'networking',
        iconKey: 'gcp_cloud_load_balancing',
        resourceType: 'google_compute_global_forwarding_rule',
        x: 340,
        y: 425,
        containerId: 'c_gcp_ec_edge',
        specs: { count: 1, isPublic: true, region: 'global' }
      },
      {
        id: 'n_gcp_ec_run',
        name: 'Cloud Run (Storefront & APIs)',
        provider: 'gcp',
        category: 'compute',
        iconKey: 'gcp_cloudrun',
        resourceType: 'google_cloud_run_v2_service',
        x: 625,
        y: 215,
        containerId: 'c_gcp_ec_app',
        specs: { count: 4, cpu: 2, memory: 2048, region: 'southamerica-east1' }
      },
      {
        id: 'n_gcp_ec_pubsub',
        name: 'Cloud Pub/Sub (Pedidos)',
        provider: 'gcp',
        category: 'integration',
        iconKey: 'gcp_pubsub',
        resourceType: 'google_pubsub_topic',
        x: 625,
        y: 355,
        containerId: 'c_gcp_ec_app',
        specs: { count: 1, region: 'southamerica-east1' }
      },
      {
        id: 'n_gcp_ec_fn',
        name: 'Cloud Functions (Pagamentos & NF)',
        provider: 'gcp',
        category: 'compute',
        iconKey: 'gcp_cloud_functions',
        resourceType: 'google_cloudfunctions2_function',
        x: 625,
        y: 495,
        containerId: 'c_gcp_ec_app',
        specs: { count: 3, memoryMb: 512, region: 'southamerica-east1' }
      },
      {
        id: 'n_gcp_ec_redis',
        name: 'Memorystore Redis HA',
        provider: 'gcp',
        category: 'database',
        iconKey: 'gcp_memorystore',
        resourceType: 'google_redis_instance',
        x: 945,
        y: 215,
        containerId: 'c_gcp_ec_data',
        specs: { count: 2, tier: 'STANDARD_HA', region: 'southamerica-east1' }
      },
      {
        id: 'n_gcp_ec_alloydb',
        name: 'AlloyDB PostgreSQL HA',
        provider: 'gcp',
        category: 'database',
        iconKey: 'gcp_alloydb',
        resourceType: 'google_alloydb_instance',
        x: 945,
        y: 355,
        containerId: 'c_gcp_ec_data',
        specs: { instanceType: 'alloydb-standard-4', count: 2, storageGb: 500, region: 'southamerica-east1' }
      },
      {
        id: 'n_gcp_ec_secrets',
        name: 'Secret Manager',
        provider: 'gcp',
        category: 'security',
        iconKey: 'gcp_secret_manager',
        resourceType: 'google_secret_manager_secret',
        x: 945,
        y: 495,
        containerId: 'c_gcp_ec_data',
        specs: { count: 1, region: 'southamerica-east1' }
      }
    ],
    links: [
      { id: 'lg_ec_1', from: 'n_gcp_ec_dns', to: 'n_gcp_ec_armor', label: 'DNS Anycast', style: 'solid', protocol: 'UDP' },
      { id: 'lg_ec_2', from: 'n_gcp_ec_cdn', to: 'n_gcp_ec_gcs', label: 'Origin Assets', style: 'dashed', protocol: 'HTTPS' },
      { id: 'lg_ec_3', from: 'n_gcp_ec_armor', to: 'n_gcp_ec_lb', label: 'Filtered HTTPS', style: 'solid', protocol: 'HTTPS' },
      { id: 'lg_ec_4', from: 'n_gcp_ec_lb', to: 'n_gcp_ec_cdn', label: 'Cache Static', style: 'dashed', protocol: 'HTTPS' },
      { id: 'lg_ec_5', from: 'n_gcp_ec_lb', to: 'n_gcp_ec_run', label: 'Serverless NEG', style: 'solid', protocol: 'HTTPS' },
      { id: 'lg_ec_6', from: 'n_gcp_ec_run', to: 'n_gcp_ec_redis', label: 'Session & Cart', style: 'solid', protocol: 'Redis' },
      { id: 'lg_ec_7', from: 'n_gcp_ec_run', to: 'n_gcp_ec_alloydb', label: 'Private Service Access', style: 'solid', protocol: 'SQL' },
      { id: 'lg_ec_8', from: 'n_gcp_ec_run', to: 'n_gcp_ec_pubsub', label: 'Publish Orders', style: 'solid', protocol: 'AMQP' },
      { id: 'lg_ec_9', from: 'n_gcp_ec_pubsub', to: 'n_gcp_ec_fn', label: 'Eventarc Trigger', style: 'solid', protocol: 'HTTPS' },
      { id: 'lg_ec_10', from: 'n_gcp_ec_fn', to: 'n_gcp_ec_alloydb', label: 'Order Status', style: 'dashed', protocol: 'SQL' },
      { id: 'lg_ec_11', from: 'n_gcp_ec_fn', to: 'n_gcp_ec_secrets', label: 'Payment Keys', style: 'dashed', protocol: 'HTTPS' }
    ]
  },

  // ==========================================
  // 2. GCP GLOBAL ACTIVE-ACTIVE DR (CLOUD SPANNER MULTI-REGION + GKE)
  // ==========================================
  {
    id: 'template_gcp_global_spanner_dr',
    title: 'GCP Global Active-Active DR (Cloud Spanner Multi-Region + GKE)',
    description:
      'Topologia global Active-Active de missão crítica (SLA 99.999%, RPO=0) entre São Paulo (southamerica-east1) e Iowa (us-central1) usando Cloud DNS, Cloud Armor, Global HTTPS Load Balancer, clusters GKE Autopilot, Cloud Spanner multi-região e Cloud Storage Dual-Region.',
    primaryProvider: 'gcp',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    containers: [
      {
        id: 'c_gcp_dr_global',
        name: 'GCP Global Anycast Edge (global)',
        provider: 'gcp',
        type: 'cloud_group',
        borderStyle: 'solid',
        x: 40,
        y: 35,
        width: 1120,
        height: 155,
        color: '#34A853'
      },
      {
        id: 'c_gcp_dr_sp',
        name: 'Primary Region — GCP São Paulo (southamerica-east1)',
        provider: 'gcp',
        type: 'region',
        cidrBlock: '10.40.0.0/16',
        borderStyle: 'solid',
        x: 40,
        y: 220,
        width: 540,
        height: 410,
        color: '#4285F4'
      },
      {
        id: 'c_gcp_dr_us',
        name: 'Secondary Active Region — GCP Iowa (us-central1)',
        provider: 'gcp',
        type: 'region',
        cidrBlock: '10.41.0.0/16',
        borderStyle: 'solid',
        x: 620,
        y: 220,
        width: 540,
        height: 410,
        color: '#FBBC04'
      }
    ],
    nodes: [
      {
        id: 'n_gcp_dr_dns',
        name: 'Cloud DNS (Geo-Routing)',
        provider: 'gcp',
        category: 'networking',
        iconKey: 'gcp_cloud_dns',
        resourceType: 'google_dns_managed_zone',
        x: 130,
        y: 80,
        containerId: 'c_gcp_dr_global',
        specs: { count: 1, region: 'global' }
      },
      {
        id: 'n_gcp_dr_armor',
        name: 'Cloud Armor Global WAF',
        provider: 'gcp',
        category: 'security',
        iconKey: 'gcp_cloud_armor',
        resourceType: 'google_compute_security_policy',
        x: 400,
        y: 80,
        containerId: 'c_gcp_dr_global',
        specs: { count: 1, region: 'global' }
      },
      {
        id: 'n_gcp_dr_glb',
        name: 'Global External HTTPS LB',
        provider: 'gcp',
        category: 'networking',
        iconKey: 'gcp_cloud_load_balancing',
        resourceType: 'google_compute_global_forwarding_rule',
        x: 670,
        y: 80,
        containerId: 'c_gcp_dr_global',
        specs: { count: 1, isPublic: true, region: 'global' }
      },
      {
        id: 'n_gcp_dr_mon',
        name: 'Cloud Monitoring (Global SLO)',
        provider: 'gcp',
        category: 'devops',
        iconKey: 'gcp_cloud_monitoring',
        resourceType: 'google_monitoring_alert_policy',
        x: 940,
        y: 80,
        containerId: 'c_gcp_dr_global',
        specs: { count: 1, region: 'global' }
      },
      {
        id: 'n_gcp_dr_gke_sp',
        name: 'GKE Autopilot (São Paulo)',
        provider: 'gcp',
        category: 'container',
        iconKey: 'gcp_gke',
        resourceType: 'google_container_cluster',
        x: 100,
        y: 295,
        containerId: 'c_gcp_dr_sp',
        specs: { instanceType: 'e2-standard-4', count: 4, region: 'southamerica-east1' }
      },
      {
        id: 'n_gcp_dr_redis_sp',
        name: 'Memorystore Redis (SP)',
        provider: 'gcp',
        category: 'database',
        iconKey: 'gcp_memorystore',
        resourceType: 'google_redis_instance',
        x: 340,
        y: 295,
        containerId: 'c_gcp_dr_sp',
        specs: { count: 2, tier: 'STANDARD_HA', region: 'southamerica-east1' }
      },
      {
        id: 'n_gcp_dr_spanner_sp',
        name: 'Cloud Spanner (Read/Write SP)',
        provider: 'gcp',
        category: 'database',
        iconKey: 'gcp_cloudspanner',
        resourceType: 'google_spanner_instance',
        x: 100,
        y: 470,
        containerId: 'c_gcp_dr_sp',
        specs: { count: 2, processingUnits: 2000, region: 'southamerica-east1' }
      },
      {
        id: 'n_gcp_dr_gcs_sp',
        name: 'Cloud Storage (Dual-Region SP)',
        provider: 'gcp',
        category: 'storage',
        iconKey: 'gcp_cloud_storage',
        resourceType: 'google_storage_bucket',
        x: 340,
        y: 470,
        containerId: 'c_gcp_dr_sp',
        specs: { count: 1, storageGb: 2000, region: 'southamerica-east1' }
      },
      {
        id: 'n_gcp_dr_gke_us',
        name: 'GKE Autopilot (Iowa)',
        provider: 'gcp',
        category: 'container',
        iconKey: 'gcp_gke',
        resourceType: 'google_container_cluster',
        x: 680,
        y: 295,
        containerId: 'c_gcp_dr_us',
        specs: { instanceType: 'e2-standard-4', count: 4, region: 'us-central1' }
      },
      {
        id: 'n_gcp_dr_redis_us',
        name: 'Memorystore Redis (US)',
        provider: 'gcp',
        category: 'database',
        iconKey: 'gcp_memorystore',
        resourceType: 'google_redis_instance',
        x: 920,
        y: 295,
        containerId: 'c_gcp_dr_us',
        specs: { count: 2, tier: 'STANDARD_HA', region: 'us-central1' }
      },
      {
        id: 'n_gcp_dr_spanner_us',
        name: 'Cloud Spanner (Quorum US)',
        provider: 'gcp',
        category: 'database',
        iconKey: 'gcp_cloudspanner',
        resourceType: 'google_spanner_instance',
        x: 680,
        y: 470,
        containerId: 'c_gcp_dr_us',
        specs: { count: 2, processingUnits: 2000, region: 'us-central1' }
      },
      {
        id: 'n_gcp_dr_gcs_us',
        name: 'Cloud Storage (Turbo Replication)',
        provider: 'gcp',
        category: 'storage',
        iconKey: 'gcp_cloud_storage',
        resourceType: 'google_storage_bucket',
        x: 920,
        y: 470,
        containerId: 'c_gcp_dr_us',
        specs: { count: 1, storageGb: 2000, region: 'us-central1' }
      }
    ],
    links: [
      { id: 'lg_dr_1', from: 'n_gcp_dr_dns', to: 'n_gcp_dr_armor', label: 'Anycast IP', style: 'solid', protocol: 'UDP' },
      { id: 'lg_dr_2', from: 'n_gcp_dr_armor', to: 'n_gcp_dr_glb', label: 'WAF Cleansed', style: 'solid', protocol: 'HTTPS' },
      { id: 'lg_dr_3', from: 'n_gcp_dr_glb', to: 'n_gcp_dr_gke_sp', label: 'Active LATAM', style: 'solid', protocol: 'HTTPS' },
      { id: 'lg_dr_4', from: 'n_gcp_dr_glb', to: 'n_gcp_dr_gke_us', label: 'Active NAM / Failover', style: 'solid', protocol: 'HTTPS' },
      { id: 'lg_dr_5', from: 'n_gcp_dr_gke_sp', to: 'n_gcp_dr_redis_sp', label: 'Local Cache', style: 'solid', protocol: 'Redis' },
      { id: 'lg_dr_6', from: 'n_gcp_dr_gke_sp', to: 'n_gcp_dr_spanner_sp', label: 'gRPC / TrueTime', style: 'solid', protocol: 'gRPC' },
      { id: 'lg_dr_7', from: 'n_gcp_dr_gke_us', to: 'n_gcp_dr_redis_us', label: 'Local Cache', style: 'solid', protocol: 'Redis' },
      { id: 'lg_dr_8', from: 'n_gcp_dr_gke_us', to: 'n_gcp_dr_spanner_us', label: 'gRPC / TrueTime', style: 'solid', protocol: 'gRPC' },
      { id: 'lg_dr_9', from: 'n_gcp_dr_spanner_sp', to: 'n_gcp_dr_spanner_us', label: 'Sync Paxos (RPO=0)', style: 'dashed', protocol: 'gRPC' },
      { id: 'lg_dr_10', from: 'n_gcp_dr_gcs_sp', to: 'n_gcp_dr_gcs_us', label: 'Turbo Replication', style: 'dashed', protocol: 'HTTPS' },
      { id: 'lg_dr_11', from: 'n_gcp_dr_glb', to: 'n_gcp_dr_mon', label: 'Health & SLO', style: 'dashed', protocol: 'HTTPS' }
    ]
  },

  // ==========================================
  // 3. GCP ENTERPRISE API HUB & MICROSERVICES (APIGEE X + GKE + CLOUD SQL + FIRESTORE)
  // ==========================================
  {
    id: 'template_gcp_apigee_microservices_hub',
    title: 'GCP Enterprise API Management & Microservices (Apigee X + GKE + Cloud SQL)',
    description:
      'Plataforma corporativa de Open Finance / APIs em produção no Google Cloud (us-east1) com Cloud Armor, External HTTPS LB, Apigee X API Gateway, Cloud IAM, Cloud Run BFF, GKE Core Services, Pub/Sub, Cloud SQL PostgreSQL HA, Firestore e Secret Manager.',
    primaryProvider: 'gcp',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    containers: [
      {
        id: 'c_gcp_api_region',
        name: 'GCP Region (us-east1 — South Carolina)',
        provider: 'gcp',
        type: 'region',
        borderStyle: 'solid',
        x: 40,
        y: 40,
        width: 1160,
        height: 600,
        color: '#4285F4'
      },
      {
        id: 'c_gcp_api_vpc',
        name: 'GCP Shared VPC (api-platform-vpc)',
        provider: 'gcp',
        type: 'vpc',
        cidrBlock: '10.50.0.0/16',
        borderStyle: 'dashed',
        x: 75,
        y: 100,
        width: 1090,
        height: 510,
        color: '#4285F4'
      },
      {
        id: 'c_gcp_api_gw',
        name: 'API Gateway & Security Subnet',
        provider: 'gcp',
        type: 'subnet',
        cidrBlock: '10.50.1.0/24',
        isPublicSubnet: true,
        borderStyle: 'dashed',
        x: 105,
        y: 165,
        width: 315,
        height: 415,
        color: '#34A853'
      },
      {
        id: 'c_gcp_api_core',
        name: 'Microservices & Event Mesh Subnet',
        provider: 'gcp',
        type: 'subnet',
        cidrBlock: '10.50.2.0/24',
        isPublicSubnet: false,
        borderStyle: 'dashed',
        x: 450,
        y: 165,
        width: 330,
        height: 415,
        color: '#4285F4'
      },
      {
        id: 'c_gcp_api_data',
        name: 'Managed Databases & Vault Subnet',
        provider: 'gcp',
        type: 'subnet',
        cidrBlock: '10.50.3.0/24',
        isPublicSubnet: false,
        borderStyle: 'dashed',
        x: 810,
        y: 165,
        width: 325,
        height: 415,
        color: '#EA4335'
      }
    ],
    nodes: [
      {
        id: 'n_gcp_api_armor',
        name: 'Cloud Armor (mTLS / WAF)',
        provider: 'gcp',
        category: 'security',
        iconKey: 'gcp_cloud_armor',
        resourceType: 'google_compute_security_policy',
        x: 165,
        y: 205,
        containerId: 'c_gcp_api_gw',
        specs: { count: 1, region: 'us-east1' }
      },
      {
        id: 'n_gcp_api_lb',
        name: 'External HTTPS Load Balancer',
        provider: 'gcp',
        category: 'networking',
        iconKey: 'gcp_cloud_load_balancing',
        resourceType: 'google_compute_global_forwarding_rule',
        x: 165,
        y: 345,
        containerId: 'c_gcp_api_gw',
        specs: { count: 1, isPublic: true, region: 'us-east1' }
      },
      {
        id: 'n_gcp_api_apigee',
        name: 'Apigee X API Gateway',
        provider: 'gcp',
        category: 'integration',
        iconKey: 'gcp_apigee',
        resourceType: 'google_apigee_organization',
        x: 165,
        y: 475,
        containerId: 'c_gcp_api_gw',
        specs: { count: 1, analyticsRegion: 'us-east1', region: 'us-east1' }
      },
      {
        id: 'n_gcp_api_bff',
        name: 'Cloud Run (BFF Mobile/Web)',
        provider: 'gcp',
        category: 'compute',
        iconKey: 'gcp_cloudrun',
        resourceType: 'google_cloud_run_v2_service',
        x: 525,
        y: 205,
        containerId: 'c_gcp_api_core',
        specs: { count: 3, cpu: 1, memory: 1024, region: 'us-east1' }
      },
      {
        id: 'n_gcp_api_gke',
        name: 'GKE Core Domain Services',
        provider: 'gcp',
        category: 'container',
        iconKey: 'gcp_gke',
        resourceType: 'google_container_cluster',
        x: 525,
        y: 345,
        containerId: 'c_gcp_api_core',
        specs: { instanceType: 'e2-standard-4', count: 4, region: 'us-east1' }
      },
      {
        id: 'n_gcp_api_pubsub',
        name: 'Cloud Pub/Sub (Domain Events)',
        provider: 'gcp',
        category: 'integration',
        iconKey: 'gcp_pubsub',
        resourceType: 'google_pubsub_topic',
        x: 525,
        y: 475,
        containerId: 'c_gcp_api_core',
        specs: { count: 1, region: 'us-east1' }
      },
      {
        id: 'n_gcp_api_sql',
        name: 'Cloud SQL PostgreSQL HA',
        provider: 'gcp',
        category: 'database',
        iconKey: 'gcp_cloudsql',
        resourceType: 'google_sql_database_instance',
        x: 890,
        y: 205,
        containerId: 'c_gcp_api_data',
        specs: { instanceType: 'db-custom-4-15360', count: 2, storageGb: 400, engine: 'POSTGRES_15', region: 'us-east1' }
      },
      {
        id: 'n_gcp_api_firestore',
        name: 'Cloud Firestore (NoSQL Catalog)',
        provider: 'gcp',
        category: 'database',
        iconKey: 'gcp_firestore',
        resourceType: 'google_firestore_database',
        x: 890,
        y: 345,
        containerId: 'c_gcp_api_data',
        specs: { count: 1, storageGb: 200, region: 'us-east1' }
      },
      {
        id: 'n_gcp_api_iam',
        name: 'Cloud IAM & Secret Manager',
        provider: 'gcp',
        category: 'security',
        iconKey: 'gcp_iam',
        resourceType: 'google_project_iam_member',
        x: 890,
        y: 475,
        containerId: 'c_gcp_api_data',
        specs: { count: 1, region: 'global' }
      }
    ],
    links: [
      { id: 'lg_api_1', from: 'n_gcp_api_armor', to: 'n_gcp_api_lb', label: 'Protected Ingress', style: 'solid', protocol: 'HTTPS' },
      { id: 'lg_api_2', from: 'n_gcp_api_lb', to: 'n_gcp_api_apigee', label: 'PSC Endpoint', style: 'solid', protocol: 'HTTPS' },
      { id: 'lg_api_3', from: 'n_gcp_api_apigee', to: 'n_gcp_api_bff', label: 'OAuth2 / Rate Limit', style: 'solid', protocol: 'HTTPS' },
      { id: 'lg_api_4', from: 'n_gcp_api_apigee', to: 'n_gcp_api_gke', label: 'Internal API Mesh', style: 'solid', protocol: 'gRPC' },
      { id: 'lg_api_5', from: 'n_gcp_api_bff', to: 'n_gcp_api_gke', label: 'gRPC Calls', style: 'solid', protocol: 'gRPC' },
      { id: 'lg_api_6', from: 'n_gcp_api_gke', to: 'n_gcp_api_pubsub', label: 'Async Events', style: 'solid', protocol: 'AMQP' },
      { id: 'lg_api_7', from: 'n_gcp_api_gke', to: 'n_gcp_api_sql', label: 'Cloud SQL Proxy', style: 'solid', protocol: 'SQL' },
      { id: 'lg_api_8', from: 'n_gcp_api_bff', to: 'n_gcp_api_firestore', label: 'Document Read/Write', style: 'solid', protocol: 'HTTPS' },
      { id: 'lg_api_9', from: 'n_gcp_api_gke', to: 'n_gcp_api_iam', label: 'Workload Identity', style: 'dashed', protocol: 'HTTPS' }
    ]
  },

  // ==========================================
  // 4. GCP MODERN DATA LAKEHOUSE & BI (GCS + DATAFLOW + DATAPROC + BIGQUERY + LOOKER)
  // ==========================================
  {
    id: 'template_gcp_lakehouse_bi_looker',
    title: 'GCP Modern Data Lakehouse & Enterprise BI (Dataflow + Dataproc + BigQuery + Looker)',
    description:
      'Plataforma completa de Engenharia de Dados e Business Intelligence em São Paulo (southamerica-east1) combinando ingestão via Pub/Sub e Cloud Storage, ETL streaming (Dataflow) e batch Spark (Dataproc), Bigtable, BigQuery Enterprise Warehouse e dashboards Looker.',
    primaryProvider: 'gcp',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    containers: [
      {
        id: 'c_gcp_lh_region',
        name: 'GCP Data Platform Region (southamerica-east1)',
        provider: 'gcp',
        type: 'region',
        borderStyle: 'solid',
        x: 40,
        y: 40,
        width: 1160,
        height: 590,
        color: '#4285F4'
      },
      {
        id: 'c_gcp_lh_ingest',
        name: 'Ingestion & Raw Data Lake Zone',
        provider: 'gcp',
        type: 'subnet',
        cidrBlock: '10.60.1.0/24',
        borderStyle: 'dashed',
        x: 80,
        y: 115,
        width: 280,
        height: 475,
        color: '#FBBC04'
      },
      {
        id: 'c_gcp_lh_proc',
        name: 'Streaming & Batch Processing Zone',
        provider: 'gcp',
        type: 'subnet',
        cidrBlock: '10.60.2.0/24',
        borderStyle: 'dashed',
        x: 395,
        y: 115,
        width: 310,
        height: 475,
        color: '#4285F4'
      },
      {
        id: 'c_gcp_lh_serve',
        name: 'Analytics, Warehouse & BI Serving Zone',
        provider: 'gcp',
        type: 'subnet',
        cidrBlock: '10.60.3.0/24',
        borderStyle: 'dashed',
        x: 740,
        y: 115,
        width: 420,
        height: 475,
        color: '#34A853'
      }
    ],
    nodes: [
      {
        id: 'n_gcp_lh_pubsub',
        name: 'Cloud Pub/Sub (CDC & Streams)',
        provider: 'gcp',
        category: 'integration',
        iconKey: 'gcp_pubsub',
        resourceType: 'google_pubsub_topic',
        x: 135,
        y: 185,
        containerId: 'c_gcp_lh_ingest',
        specs: { count: 1, region: 'southamerica-east1' }
      },
      {
        id: 'n_gcp_lh_gcs',
        name: 'Cloud Storage (Bronze / Silver Lake)',
        provider: 'gcp',
        category: 'storage',
        iconKey: 'gcp_cloud_storage',
        resourceType: 'google_storage_bucket',
        x: 135,
        y: 395,
        containerId: 'c_gcp_lh_ingest',
        specs: { count: 1, storageGb: 10000, region: 'southamerica-east1' }
      },
      {
        id: 'n_gcp_lh_dataflow',
        name: 'Cloud Dataflow (Apache Beam)',
        provider: 'gcp',
        category: 'analytics',
        iconKey: 'gcp_dataflow',
        resourceType: 'google_dataflow_job',
        x: 465,
        y: 185,
        containerId: 'c_gcp_lh_proc',
        specs: { count: 4, region: 'southamerica-east1' }
      },
      {
        id: 'n_gcp_lh_dataproc',
        name: 'Dataproc (Apache Spark / Iceberg)',
        provider: 'gcp',
        category: 'analytics',
        iconKey: 'gcp_dataproc',
        resourceType: 'google_dataproc_cluster',
        x: 465,
        y: 395,
        containerId: 'c_gcp_lh_proc',
        specs: { instanceType: 'n2-standard-8', count: 4, region: 'southamerica-east1' }
      },
      {
        id: 'n_gcp_lh_bigtable',
        name: 'Cloud Bigtable (Low-Latency Serving)',
        provider: 'gcp',
        category: 'database',
        iconKey: 'gcp_cloud_bigtable',
        resourceType: 'google_bigtable_instance',
        x: 790,
        y: 185,
        containerId: 'c_gcp_lh_serve',
        specs: { count: 3, region: 'southamerica-east1' }
      },
      {
        id: 'n_gcp_lh_bq',
        name: 'BigQuery Enterprise Warehouse',
        provider: 'gcp',
        category: 'analytics',
        iconKey: 'gcp_bigquery',
        resourceType: 'google_bigquery_dataset',
        x: 790,
        y: 365,
        containerId: 'c_gcp_lh_serve',
        specs: { storageGb: 15000, region: 'southamerica-east1' }
      },
      {
        id: 'n_gcp_lh_looker',
        name: 'Looker Enterprise BI',
        provider: 'gcp',
        category: 'analytics',
        iconKey: 'gcp_looker',
        resourceType: 'google_looker_instance',
        x: 985,
        y: 365,
        containerId: 'c_gcp_lh_serve',
        specs: { edition: 'ENTERPRISE', region: 'southamerica-east1' }
      },
      {
        id: 'n_gcp_lh_mon',
        name: 'Cloud Monitoring & Data Lineage',
        provider: 'gcp',
        category: 'devops',
        iconKey: 'gcp_cloud_monitoring',
        resourceType: 'google_monitoring_dashboard',
        x: 985,
        y: 185,
        containerId: 'c_gcp_lh_serve',
        specs: { count: 1, region: 'southamerica-east1' }
      }
    ],
    links: [
      { id: 'lg_lh_1', from: 'n_gcp_lh_pubsub', to: 'n_gcp_lh_dataflow', label: 'Streaming Events', style: 'solid', protocol: 'AMQP' },
      { id: 'lg_lh_2', from: 'n_gcp_lh_pubsub', to: 'n_gcp_lh_gcs', label: 'Raw Archive', style: 'dashed', protocol: 'HTTPS' },
      { id: 'lg_lh_3', from: 'n_gcp_lh_gcs', to: 'n_gcp_lh_dataproc', label: 'Parquet / Iceberg', style: 'solid', protocol: 'HTTPS' },
      { id: 'lg_lh_4', from: 'n_gcp_lh_dataflow', to: 'n_gcp_lh_bigtable', label: 'Sub-10ms Writes', style: 'solid', protocol: 'gRPC' },
      { id: 'lg_lh_5', from: 'n_gcp_lh_dataflow', to: 'n_gcp_lh_bq', label: 'Storage Write API', style: 'solid', protocol: 'gRPC' },
      { id: 'lg_lh_6', from: 'n_gcp_lh_dataproc', to: 'n_gcp_lh_bq', label: 'Curated Gold Tables', style: 'solid', protocol: 'HTTPS' },
      { id: 'lg_lh_7', from: 'n_gcp_lh_bq', to: 'n_gcp_lh_looker', label: 'LookML Semantic Layer', style: 'solid', protocol: 'HTTPS' },
      { id: 'lg_lh_8', from: 'n_gcp_lh_dataflow', to: 'n_gcp_lh_mon', label: 'Pipeline Telemetry', style: 'dashed', protocol: 'HTTPS' }
    ]
  },

  // ==========================================
  // 5. GCP ZERO-TRUST LANDING ZONE & SOC (SCC + CHRONICLE SECOPS + MANDIANT)
  // ==========================================
  {
    id: 'template_gcp_security_soc_secops',
    title: 'GCP Zero-Trust Landing Zone & SOC (Security Command Center + SecOps + Mandiant)',
    description:
      'Arquitetura de segurança corporativa e operações SOC no Google Cloud (us-central1) unindo Cloud Armor, Shielded Compute Engine com Hyperdisk, GKE privado, IAM BeyondCorp, Secret Manager, Security Command Center, Google SecOps (Chronicle SIEM/SOAR), Mandiant e Threat Intelligence.',
    primaryProvider: 'gcp',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    containers: [
      {
        id: 'c_gcp_sec_org',
        name: 'GCP Security & Zero-Trust Organization',
        provider: 'gcp',
        type: 'region',
        borderStyle: 'solid',
        x: 40,
        y: 40,
        width: 1180,
        height: 620,
        color: '#EA4335'
      },
      {
        id: 'c_gcp_sec_vpc',
        name: 'Protected Shared VPC (VPC Service Controls)',
        provider: 'gcp',
        type: 'vpc',
        cidrBlock: '10.70.0.0/16',
        borderStyle: 'dashed',
        x: 75,
        y: 105,
        width: 590,
        height: 520,
        color: '#4285F4'
      },
      {
        id: 'c_gcp_sec_soc',
        name: 'SOC, SIEM/SOAR & Threat Defense Plane',
        provider: 'gcp',
        type: 'cloud_group',
        borderStyle: 'dashed',
        x: 700,
        y: 105,
        width: 485,
        height: 520,
        color: '#EA4335'
      }
    ],
    nodes: [
      {
        id: 'n_gcp_sec_armor',
        name: 'Cloud Armor Enterprise',
        provider: 'gcp',
        category: 'security',
        iconKey: 'gcp_cloud_armor',
        resourceType: 'google_compute_security_policy',
        x: 120,
        y: 185,
        containerId: 'c_gcp_sec_vpc',
        specs: { count: 1, region: 'us-central1' }
      },
      {
        id: 'n_gcp_sec_lb',
        name: 'External HTTPS Load Balancer',
        provider: 'gcp',
        category: 'networking',
        iconKey: 'gcp_cloud_load_balancing',
        resourceType: 'google_compute_global_forwarding_rule',
        x: 120,
        y: 350,
        containerId: 'c_gcp_sec_vpc',
        specs: { count: 1, isPublic: true, region: 'us-central1' }
      },
      {
        id: 'n_gcp_sec_iam',
        name: 'Cloud IAM & BeyondCorp',
        provider: 'gcp',
        category: 'security',
        iconKey: 'gcp_iam',
        resourceType: 'google_project_iam_member',
        x: 120,
        y: 500,
        containerId: 'c_gcp_sec_vpc',
        specs: { count: 1, region: 'global' }
      },
      {
        id: 'n_gcp_sec_gke',
        name: 'GKE Private Cluster (Binary Auth)',
        provider: 'gcp',
        category: 'container',
        iconKey: 'gcp_gke',
        resourceType: 'google_container_cluster',
        x: 385,
        y: 185,
        containerId: 'c_gcp_sec_vpc',
        specs: { instanceType: 'e2-standard-4', count: 3, region: 'us-central1' }
      },
      {
        id: 'n_gcp_sec_gce',
        name: 'Shielded Compute Engine VMs',
        provider: 'gcp',
        category: 'compute',
        iconKey: 'gcp_computeengine',
        resourceType: 'google_compute_instance',
        x: 385,
        y: 350,
        containerId: 'c_gcp_sec_vpc',
        specs: { instanceType: 'n2-standard-4', count: 3, region: 'us-central1' }
      },
      {
        id: 'n_gcp_sec_disk',
        name: 'Hyperdisk (CMEK Encrypted)',
        provider: 'gcp',
        category: 'storage',
        iconKey: 'gcp_hyperdisk',
        resourceType: 'google_compute_disk',
        x: 385,
        y: 500,
        containerId: 'c_gcp_sec_vpc',
        specs: { storageGb: 1000, type: 'hyperdisk-balanced', region: 'us-central1' }
      },
      {
        id: 'n_gcp_sec_scc',
        name: 'Security Command Center',
        provider: 'gcp',
        category: 'security',
        iconKey: 'gcp_securitycommandcenter',
        resourceType: 'google_scc_source',
        x: 750,
        y: 185,
        containerId: 'c_gcp_sec_soc',
        specs: { count: 1, tier: 'PREMIUM', region: 'global' }
      },
      {
        id: 'n_gcp_sec_chronicle',
        name: 'Google SecOps (Chronicle SIEM/SOAR)',
        provider: 'gcp',
        category: 'security',
        iconKey: 'gcp_secops',
        resourceType: 'google_chronicle_instance',
        x: 985,
        y: 185,
        containerId: 'c_gcp_sec_soc',
        specs: { count: 1, region: 'us-central1' }
      },
      {
        id: 'n_gcp_sec_secrets',
        name: 'Secret Manager & Cloud KMS',
        provider: 'gcp',
        category: 'security',
        iconKey: 'gcp_secret_manager',
        resourceType: 'google_secret_manager_secret',
        x: 750,
        y: 350,
        containerId: 'c_gcp_sec_soc',
        specs: { count: 1, region: 'us-central1' }
      },
      {
        id: 'n_gcp_sec_mandiant',
        name: 'Mandiant Incident Response',
        provider: 'gcp',
        category: 'security',
        iconKey: 'gcp_mandiant',
        resourceType: 'google_mandiant_defense',
        x: 985,
        y: 350,
        containerId: 'c_gcp_sec_soc',
        specs: { count: 1, tier: 'ADVANCED', region: 'global' }
      },
      {
        id: 'n_gcp_sec_mon',
        name: 'Cloud Audit Logs & Monitoring',
        provider: 'gcp',
        category: 'devops',
        iconKey: 'gcp_cloud_monitoring',
        resourceType: 'google_monitoring_alert_policy',
        x: 750,
        y: 500,
        containerId: 'c_gcp_sec_soc',
        specs: { count: 1, region: 'us-central1' }
      },
      {
        id: 'n_gcp_sec_ti',
        name: 'Google Threat Intelligence',
        provider: 'gcp',
        category: 'security',
        iconKey: 'gcp_threatintelligence',
        resourceType: 'google_threat_intelligence',
        x: 985,
        y: 500,
        containerId: 'c_gcp_sec_soc',
        specs: { count: 1, region: 'global' }
      }
    ],
    links: [
      { id: 'lg_sec_1', from: 'n_gcp_sec_armor', to: 'n_gcp_sec_lb', label: 'DDoS & OWASP Filter', style: 'solid', protocol: 'HTTPS' },
      { id: 'lg_sec_2', from: 'n_gcp_sec_lb', to: 'n_gcp_sec_gke', label: 'IAP Zero-Trust', style: 'solid', protocol: 'HTTPS' },
      { id: 'lg_sec_3', from: 'n_gcp_sec_lb', to: 'n_gcp_sec_gce', label: 'Private Ingress', style: 'solid', protocol: 'HTTPS' },
      { id: 'lg_sec_4', from: 'n_gcp_sec_gce', to: 'n_gcp_sec_disk', label: 'CMEK Storage', style: 'solid', protocol: 'TCP' },
      { id: 'lg_sec_5', from: 'n_gcp_sec_iam', to: 'n_gcp_sec_gke', label: 'Least Privilege', style: 'dashed', protocol: 'HTTPS' },
      { id: 'lg_sec_6', from: 'n_gcp_sec_gke', to: 'n_gcp_sec_scc', label: 'CSPM & Findings', style: 'dashed', protocol: 'HTTPS' },
      { id: 'lg_sec_7', from: 'n_gcp_sec_gce', to: 'n_gcp_sec_secrets', label: 'KMS & Secrets', style: 'dashed', protocol: 'HTTPS' },
      { id: 'lg_sec_8', from: 'n_gcp_sec_scc', to: 'n_gcp_sec_chronicle', label: 'Alerts -> SIEM', style: 'solid', protocol: 'HTTPS' },
      { id: 'lg_sec_9', from: 'n_gcp_sec_mon', to: 'n_gcp_sec_chronicle', label: 'Audit Telemetry', style: 'solid', protocol: 'HTTPS' },
      { id: 'lg_sec_10', from: 'n_gcp_sec_ti', to: 'n_gcp_sec_chronicle', label: 'IOC Enrichment', style: 'dashed', protocol: 'HTTPS' },
      { id: 'lg_sec_11', from: 'n_gcp_sec_chronicle', to: 'n_gcp_sec_mandiant', label: 'Automated SOAR Escalation', style: 'solid', protocol: 'HTTPS' }
    ]
  },

  // ==========================================
  // 6. GCP HYBRID ANTHOS & AI HYPERCOMPUTER (DISTRIBUTED CLOUD + GKE + VERTEX AI)
  // ==========================================
  {
    id: 'template_gcp_hybrid_anthos_ai_hypercomputer',
    title: 'GCP Hybrid Anthos & AI Hypercomputer (Distributed Cloud + TPU/H100 + Vertex AI)',
    description:
      'Arquitetura híbrida e de supercomputação de IA no Google Cloud (us-central1) integrando Google Distributed Cloud na borda/datacenter, controle unificado Anthos, GKE Enterprise, AI Hypercomputer (GPU H100/TPU), Hyperdisk Extreme, BigQuery Feature Store e Vertex AI.',
    primaryProvider: 'gcp',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    containers: [
      {
        id: 'c_gcp_hyb_edge',
        name: 'On-Premises / Edge Datacenter (Distributed Cloud)',
        provider: 'gcp',
        type: 'on_premise',
        cidrBlock: '192.168.10.0/24',
        borderStyle: 'dashed',
        x: 40,
        y: 60,
        width: 310,
        height: 520,
        color: '#64748B'
      },
      {
        id: 'c_gcp_hyb_cloud',
        name: 'GCP Hybrid & AI Supercomputing Region (us-central1)',
        provider: 'gcp',
        type: 'region',
        cidrBlock: '10.80.0.0/16',
        borderStyle: 'solid',
        x: 390,
        y: 60,
        width: 810,
        height: 520,
        color: '#4285F4'
      }
    ],
    nodes: [
      {
        id: 'n_gcp_hyb_gdc',
        name: 'Google Distributed Cloud Edge',
        provider: 'gcp',
        category: 'compute',
        iconKey: 'gcp_distributedcloud',
        resourceType: 'google_edgenetwork_network',
        x: 115,
        y: 195,
        containerId: 'c_gcp_hyb_edge',
        specs: { count: 2, region: 'us-central1' }
      },
      {
        id: 'n_gcp_hyb_anthos_edge',
        name: 'Anthos Fleet Agent (Hybrid Mesh)',
        provider: 'gcp',
        category: 'container',
        iconKey: 'gcp_anthos',
        resourceType: 'google_gke_hub_membership',
        x: 115,
        y: 395,
        containerId: 'c_gcp_hyb_edge',
        specs: { count: 1, region: 'us-central1' }
      },
      {
        id: 'n_gcp_hyb_gke',
        name: 'GKE Enterprise Control Fleet',
        provider: 'gcp',
        category: 'container',
        iconKey: 'gcp_gke',
        resourceType: 'google_container_cluster',
        x: 455,
        y: 165,
        containerId: 'c_gcp_hyb_cloud',
        specs: { instanceType: 'n2-standard-8', count: 4, region: 'us-central1' }
      },
      {
        id: 'n_gcp_hyb_aihc',
        name: 'AI Hypercomputer (H100 / TPU Pod)',
        provider: 'gcp',
        category: 'compute',
        iconKey: 'gcp_aihypercomputer',
        resourceType: 'google_compute_instance_group',
        x: 725,
        y: 165,
        containerId: 'c_gcp_hyb_cloud',
        specs: { count: 8, acceleratorType: 'nvidia-h100-80gb', region: 'us-central1' }
      },
      {
        id: 'n_gcp_hyb_vertex',
        name: 'Vertex AI Model Registry & Serving',
        provider: 'gcp',
        category: 'ai',
        iconKey: 'gcp_vertexai',
        resourceType: 'google_vertex_ai_endpoint',
        x: 990,
        y: 165,
        containerId: 'c_gcp_hyb_cloud',
        specs: { count: 2, machineType: 'n1-standard-8', acceleratorType: 'NVIDIA_L4', region: 'us-central1' }
      },
      {
        id: 'n_gcp_hyb_hyperdisk',
        name: 'Hyperdisk Extreme (Checkpoints)',
        provider: 'gcp',
        category: 'storage',
        iconKey: 'gcp_hyperdisk',
        resourceType: 'google_compute_disk',
        x: 455,
        y: 395,
        containerId: 'c_gcp_hyb_cloud',
        specs: { storageGb: 4000, type: 'hyperdisk-extreme', region: 'us-central1' }
      },
      {
        id: 'n_gcp_hyb_gcs',
        name: 'Cloud Storage (Training Datasets)',
        provider: 'gcp',
        category: 'storage',
        iconKey: 'gcp_cloud_storage',
        resourceType: 'google_storage_bucket',
        x: 725,
        y: 395,
        containerId: 'c_gcp_hyb_cloud',
        specs: { count: 1, storageGb: 25000, region: 'us-central1' }
      },
      {
        id: 'n_gcp_hyb_bq',
        name: 'BigQuery Feature Store & Eval',
        provider: 'gcp',
        category: 'analytics',
        iconKey: 'gcp_bigquery',
        resourceType: 'google_bigquery_dataset',
        x: 990,
        y: 395,
        containerId: 'c_gcp_hyb_cloud',
        specs: { storageGb: 8000, region: 'us-central1' }
      }
    ],
    links: [
      { id: 'lg_hyb_1', from: 'n_gcp_hyb_gdc', to: 'n_gcp_hyb_anthos_edge', label: 'Local Workloads', style: 'solid', protocol: 'gRPC' },
      { id: 'lg_hyb_2', from: 'n_gcp_hyb_anthos_edge', to: 'n_gcp_hyb_gke', label: 'Cloud Interconnect / Fleet', style: 'solid', protocol: 'HTTPS' },
      { id: 'lg_hyb_3', from: 'n_gcp_hyb_gke', to: 'n_gcp_hyb_aihc', label: 'Kueue / JobSet', style: 'solid', protocol: 'gRPC' },
      { id: 'lg_hyb_4', from: 'n_gcp_hyb_aihc', to: 'n_gcp_hyb_vertex', label: 'Trained Weights', style: 'solid', protocol: 'HTTPS' },
      { id: 'lg_hyb_5', from: 'n_gcp_hyb_aihc', to: 'n_gcp_hyb_hyperdisk', label: 'High-IOPS Checkpoints', style: 'solid', protocol: 'TCP' },
      { id: 'lg_hyb_6', from: 'n_gcp_hyb_gcs', to: 'n_gcp_hyb_aihc', label: 'Parallel Data Load', style: 'solid', protocol: 'HTTPS' },
      { id: 'lg_hyb_7', from: 'n_gcp_hyb_bq', to: 'n_gcp_hyb_vertex', label: 'Features & Grounding', style: 'dashed', protocol: 'HTTPS' },
      { id: 'lg_hyb_8', from: 'n_gcp_hyb_vertex', to: 'n_gcp_hyb_gdc', label: 'Edge Model Sync', style: 'dashed', protocol: 'HTTPS' }
    ]
  }
];
