import { CloudIconDefinition } from '../types';

export const HUAWEI_ICONS: CloudIconDefinition[] = [
  {
    key: 'huawei_ecs',
    name: 'ECS (Elastic Cloud Server)',
    provider: 'huawei',
    category: 'compute',
    brandColor: '#CF0A2C',
    defaultResourceType: 'huaweicloud_compute_instance',
    defaultSpecs: {
      instanceType: 's6.xlarge.2',
      count: 2,
      storageGb: 100,
      region: 'sa-brazil-1',
      hoursPerMonth: 730
    },
    description: 'Huawei Cloud Elastic Cloud Server (ECS) — instâncias elásticas de computação de alto desempenho',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#CF0A2C" fill-opacity="0.12" stroke="#CF0A2C" stroke-width="2"/>
      <rect x="13" y="14" width="38" height="27" rx="4" fill="#CF0A2C" fill-opacity="0.16" stroke="#CF0A2C" stroke-width="2"/>
      <rect x="24" y="20" width="16" height="15" rx="2.5" fill="#CF0A2C"/>
      <rect x="28" y="24" width="8" height="7" rx="1" fill="#FFE4E6"/>
      <line x1="28" y1="17" x2="28" y2="20" stroke="#CF0A2C" stroke-width="2" stroke-linecap="round"/>
      <line x1="36" y1="17" x2="36" y2="20" stroke="#CF0A2C" stroke-width="2" stroke-linecap="round"/>
      <line x1="28" y1="35" x2="28" y2="38" stroke="#CF0A2C" stroke-width="2" stroke-linecap="round"/>
      <line x1="36" y1="35" x2="36" y2="38" stroke="#CF0A2C" stroke-width="2" stroke-linecap="round"/>
      <rect x="19" y="45" width="26" height="5.5" rx="2.75" fill="#CF0A2C"/>
      <circle cx="24.5" cy="47.75" r="1.3" fill="#34D399"/>
      <line x1="29.5" y1="47.75" x2="40" y2="47.75" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/>
    </svg>`
  },
  {
    key: 'huawei_cce',
    name: 'CCE (Cloud Container Engine)',
    provider: 'huawei',
    category: 'container',
    brandColor: '#CF0A2C',
    defaultResourceType: 'huaweicloud_cce_cluster',
    defaultSpecs: {
      instanceType: 'cce.s2.small',
      count: 3,
      region: 'sa-brazil-1',
      clusterVersion: 'v1.30',
      hoursPerMonth: 730
    },
    description: 'Huawei Cloud CCE — cluster Kubernetes gerenciado enterprise de alta disponibilidade',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#CF0A2C" fill-opacity="0.12" stroke="#CF0A2C" stroke-width="2"/>
      <polygon points="32,11 49,20 52,38 41,52 23,52 12,38 15,20" fill="#CF0A2C" fill-opacity="0.16" stroke="#CF0A2C" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="32" cy="32" r="9.5" stroke="#CF0A2C" stroke-width="2.2" fill="#CF0A2C" fill-opacity="0.22"/>
      <circle cx="32" cy="32" r="4" fill="#CF0A2C"/>
      <line x1="32" y1="15" x2="32" y2="22.5" stroke="#CF0A2C" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="46" y1="24" x2="40" y2="28" stroke="#CF0A2C" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="44" y1="43" x2="39" y2="38" stroke="#CF0A2C" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="20" y1="43" x2="25" y2="38" stroke="#CF0A2C" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="18" y1="24" x2="24" y2="28" stroke="#CF0A2C" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`
  },
  {
    key: 'huawei_functiongraph',
    name: 'FunctionGraph (Serverless)',
    provider: 'huawei',
    category: 'compute',
    brandColor: '#CF0A2C',
    defaultResourceType: 'huaweicloud_fgs_function',
    defaultSpecs: {
      count: 1,
      runtime: 'Node.js20.15',
      memoryMb: 512,
      region: 'sa-brazil-1'
    },
    description: 'Huawei Cloud FunctionGraph — execução serverless orientada a eventos com escalonamento em milissegundos',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#CF0A2C" fill-opacity="0.12" stroke="#CF0A2C" stroke-width="2"/>
      <path d="M36 12L18 35H31L27 52L46 28H33L36 12Z" fill="#CF0A2C" fill-opacity="0.22" stroke="#CF0A2C" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="48" cy="18" r="3" fill="#CF0A2C"/>
      <circle cx="16" cy="47" r="3" fill="#FB7185"/>
    </svg>`
  },
  {
    key: 'huawei_obs',
    name: 'OBS (Object Storage)',
    provider: 'huawei',
    category: 'storage',
    brandColor: '#CF0A2C',
    defaultResourceType: 'huaweicloud_obs_bucket',
    defaultSpecs: {
      count: 1,
      storageGb: 1000,
      transferGb: 200,
      region: 'sa-brazil-1'
    },
    description: 'Huawei Cloud OBS — armazenamento de objetos compatível com S3, replicação cross-region e durabilidade 11 noves',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#CF0A2C" fill-opacity="0.12" stroke="#CF0A2C" stroke-width="2"/>
      <ellipse cx="32" cy="19" rx="16" ry="5.5" fill="#FDA4AF" fill-opacity="0.55" stroke="#CF0A2C" stroke-width="2.2"/>
      <path d="M16 19L20 46C20 49.5 25.4 52 32 52C38.6 52 44 49.5 44 46L48 19" fill="#CF0A2C" fill-opacity="0.18" stroke="#CF0A2C" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="24" y="30" width="6.5" height="6.5" rx="1.5" fill="#CF0A2C"/>
      <rect x="33.5" y="30" width="6.5" height="6.5" rx="1.5" fill="#9F1239"/>
      <rect x="28.75" y="39" width="6.5" height="6.5" rx="1.5" fill="#FB7185"/>
    </svg>`
  },
  {
    key: 'huawei_evs',
    name: 'EVS (Block Storage)',
    provider: 'huawei',
    category: 'storage',
    brandColor: '#CF0A2C',
    defaultResourceType: 'huaweicloud_evs_volume',
    defaultSpecs: {
      count: 1,
      storageGb: 300,
      volumeType: 'GPSSD',
      region: 'sa-brazil-1'
    },
    description: 'Huawei Cloud Elastic Volume Service (EVS) — discos SSD/Ultra-High I/O acopláveis a ECS e CCE',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#CF0A2C" fill-opacity="0.12" stroke="#CF0A2C" stroke-width="2"/>
      <path d="M32 12L49 21V43L32 52L15 43V21L32 12Z" fill="#CF0A2C" fill-opacity="0.16" stroke="#CF0A2C" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M32 12L49 21L32 30L15 21L32 12Z" fill="#FB7185" fill-opacity="0.45" stroke="#CF0A2C" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M32 30V52" stroke="#CF0A2C" stroke-width="2"/>
      <path d="M15 32L32 41L49 32" stroke="#CF0A2C" stroke-width="1.8" stroke-dasharray="3 2"/>
    </svg>`
  },
  {
    key: 'huawei_rds',
    name: 'RDS (Relational DB)',
    provider: 'huawei',
    category: 'database',
    brandColor: '#CF0A2C',
    defaultResourceType: 'huaweicloud_rds_instance',
    defaultSpecs: {
      instanceType: 'rds.pg.n1.large.2',
      engine: 'PostgreSQL',
      count: 1,
      storageGb: 200,
      region: 'sa-brazil-1',
      hoursPerMonth: 730
    },
    description: 'Huawei Cloud RDS — bancos relacionais gerenciados (PostgreSQL, MySQL, SQL Server) com HA Multi-AZ',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#CF0A2C" fill-opacity="0.12" stroke="#CF0A2C" stroke-width="2"/>
      <ellipse cx="32" cy="18" rx="16" ry="6" fill="#FDA4AF" fill-opacity="0.5" stroke="#CF0A2C" stroke-width="2.2"/>
      <path d="M16 18V46C16 49.3 23.2 52 32 52C40.8 52 48 49.3 48 46V18" fill="#CF0A2C" fill-opacity="0.16" stroke="#CF0A2C" stroke-width="2.2"/>
      <path d="M16 28C16 31.3 23.2 34 32 34C40.8 34 48 31.3 48 28" stroke="#CF0A2C" stroke-width="2"/>
      <path d="M16 38C16 41.3 23.2 44 32 44C40.8 44 48 41.3 48 38" stroke="#CF0A2C" stroke-width="2"/>
      <circle cx="24" cy="44" r="1.8" fill="#34D399"/>
    </svg>`
  },
  {
    key: 'huawei_gaussdb',
    name: 'GaussDB (Distributed DB)',
    provider: 'huawei',
    category: 'database',
    brandColor: '#CF0A2C',
    defaultResourceType: 'huaweicloud_gaussdb_mysql_instance',
    defaultSpecs: {
      instanceType: 'gaussdb.mysql.4xlarge.x86.4',
      engine: 'GaussDB',
      count: 2,
      storageGb: 500,
      region: 'sa-brazil-1',
      hoursPerMonth: 730
    },
    description: 'Huawei Cloud GaussDB — banco de dados distribuído cloud-native com RPO zero e alta escalabilidade',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#CF0A2C" fill-opacity="0.12" stroke="#CF0A2C" stroke-width="2"/>
      <ellipse cx="26" cy="21" rx="12" ry="4.5" fill="#FDA4AF" fill-opacity="0.55" stroke="#CF0A2C" stroke-width="2"/>
      <path d="M14 21V43C14 45.5 19.4 47.5 26 47.5C32.6 47.5 38 45.5 38 43V21" fill="#CF0A2C" fill-opacity="0.18" stroke="#CF0A2C" stroke-width="2"/>
      <ellipse cx="42" cy="26" rx="9" ry="3.5" fill="#CF0A2C" stroke="#FFFFFF" stroke-width="1.4"/>
      <path d="M33 26V44C33 46 37 47.5 42 47.5C47 47.5 51 46 51 44V26" fill="#CF0A2C" fill-opacity="0.85" stroke="#9F1239" stroke-width="1.8"/>
      <path d="M33 35C33 37 37 38.5 42 38.5C47 38.5 51 37 51 35" stroke="#FFE4E6" stroke-width="1.5"/>
    </svg>`
  },
  {
    key: 'huawei_dcs',
    name: 'DCS (Redis Cache)',
    provider: 'huawei',
    category: 'database',
    brandColor: '#CF0A2C',
    defaultResourceType: 'huaweicloud_dcs_instance',
    defaultSpecs: {
      instanceType: 'redis.ha.xu1.large.r2.4',
      engine: 'Redis 7.0',
      count: 1,
      region: 'sa-brazil-1',
      hoursPerMonth: 730
    },
    description: 'Huawei Cloud Distributed Cache Service (DCS) — cache in-memory Redis/Memcached de baixa latência',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#CF0A2C" fill-opacity="0.12" stroke="#CF0A2C" stroke-width="2"/>
      <path d="M32 14L50 23L32 32L14 23L32 14Z" fill="#CF0A2C" fill-opacity="0.85"/>
      <path d="M14 32L32 41L50 32" stroke="#CF0A2C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M14 41L32 50L50 41" stroke="#E11D48" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  },
  {
    key: 'huawei_vpc',
    name: 'VPC (Virtual Private Cloud)',
    provider: 'huawei',
    category: 'networking',
    brandColor: '#CF0A2C',
    defaultResourceType: 'huaweicloud_vpc',
    defaultSpecs: {
      count: 1,
      region: 'sa-brazil-1',
      cidrBlock: '10.20.0.0/16'
    },
    description: 'Huawei Cloud VPC — rede virtual isolada com sub-redes, NAT Gateway, VPC Peering e Direct Connect',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#CF0A2C" fill-opacity="0.12" stroke="#CF0A2C" stroke-width="2"/>
      <path d="M20 44H45C50 44 53 40.5 53 36C53 31.8 49.9 28.4 45.8 28C44.5 21.5 38.8 17 32 17C26.2 17 21.3 20.6 19.5 25.8C14.7 26.5 11 30.5 11 35.5C11 40.2 15 44 20 44Z" fill="#CF0A2C" fill-opacity="0.18" stroke="#CF0A2C" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="23" y1="35" x2="32" y2="27" stroke="#9F1239" stroke-width="2"/>
      <line x1="41" y1="35" x2="32" y2="27" stroke="#9F1239" stroke-width="2"/>
      <line x1="23" y1="35" x2="41" y2="35" stroke="#9F1239" stroke-width="2"/>
      <circle cx="32" cy="27" r="3.4" fill="#CF0A2C"/>
      <circle cx="23" cy="35" r="3.4" fill="#9F1239"/>
      <circle cx="41" cy="35" r="3.4" fill="#FB7185"/>
    </svg>`
  },
  {
    key: 'huawei_elb',
    name: 'ELB (Elastic Load Balance)',
    provider: 'huawei',
    category: 'networking',
    brandColor: '#CF0A2C',
    defaultResourceType: 'huaweicloud_elb_loadbalancer',
    defaultSpecs: {
      count: 1,
      region: 'sa-brazil-1',
      isPublic: true,
      hoursPerMonth: 730
    },
    description: 'Huawei Cloud ELB — balanceamento de carga L4/L7 de alta vazão com health checks automáticos',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#CF0A2C" fill-opacity="0.12" stroke="#CF0A2C" stroke-width="2"/>
      <circle cx="17" cy="32" r="5" fill="#CF0A2C"/>
      <circle cx="47" cy="18" r="4.5" fill="#FB7185" stroke="#CF0A2C" stroke-width="1.8"/>
      <circle cx="47" cy="32" r="4.5" fill="#CF0A2C"/>
      <circle cx="47" cy="46" r="4.5" fill="#FB7185" stroke="#CF0A2C" stroke-width="1.8"/>
      <path d="M22 32H42M21 29L42.5 19.5M21 35L42.5 44.5" stroke="#CF0A2C" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`
  },
  {
    key: 'huawei_waf',
    name: 'WAF (Web App Firewall)',
    provider: 'huawei',
    category: 'security',
    brandColor: '#CF0A2C',
    defaultResourceType: 'huaweicloud_waf_dedicated_instance',
    defaultSpecs: {
      count: 1,
      region: 'sa-brazil-1',
      hoursPerMonth: 730
    },
    description: 'Huawei Cloud WAF — proteção contra OWASP Top 10, bots, SQLi, XSS e ataques DDoS em camada de aplicação',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#CF0A2C" fill-opacity="0.12" stroke="#CF0A2C" stroke-width="2"/>
      <path d="M32 12L49 19V31C49 42 41.5 49.5 32 53C22.5 49.5 15 42 15 31V19L32 12Z" fill="#CF0A2C" fill-opacity="0.2" stroke="#CF0A2C" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M25 32L30 37L40 26" stroke="#CF0A2C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  },
  {
    key: 'huawei_cdn',
    name: 'Huawei Cloud CDN',
    provider: 'huawei',
    category: 'networking',
    brandColor: '#CF0A2C',
    defaultResourceType: 'huaweicloud_cdn_domain',
    defaultSpecs: {
      count: 1,
      transferGb: 500,
      region: 'global-edge'
    },
    description: 'Huawei Cloud CDN — aceleração global de conteúdo com milhares de nós de borda',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#CF0A2C" fill-opacity="0.12" stroke="#CF0A2C" stroke-width="2"/>
      <circle cx="32" cy="32" r="17" stroke="#CF0A2C" stroke-width="2.2" fill="#CF0A2C" fill-opacity="0.12"/>
      <ellipse cx="32" cy="32" rx="8" ry="17" stroke="#CF0A2C" stroke-width="1.8"/>
      <line x1="15" y1="32" x2="49" y2="32" stroke="#CF0A2C" stroke-width="1.8"/>
      <circle cx="32" cy="32" r="3.2" fill="#CF0A2C"/>
    </svg>`
  },
  {
    key: 'huawei_modelarts',
    name: 'ModelArts (AI / Pangu)',
    provider: 'huawei',
    category: 'ai',
    brandColor: '#CF0A2C',
    defaultResourceType: 'huaweicloud_modelarts_workspace',
    defaultSpecs: {
      instanceType: 'modelarts.p3.large.2',
      count: 1,
      region: 'sa-brazil-1',
      hoursPerMonth: 730
    },
    description: 'Huawei Cloud ModelArts — plataforma completa de Machine Learning, LLMs Pangu e treinamento distribuído',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#CF0A2C" fill-opacity="0.12" stroke="#CF0A2C" stroke-width="2"/>
      <circle cx="32" cy="32" r="7" fill="#CF0A2C"/>
      <circle cx="17" cy="20" r="4" fill="#FB7185"/>
      <circle cx="47" cy="20" r="4" fill="#FB7185"/>
      <circle cx="17" cy="44" r="4" fill="#FB7185"/>
      <circle cx="47" cy="44" r="4" fill="#FB7185"/>
      <path d="M20 22.5L26.5 27.5M44 22.5L37.5 27.5M20 41.5L26.5 36.5M44 41.5L37.5 36.5" stroke="#CF0A2C" stroke-width="2"/>
    </svg>`
  },
  {
    key: 'huawei_dws',
    name: 'GaussDB(DWS) Analytics',
    provider: 'huawei',
    category: 'analytics',
    brandColor: '#CF0A2C',
    defaultResourceType: 'huaweicloud_dws_cluster',
    defaultSpecs: {
      instanceType: 'dws2.m6.4xlarge.8',
      count: 3,
      storageGb: 1000,
      region: 'sa-brazil-1',
      hoursPerMonth: 730
    },
    description: 'Huawei Cloud GaussDB(DWS) — Data Warehouse MPP em escala petabyte para BI e Big Data',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#CF0A2C" fill-opacity="0.12" stroke="#CF0A2C" stroke-width="2"/>
      <rect x="16" y="34" width="7" height="15" rx="2" fill="#FB7185"/>
      <rect x="28.5" y="25" width="7" height="24" rx="2" fill="#E11D48"/>
      <rect x="41" y="16" width="7" height="33" rx="2" fill="#CF0A2C"/>
      <line x1="13" y1="51" x2="51" y2="51" stroke="#CF0A2C" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  }
];
