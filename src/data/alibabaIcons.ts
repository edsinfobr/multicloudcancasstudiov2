import { CloudIconDefinition } from '../types';

export const ALIBABA_ICONS: CloudIconDefinition[] = [
  {
    key: 'alibaba_ecs',
    name: 'ECS (Elastic Compute)',
    provider: 'alibaba',
    category: 'compute',
    brandColor: '#FF6A00',
    defaultResourceType: 'alicloud_instance',
    defaultSpecs: {
      instanceType: 'ecs.g7.xlarge',
      count: 2,
      storageGb: 100,
      region: 'ap-southeast-1',
      hoursPerMonth: 730
    },
    description: 'Alibaba Cloud Elastic Compute Service (ECS) — servidores virtuais elásticos com arquitetura Shenlong',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#FF6A00" fill-opacity="0.12" stroke="#FF6A00" stroke-width="2"/>
      <rect x="13" y="14" width="38" height="27" rx="4" fill="#FF6A00" fill-opacity="0.16" stroke="#FF6A00" stroke-width="2"/>
      <rect x="24" y="20" width="16" height="15" rx="2.5" fill="#FF6A00"/>
      <rect x="28" y="24" width="8" height="7" rx="1" fill="#FFF7ED"/>
      <line x1="28" y1="17" x2="28" y2="20" stroke="#FF6A00" stroke-width="2" stroke-linecap="round"/>
      <line x1="36" y1="17" x2="36" y2="20" stroke="#FF6A00" stroke-width="2" stroke-linecap="round"/>
      <line x1="28" y1="35" x2="28" y2="38" stroke="#FF6A00" stroke-width="2" stroke-linecap="round"/>
      <line x1="36" y1="35" x2="36" y2="38" stroke="#FF6A00" stroke-width="2" stroke-linecap="round"/>
      <rect x="19" y="45" width="26" height="5.5" rx="2.75" fill="#FF6A00"/>
      <circle cx="24.5" cy="47.75" r="1.3" fill="#34D399"/>
      <line x1="29.5" y1="47.75" x2="40" y2="47.75" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/>
    </svg>`
  },
  {
    key: 'alibaba_ack',
    name: 'ACK (Kubernetes)',
    provider: 'alibaba',
    category: 'container',
    brandColor: '#FF6A00',
    defaultResourceType: 'alicloud_cs_managed_kubernetes',
    defaultSpecs: {
      instanceType: 'ecs.c7.xlarge',
      count: 3,
      region: 'ap-southeast-1',
      clusterVersion: '1.30.1-aliyun.1',
      hoursPerMonth: 730
    },
    description: 'Alibaba Cloud Container Service for Kubernetes (ACK) — orquestração Kubernetes gerenciada em larga escala',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#FF6A00" fill-opacity="0.12" stroke="#FF6A00" stroke-width="2"/>
      <polygon points="32,11 49,20 52,38 41,52 23,52 12,38 15,20" fill="#FF6A00" fill-opacity="0.16" stroke="#FF6A00" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="32" cy="32" r="9.5" stroke="#FF6A00" stroke-width="2.2" fill="#FF6A00" fill-opacity="0.22"/>
      <circle cx="32" cy="32" r="4" fill="#FF6A00"/>
      <line x1="32" y1="15" x2="32" y2="22.5" stroke="#FF6A00" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="46" y1="24" x2="40" y2="28" stroke="#FF6A00" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="44" y1="43" x2="39" y2="38" stroke="#FF6A00" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="20" y1="43" x2="25" y2="38" stroke="#FF6A00" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="18" y1="24" x2="24" y2="28" stroke="#FF6A00" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`
  },
  {
    key: 'alibaba_fc',
    name: 'Function Compute (FC)',
    provider: 'alibaba',
    category: 'compute',
    brandColor: '#FF6A00',
    defaultResourceType: 'alicloud_fc_function',
    defaultSpecs: {
      count: 1,
      runtime: 'nodejs20',
      memoryMb: 512,
      region: 'ap-southeast-1'
    },
    description: 'Alibaba Cloud Function Compute — computação serverless orientada a eventos com cobrança por milissegundo',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#FF6A00" fill-opacity="0.12" stroke="#FF6A00" stroke-width="2"/>
      <path d="M36 12L18 35H31L27 52L46 28H33L36 12Z" fill="#FF6A00" fill-opacity="0.22" stroke="#FF6A00" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="48" cy="18" r="3" fill="#FF6A00"/>
      <circle cx="16" cy="47" r="3" fill="#FDBA74"/>
    </svg>`
  },
  {
    key: 'alibaba_oss',
    name: 'OSS (Object Storage)',
    provider: 'alibaba',
    category: 'storage',
    brandColor: '#FF6A00',
    defaultResourceType: 'alicloud_oss_bucket',
    defaultSpecs: {
      count: 1,
      storageGb: 1000,
      transferGb: 200,
      region: 'ap-southeast-1'
    },
    description: 'Alibaba Cloud Object Storage Service (OSS) — armazenamento de objetos global com replicação cross-region',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#FF6A00" fill-opacity="0.12" stroke="#FF6A00" stroke-width="2"/>
      <ellipse cx="32" cy="19" rx="16" ry="5.5" fill="#FED7AA" fill-opacity="0.6" stroke="#FF6A00" stroke-width="2.2"/>
      <path d="M16 19L20 46C20 49.5 25.4 52 32 52C38.6 52 44 49.5 44 46L48 19" fill="#FF6A00" fill-opacity="0.18" stroke="#FF6A00" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="24" y="30" width="6.5" height="6.5" rx="1.5" fill="#FF6A00"/>
      <rect x="33.5" y="30" width="6.5" height="6.5" rx="1.5" fill="#C2410C"/>
      <rect x="28.75" y="39" width="6.5" height="6.5" rx="1.5" fill="#FB923C"/>
    </svg>`
  },
  {
    key: 'alibaba_nas',
    name: 'NAS / EBS Storage',
    provider: 'alibaba',
    category: 'storage',
    brandColor: '#FF6A00',
    defaultResourceType: 'alicloud_nas_file_system',
    defaultSpecs: {
      count: 1,
      storageGb: 400,
      volumeType: 'Performance',
      region: 'ap-southeast-1'
    },
    description: 'Alibaba Cloud File Storage NAS & ESSD — armazenamento compartilhado de alta taxa de transferência',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#FF6A00" fill-opacity="0.12" stroke="#FF6A00" stroke-width="2"/>
      <path d="M32 12L49 21V43L32 52L15 43V21L32 12Z" fill="#FF6A00" fill-opacity="0.16" stroke="#FF6A00" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M32 12L49 21L32 30L15 21L32 12Z" fill="#FB923C" fill-opacity="0.45" stroke="#FF6A00" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M32 30V52" stroke="#FF6A00" stroke-width="2"/>
      <path d="M15 32L32 41L49 32" stroke="#FF6A00" stroke-width="1.8" stroke-dasharray="3 2"/>
    </svg>`
  },
  {
    key: 'alibaba_rds',
    name: 'ApsaraDB RDS',
    provider: 'alibaba',
    category: 'database',
    brandColor: '#FF6A00',
    defaultResourceType: 'alicloud_db_instance',
    defaultSpecs: {
      instanceType: 'pg.n2.2c.2m',
      engine: 'PostgreSQL',
      count: 1,
      storageGb: 200,
      region: 'ap-southeast-1',
      hoursPerMonth: 730
    },
    description: 'Alibaba Cloud ApsaraDB RDS — bancos relacionais gerenciados (MySQL, PostgreSQL, SQL Server) com HA',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#FF6A00" fill-opacity="0.12" stroke="#FF6A00" stroke-width="2"/>
      <ellipse cx="32" cy="18" rx="16" ry="6" fill="#FED7AA" fill-opacity="0.6" stroke="#FF6A00" stroke-width="2.2"/>
      <path d="M16 18V46C16 49.3 23.2 52 32 52C40.8 52 48 49.3 48 46V18" fill="#FF6A00" fill-opacity="0.16" stroke="#FF6A00" stroke-width="2.2"/>
      <path d="M16 28C16 31.3 23.2 34 32 34C40.8 34 48 31.3 48 28" stroke="#FF6A00" stroke-width="2"/>
      <path d="M16 38C16 41.3 23.2 44 32 44C40.8 44 48 41.3 48 38" stroke="#FF6A00" stroke-width="2"/>
      <circle cx="24" cy="44" r="1.8" fill="#34D399"/>
    </svg>`
  },
  {
    key: 'alibaba_polardb',
    name: 'PolarDB (Cloud-Native)',
    provider: 'alibaba',
    category: 'database',
    brandColor: '#FF6A00',
    defaultResourceType: 'alicloud_polardb_cluster',
    defaultSpecs: {
      instanceType: 'polar.mysql.x4.large',
      engine: 'PolarDB MySQL',
      count: 2,
      storageGb: 500,
      region: 'ap-southeast-1',
      hoursPerMonth: 730
    },
    description: 'Alibaba Cloud PolarDB — banco de dados cloud-native com armazenamento desacoplado e Global Database Network',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#FF6A00" fill-opacity="0.12" stroke="#FF6A00" stroke-width="2"/>
      <ellipse cx="26" cy="21" rx="12" ry="4.5" fill="#FED7AA" fill-opacity="0.6" stroke="#FF6A00" stroke-width="2"/>
      <path d="M14 21V43C14 45.5 19.4 47.5 26 47.5C32.6 47.5 38 45.5 38 43V21" fill="#FF6A00" fill-opacity="0.18" stroke="#FF6A00" stroke-width="2"/>
      <ellipse cx="42" cy="26" rx="9" ry="3.5" fill="#FF6A00" stroke="#FFFFFF" stroke-width="1.4"/>
      <path d="M33 26V44C33 46 37 47.5 42 47.5C47 47.5 51 46 51 44V26" fill="#FF6A00" fill-opacity="0.88" stroke="#C2410C" stroke-width="1.8"/>
      <path d="M33 35C33 37 37 38.5 42 38.5C47 38.5 51 37 51 35" stroke="#FFF7ED" stroke-width="1.5"/>
    </svg>`
  },
  {
    key: 'alibaba_redis',
    name: 'Tair (Redis Cache)',
    provider: 'alibaba',
    category: 'database',
    brandColor: '#FF6A00',
    defaultResourceType: 'alicloud_kvstore_instance',
    defaultSpecs: {
      instanceType: 'redis.master.large.default',
      engine: 'Tair / Redis 7.0',
      count: 1,
      region: 'ap-southeast-1',
      hoursPerMonth: 730
    },
    description: 'Alibaba Cloud Tair (ApsaraDB for Redis) — banco in-memory de altíssima vazão com persistência e cluster',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#FF6A00" fill-opacity="0.12" stroke="#FF6A00" stroke-width="2"/>
      <path d="M32 14L50 23L32 32L14 23L32 14Z" fill="#FF6A00" fill-opacity="0.88"/>
      <path d="M14 32L32 41L50 32" stroke="#FF6A00" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M14 41L32 50L50 41" stroke="#EA580C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  },
  {
    key: 'alibaba_vpc',
    name: 'VPC (Virtual Private Cloud)',
    provider: 'alibaba',
    category: 'networking',
    brandColor: '#FF6A00',
    defaultResourceType: 'alicloud_vpc',
    defaultSpecs: {
      count: 1,
      region: 'ap-southeast-1',
      cidrBlock: '10.30.0.0/16'
    },
    description: 'Alibaba Cloud VPC — rede virtual privada com VSwitches, Cloud Enterprise Network (CEN) e NAT Gateway',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#FF6A00" fill-opacity="0.12" stroke="#FF6A00" stroke-width="2"/>
      <path d="M20 44H45C50 44 53 40.5 53 36C53 31.8 49.9 28.4 45.8 28C44.5 21.5 38.8 17 32 17C26.2 17 21.3 20.6 19.5 25.8C14.7 26.5 11 30.5 11 35.5C11 40.2 15 44 20 44Z" fill="#FF6A00" fill-opacity="0.18" stroke="#FF6A00" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="23" y1="35" x2="32" y2="27" stroke="#C2410C" stroke-width="2"/>
      <line x1="41" y1="35" x2="32" y2="27" stroke="#C2410C" stroke-width="2"/>
      <line x1="23" y1="35" x2="41" y2="35" stroke="#C2410C" stroke-width="2"/>
      <circle cx="32" cy="27" r="3.4" fill="#FF6A00"/>
      <circle cx="23" cy="35" r="3.4" fill="#C2410C"/>
      <circle cx="41" cy="35" r="3.4" fill="#FB923C"/>
    </svg>`
  },
  {
    key: 'alibaba_slb',
    name: 'ALB / SLB Load Balancer',
    provider: 'alibaba',
    category: 'networking',
    brandColor: '#FF6A00',
    defaultResourceType: 'alicloud_alb_load_balancer',
    defaultSpecs: {
      count: 1,
      region: 'ap-southeast-1',
      isPublic: true,
      hoursPerMonth: 730
    },
    description: 'Alibaba Cloud Application & Server Load Balancer (ALB/SLB) — roteamento L4/L7 elástico multi-zona',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#FF6A00" fill-opacity="0.12" stroke="#FF6A00" stroke-width="2"/>
      <circle cx="17" cy="32" r="5" fill="#FF6A00"/>
      <circle cx="47" cy="18" r="4.5" fill="#FB923C" stroke="#FF6A00" stroke-width="1.8"/>
      <circle cx="47" cy="32" r="4.5" fill="#FF6A00"/>
      <circle cx="47" cy="46" r="4.5" fill="#FB923C" stroke="#FF6A00" stroke-width="1.8"/>
      <path d="M22 32H42M21 29L42.5 19.5M21 35L42.5 44.5" stroke="#FF6A00" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`
  },
  {
    key: 'alibaba_waf',
    name: 'WAF (Web App Firewall)',
    provider: 'alibaba',
    category: 'security',
    brandColor: '#FF6A00',
    defaultResourceType: 'alicloud_wafv3_instance',
    defaultSpecs: {
      count: 1,
      region: 'ap-southeast-1',
      hoursPerMonth: 730
    },
    description: 'Alibaba Cloud WAF 3.0 — firewall de aplicação web com inteligência contra bots, API abuse e DDoS',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#FF6A00" fill-opacity="0.12" stroke="#FF6A00" stroke-width="2"/>
      <path d="M32 12L49 19V31C49 42 41.5 49.5 32 53C22.5 49.5 15 42 15 31V19L32 12Z" fill="#FF6A00" fill-opacity="0.2" stroke="#FF6A00" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M25 32L30 37L40 26" stroke="#FF6A00" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  },
  {
    key: 'alibaba_cdn',
    name: 'Alibaba Cloud CDN',
    provider: 'alibaba',
    category: 'networking',
    brandColor: '#FF6A00',
    defaultResourceType: 'alicloud_cdn_domain_new',
    defaultSpecs: {
      count: 1,
      transferGb: 500,
      region: 'global-edge'
    },
    description: 'Alibaba Cloud CDN / ESA — rede global de distribuição de conteúdo e Edge Security Acceleration',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#FF6A00" fill-opacity="0.12" stroke="#FF6A00" stroke-width="2"/>
      <circle cx="32" cy="32" r="17" stroke="#FF6A00" stroke-width="2.2" fill="#FF6A00" fill-opacity="0.12"/>
      <ellipse cx="32" cy="32" rx="8" ry="17" stroke="#FF6A00" stroke-width="1.8"/>
      <line x1="15" y1="32" x2="49" y2="32" stroke="#FF6A00" stroke-width="1.8"/>
      <circle cx="32" cy="32" r="3.2" fill="#FF6A00"/>
    </svg>`
  },
  {
    key: 'alibaba_pai',
    name: 'PAI (Platform for AI / Qwen)',
    provider: 'alibaba',
    category: 'ai',
    brandColor: '#FF6A00',
    defaultResourceType: 'alicloud_pai_workspace_workspace',
    defaultSpecs: {
      instanceType: 'ecs.gn7i-c8g1.2xlarge',
      count: 1,
      region: 'ap-southeast-1',
      hoursPerMonth: 730
    },
    description: 'Alibaba Cloud PAI & Model Studio (Qwen) — treinamento, fine-tuning e inferência de LLMs em GPU',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#FF6A00" fill-opacity="0.12" stroke="#FF6A00" stroke-width="2"/>
      <circle cx="32" cy="32" r="7" fill="#FF6A00"/>
      <circle cx="17" cy="20" r="4" fill="#FB923C"/>
      <circle cx="47" cy="20" r="4" fill="#FB923C"/>
      <circle cx="17" cy="44" r="4" fill="#FB923C"/>
      <circle cx="47" cy="44" r="4" fill="#FB923C"/>
      <path d="M20 22.5L26.5 27.5M44 22.5L37.5 27.5M20 41.5L26.5 36.5M44 41.5L37.5 36.5" stroke="#FF6A00" stroke-width="2"/>
    </svg>`
  },
  {
    key: 'alibaba_maxcompute',
    name: 'MaxCompute / AnalyticDB',
    provider: 'alibaba',
    category: 'analytics',
    brandColor: '#FF6A00',
    defaultResourceType: 'alicloud_maxcompute_project',
    defaultSpecs: {
      count: 1,
      storageGb: 2000,
      region: 'ap-southeast-1'
    },
    description: 'Alibaba Cloud MaxCompute — plataforma serverless de Data Warehouse e analytics em escala exabyte',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#FF6A00" fill-opacity="0.12" stroke="#FF6A00" stroke-width="2"/>
      <rect x="16" y="34" width="7" height="15" rx="2" fill="#FDBA74"/>
      <rect x="28.5" y="25" width="7" height="24" rx="2" fill="#FB923C"/>
      <rect x="41" y="16" width="7" height="33" rx="2" fill="#FF6A00"/>
      <line x1="13" y1="51" x2="51" y2="51" stroke="#FF6A00" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  }
];
