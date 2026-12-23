import { DiagramState } from '../types';

export const HUAWEI_ALIBABA_TEMPLATES: DiagramState[] = [
  // ==========================================
  // 1. HUAWEI CLOUD MICROSERVICES (CCE + ELB + GAUSSDB + DCS + OBS)
  // ==========================================
  {
    id: 'template_huawei_cce_microservices',
    title: 'Huawei Cloud Enterprise Microservices (CCE + WAF + GaussDB + DCS)',
    description:
      'Arquitetura de microsserviços em produção na Huawei Cloud São Paulo (sa-brazil-1) com proteção de borda CDN + WAF, Elastic Load Balance (ELB), cluster Kubernetes CCE, cache Redis DCS, banco distribuído GaussDB e Object Storage OBS.',
    primaryProvider: 'huawei',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    containers: [
      {
        id: 'c_hw_region',
        name: 'Huawei Cloud Region (sa-brazil-1)',
        provider: 'huawei',
        type: 'region',
        borderStyle: 'solid',
        x: 40,
        y: 40,
        width: 1100,
        height: 600,
        color: '#CF0A2C'
      },
      {
        id: 'c_hw_vpc',
        name: 'Huawei Cloud VPC',
        provider: 'huawei',
        type: 'vpc',
        cidrBlock: '10.20.0.0/16',
        borderStyle: 'dashed',
        x: 245,
        y: 95,
        width: 865,
        height: 515,
        color: '#CF0A2C'
      },
      {
        id: 'c_hw_pub',
        name: 'Public Subnet',
        provider: 'huawei',
        type: 'subnet',
        cidrBlock: '10.20.1.0/24',
        isPublicSubnet: true,
        borderStyle: 'dashed',
        x: 275,
        y: 165,
        width: 260,
        height: 415,
        color: '#FB7185'
      },
      {
        id: 'c_hw_priv',
        name: 'Private Subnet',
        provider: 'huawei',
        type: 'subnet',
        cidrBlock: '10.20.2.0/24',
        isPublicSubnet: false,
        borderStyle: 'dashed',
        x: 560,
        y: 165,
        width: 520,
        height: 415,
        color: '#10B981'
      }
    ],
    nodes: [
      {
        id: 'n_hw_cdn',
        name: 'Huawei Cloud CDN',
        provider: 'huawei',
        category: 'networking',
        iconKey: 'huawei_cdn',
        resourceType: 'huaweicloud_cdn_domain',
        x: 80,
        y: 230,
        containerId: 'c_hw_region',
        specs: { count: 1, transferGb: 500, region: 'global-edge' }
      },
      {
        id: 'n_hw_obs',
        name: 'OBS Object Storage',
        provider: 'huawei',
        category: 'storage',
        iconKey: 'huawei_obs',
        resourceType: 'huaweicloud_obs_bucket',
        x: 80,
        y: 410,
        containerId: 'c_hw_region',
        specs: { count: 1, storageGb: 1000, region: 'sa-brazil-1' }
      },
      {
        id: 'n_hw_waf',
        name: 'Huawei Cloud WAF',
        provider: 'huawei',
        category: 'security',
        iconKey: 'huawei_waf',
        resourceType: 'huaweicloud_waf_dedicated_instance',
        x: 345,
        y: 230,
        containerId: 'c_hw_pub',
        specs: { count: 1, region: 'sa-brazil-1' }
      },
      {
        id: 'n_hw_elb',
        name: 'Elastic Load Balance (ELB)',
        provider: 'huawei',
        category: 'networking',
        iconKey: 'huawei_elb',
        resourceType: 'huaweicloud_elb_loadbalancer',
        x: 345,
        y: 410,
        containerId: 'c_hw_pub',
        specs: { count: 1, isPublic: true, region: 'sa-brazil-1' }
      },
      {
        id: 'n_hw_cce',
        name: 'CCE Kubernetes Cluster',
        provider: 'huawei',
        category: 'container',
        iconKey: 'huawei_cce',
        resourceType: 'huaweicloud_cce_cluster',
        x: 620,
        y: 230,
        containerId: 'c_hw_priv',
        specs: { count: 3, instanceType: 'cce.s2.small', region: 'sa-brazil-1' }
      },
      {
        id: 'n_hw_dcs',
        name: 'DCS Redis Cache',
        provider: 'huawei',
        category: 'database',
        iconKey: 'huawei_dcs',
        resourceType: 'huaweicloud_dcs_instance',
        x: 870,
        y: 230,
        containerId: 'c_hw_priv',
        specs: { count: 1, instanceType: 'redis.ha.xu1.large.r2.4', region: 'sa-brazil-1' }
      },
      {
        id: 'n_hw_gaussdb',
        name: 'GaussDB Primary Cluster',
        provider: 'huawei',
        category: 'database',
        iconKey: 'huawei_gaussdb',
        resourceType: 'huaweicloud_gaussdb_mysql_instance',
        x: 745,
        y: 410,
        containerId: 'c_hw_priv',
        specs: { count: 2, storageGb: 500, region: 'sa-brazil-1' }
      }
    ],
    links: [
      { id: 'l_hw_1', from: 'n_hw_cdn', to: 'n_hw_waf', label: 'HTTPS TLS 1.3', protocol: 'HTTPS', style: 'solid' },
      { id: 'l_hw_2', from: 'n_hw_waf', to: 'n_hw_elb', label: 'Filtered Traffic', protocol: 'HTTPS', style: 'solid' },
      { id: 'l_hw_3', from: 'n_hw_elb', to: 'n_hw_cce', label: 'Ingress L7', protocol: 'HTTPS', style: 'solid' },
      { id: 'l_hw_4', from: 'n_hw_cce', to: 'n_hw_dcs', label: 'Cache Lookup', protocol: 'Redis', style: 'solid' },
      { id: 'l_hw_5', from: 'n_hw_cce', to: 'n_hw_gaussdb', label: 'SQL Read/Write', protocol: 'SQL', style: 'solid' },
      { id: 'l_hw_6', from: 'n_hw_cce', to: 'n_hw_obs', label: 'Static Media & Logs', protocol: 'HTTPS', style: 'dashed' }
    ]
  },

  // ==========================================
  // 2. HUAWEI CLOUD MULTI-REGION DR LATAM (SÃO PAULO ↔ SANTIAGO)
  // ==========================================
  {
    id: 'template_huawei_latam_dr',
    title: 'Huawei Cloud Disaster Recovery LATAM (São Paulo ↔ Santiago)',
    description:
      'Arquitetura de alta resiliência Multi-Região na América Latina com operação primária em São Paulo (sa-brazil-1) e contingência Warm Standby DR em Santiago (la-south-2) com replicação cross-region de GaussDB e OBS.',
    primaryProvider: 'huawei',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    containers: [
      {
        id: 'c_hwdr_sp',
        name: 'Huawei Cloud Primária — São Paulo (sa-brazil-1)',
        provider: 'huawei',
        type: 'region',
        borderStyle: 'solid',
        x: 40,
        y: 50,
        width: 500,
        height: 460,
        color: '#CF0A2C'
      },
      {
        id: 'c_hwdr_scl',
        name: 'Huawei Cloud DR Standby — Santiago (la-south-2)',
        provider: 'huawei',
        type: 'region',
        borderStyle: 'dashed',
        x: 590,
        y: 50,
        width: 500,
        height: 460,
        color: '#F59E0B'
      }
    ],
    nodes: [
      {
        id: 'n_hwdr_sp_elb',
        name: 'ELB Produção (SP)',
        provider: 'huawei',
        category: 'networking',
        iconKey: 'huawei_elb',
        resourceType: 'huaweicloud_elb_loadbalancer',
        x: 90,
        y: 140,
        containerId: 'c_hwdr_sp',
        specs: { count: 1, region: 'sa-brazil-1', isPublic: true }
      },
      {
        id: 'n_hwdr_sp_cce',
        name: 'CCE Cluster Produção (SP)',
        provider: 'huawei',
        category: 'container',
        iconKey: 'huawei_cce',
        resourceType: 'huaweicloud_cce_cluster',
        x: 310,
        y: 140,
        containerId: 'c_hwdr_sp',
        specs: { count: 4, region: 'sa-brazil-1' }
      },
      {
        id: 'n_hwdr_sp_db',
        name: 'GaussDB Primary (SP)',
        provider: 'huawei',
        category: 'database',
        iconKey: 'huawei_gaussdb',
        resourceType: 'huaweicloud_gaussdb_mysql_instance',
        x: 310,
        y: 330,
        containerId: 'c_hwdr_sp',
        specs: { count: 2, storageGb: 1000, region: 'sa-brazil-1' }
      },
      {
        id: 'n_hwdr_sp_obs',
        name: 'OBS Bucket Primário (SP)',
        provider: 'huawei',
        category: 'storage',
        iconKey: 'huawei_obs',
        resourceType: 'huaweicloud_obs_bucket',
        x: 90,
        y: 330,
        containerId: 'c_hwdr_sp',
        specs: { count: 1, storageGb: 3000, region: 'sa-brazil-1' }
      },
      {
        id: 'n_hwdr_scl_cce',
        name: 'CCE Warm Standby DR (Santiago)',
        provider: 'huawei',
        category: 'container',
        iconKey: 'huawei_cce',
        resourceType: 'huaweicloud_cce_cluster',
        x: 650,
        y: 140,
        containerId: 'c_hwdr_scl',
        specs: { count: 2, region: 'la-south-2' }
      },
      {
        id: 'n_hwdr_scl_db',
        name: 'GaussDB Standby DR Replica (Santiago)',
        provider: 'huawei',
        category: 'database',
        iconKey: 'huawei_gaussdb',
        resourceType: 'huaweicloud_gaussdb_mysql_instance',
        x: 650,
        y: 330,
        containerId: 'c_hwdr_scl',
        specs: { count: 2, storageGb: 1000, region: 'la-south-2' }
      },
      {
        id: 'n_hwdr_scl_obs',
        name: 'OBS DR Vault (Santiago)',
        provider: 'huawei',
        category: 'storage',
        iconKey: 'huawei_obs',
        resourceType: 'huaweicloud_obs_bucket',
        x: 880,
        y: 330,
        containerId: 'c_hwdr_scl',
        specs: { count: 1, storageGb: 3000, region: 'la-south-2' }
      }
    ],
    links: [
      { id: 'l_hwdr_1', from: 'n_hwdr_sp_elb', to: 'n_hwdr_sp_cce', label: 'Ingress HTTPS', protocol: 'HTTPS', style: 'solid' },
      { id: 'l_hwdr_2', from: 'n_hwdr_sp_cce', to: 'n_hwdr_sp_db', label: 'Read/Write', protocol: 'SQL', style: 'solid' },
      { id: 'l_hwdr_3', from: 'n_hwdr_sp_cce', to: 'n_hwdr_sp_obs', label: 'Object Sync', protocol: 'HTTPS', style: 'solid' },
      { id: 'l_hwdr_4', from: 'n_hwdr_sp_db', to: 'n_hwdr_scl_db', label: 'DRS Cross-Region DR', protocol: 'TCP', style: 'dashed' },
      { id: 'l_hwdr_5', from: 'n_hwdr_sp_obs', to: 'n_hwdr_scl_obs', label: 'OBS Cross-Region DR', protocol: 'HTTPS', style: 'dashed' },
      { id: 'l_hwdr_6', from: 'n_hwdr_scl_cce', to: 'n_hwdr_scl_db', label: 'Standby Ready', protocol: 'SQL', style: 'dashed' }
    ]
  },

  // ==========================================
  // 3. ALIBABA CLOUD E-COMMERCE & AI PLATFORM (ACK + POLARDB + TAIR + PAI QWEN)
  // ==========================================
  {
    id: 'template_alibaba_ack_ai_platform',
    title: 'Alibaba Cloud E-Commerce & AI Platform (ACK + PolarDB + Tair + PAI Qwen)',
    description:
      'Plataforma digital escalável na Alibaba Cloud Singapura (ap-southeast-1) com CDN + WAF 3.0, ALB, Kubernetes ACK, PolarDB cloud-native, cache in-memory Tair, Object Storage OSS e inferência de IA com PAI / Qwen.',
    primaryProvider: 'alibaba',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    containers: [
      {
        id: 'c_ali_region',
        name: 'Alibaba Cloud Region (ap-southeast-1)',
        provider: 'alibaba',
        type: 'region',
        borderStyle: 'solid',
        x: 40,
        y: 40,
        width: 1120,
        height: 600,
        color: '#FF6A00'
      },
      {
        id: 'c_ali_vpc',
        name: 'Alibaba Cloud VPC',
        provider: 'alibaba',
        type: 'vpc',
        cidrBlock: '10.30.0.0/16',
        borderStyle: 'dashed',
        x: 245,
        y: 95,
        width: 885,
        height: 515,
        color: '#FF6A00'
      },
      {
        id: 'c_ali_pub',
        name: 'Public VSwitch Subnet',
        provider: 'alibaba',
        type: 'subnet',
        cidrBlock: '10.30.1.0/24',
        isPublicSubnet: true,
        borderStyle: 'dashed',
        x: 275,
        y: 165,
        width: 260,
        height: 415,
        color: '#FB923C'
      },
      {
        id: 'c_ali_priv',
        name: 'Private VSwitch Subnet',
        provider: 'alibaba',
        type: 'subnet',
        cidrBlock: '10.30.2.0/24',
        isPublicSubnet: false,
        borderStyle: 'dashed',
        x: 560,
        y: 165,
        width: 540,
        height: 415,
        color: '#10B981'
      }
    ],
    nodes: [
      {
        id: 'n_ali_cdn',
        name: 'Alibaba Cloud CDN',
        provider: 'alibaba',
        category: 'networking',
        iconKey: 'alibaba_cdn',
        resourceType: 'alicloud_cdn_domain_new',
        x: 80,
        y: 230,
        containerId: 'c_ali_region',
        specs: { count: 1, transferGb: 800, region: 'global-edge' }
      },
      {
        id: 'n_ali_oss',
        name: 'OSS Object Storage',
        provider: 'alibaba',
        category: 'storage',
        iconKey: 'alibaba_oss',
        resourceType: 'alicloud_oss_bucket',
        x: 80,
        y: 410,
        containerId: 'c_ali_region',
        specs: { count: 1, storageGb: 1500, region: 'ap-southeast-1' }
      },
      {
        id: 'n_ali_waf',
        name: 'Alibaba Cloud WAF 3.0',
        provider: 'alibaba',
        category: 'security',
        iconKey: 'alibaba_waf',
        resourceType: 'alicloud_wafv3_instance',
        x: 345,
        y: 230,
        containerId: 'c_ali_pub',
        specs: { count: 1, region: 'ap-southeast-1' }
      },
      {
        id: 'n_ali_slb',
        name: 'ALB Load Balancer',
        provider: 'alibaba',
        category: 'networking',
        iconKey: 'alibaba_slb',
        resourceType: 'alicloud_alb_load_balancer',
        x: 345,
        y: 410,
        containerId: 'c_ali_pub',
        specs: { count: 1, isPublic: true, region: 'ap-southeast-1' }
      },
      {
        id: 'n_ali_ack',
        name: 'ACK Kubernetes Cluster',
        provider: 'alibaba',
        category: 'container',
        iconKey: 'alibaba_ack',
        resourceType: 'alicloud_cs_managed_kubernetes',
        x: 615,
        y: 230,
        containerId: 'c_ali_priv',
        specs: { count: 4, instanceType: 'ecs.c7.xlarge', region: 'ap-southeast-1' }
      },
      {
        id: 'n_ali_pai',
        name: 'PAI AI / Qwen Inference',
        provider: 'alibaba',
        category: 'ai',
        iconKey: 'alibaba_pai',
        resourceType: 'alicloud_pai_workspace_workspace',
        x: 880,
        y: 230,
        containerId: 'c_ali_priv',
        specs: { count: 1, instanceType: 'ecs.gn7i-c8g1.2xlarge', region: 'ap-southeast-1' }
      },
      {
        id: 'n_ali_redis',
        name: 'Tair Redis Cache',
        provider: 'alibaba',
        category: 'database',
        iconKey: 'alibaba_redis',
        resourceType: 'alicloud_kvstore_instance',
        x: 615,
        y: 410,
        containerId: 'c_ali_priv',
        specs: { count: 1, region: 'ap-southeast-1' }
      },
      {
        id: 'n_ali_polardb',
        name: 'PolarDB Cluster',
        provider: 'alibaba',
        category: 'database',
        iconKey: 'alibaba_polardb',
        resourceType: 'alicloud_polardb_cluster',
        x: 880,
        y: 410,
        containerId: 'c_ali_priv',
        specs: { count: 2, storageGb: 800, region: 'ap-southeast-1' }
      }
    ],
    links: [
      { id: 'l_ali_1', from: 'n_ali_cdn', to: 'n_ali_waf', label: 'Global Edge HTTPS', protocol: 'HTTPS', style: 'solid' },
      { id: 'l_ali_2', from: 'n_ali_waf', to: 'n_ali_slb', label: 'WAF Inspected', protocol: 'HTTPS', style: 'solid' },
      { id: 'l_ali_3', from: 'n_ali_slb', to: 'n_ali_ack', label: 'Ingress L7', protocol: 'HTTPS', style: 'solid' },
      { id: 'l_ali_4', from: 'n_ali_ack', to: 'n_ali_redis', label: 'Session & Catalog Cache', protocol: 'Redis', style: 'solid' },
      { id: 'l_ali_5', from: 'n_ali_ack', to: 'n_ali_polardb', label: 'Transactional SQL', protocol: 'SQL', style: 'solid' },
      { id: 'l_ali_6', from: 'n_ali_ack', to: 'n_ali_pai', label: 'Qwen AI Recommendations', protocol: 'gRPC', style: 'solid' },
      { id: 'l_ali_7', from: 'n_ali_ack', to: 'n_ali_oss', label: 'Media Assets', protocol: 'HTTPS', style: 'dashed' }
    ]
  },

  // ==========================================
  // 4. ALIBABA CLOUD GLOBAL MULTI-REGION (SINGAPURA ↔ FRANKFURT ↔ VIRGINIA)
  // ==========================================
  {
    id: 'template_alibaba_global_gdn',
    title: 'Alibaba Cloud Global Multi-Region (Singapura ↔ Frankfurt ↔ Virginia)',
    description:
      'Topologia global multi-continente na Alibaba Cloud utilizando PolarDB Global Database Network (GDN) e Cloud Enterprise Network (CEN) conectando Singapura (ap-southeast-1), Frankfurt (eu-central-1) e Virginia (us-east-1).',
    primaryProvider: 'alibaba',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    containers: [
      {
        id: 'c_alig_sg',
        name: 'Alibaba Cloud Primary — Singapura (ap-southeast-1)',
        provider: 'alibaba',
        type: 'region',
        borderStyle: 'solid',
        x: 40,
        y: 50,
        width: 340,
        height: 410,
        color: '#FF6A00'
      },
      {
        id: 'c_alig_eu',
        name: 'Alibaba Cloud EMEA — Frankfurt (eu-central-1)',
        provider: 'alibaba',
        type: 'region',
        borderStyle: 'solid',
        x: 420,
        y: 50,
        width: 340,
        height: 410,
        color: '#FB923C'
      },
      {
        id: 'c_alig_us',
        name: 'Alibaba Cloud DR Standby — Virginia (us-east-1)',
        provider: 'alibaba',
        type: 'region',
        borderStyle: 'dashed',
        x: 800,
        y: 50,
        width: 340,
        height: 410,
        color: '#F59E0B'
      }
    ],
    nodes: [
      {
        id: 'n_alig_sg_ack',
        name: 'ACK Cluster APAC (SG)',
        provider: 'alibaba',
        category: 'container',
        iconKey: 'alibaba_ack',
        resourceType: 'alicloud_cs_managed_kubernetes',
        x: 150,
        y: 135,
        containerId: 'c_alig_sg',
        specs: { count: 4, region: 'ap-southeast-1' }
      },
      {
        id: 'n_alig_sg_db',
        name: 'PolarDB GDN Primary (SG)',
        provider: 'alibaba',
        category: 'database',
        iconKey: 'alibaba_polardb',
        resourceType: 'alicloud_polardb_cluster',
        x: 150,
        y: 300,
        containerId: 'c_alig_sg',
        specs: { count: 2, storageGb: 1000, region: 'ap-southeast-1' }
      },
      {
        id: 'n_alig_eu_ack',
        name: 'ACK Cluster Europe (DE)',
        provider: 'alibaba',
        category: 'container',
        iconKey: 'alibaba_ack',
        resourceType: 'alicloud_cs_managed_kubernetes',
        x: 530,
        y: 135,
        containerId: 'c_alig_eu',
        specs: { count: 3, region: 'eu-central-1' }
      },
      {
        id: 'n_alig_eu_db',
        name: 'PolarDB GDN Secondary (DE)',
        provider: 'alibaba',
        category: 'database',
        iconKey: 'alibaba_polardb',
        resourceType: 'alicloud_polardb_cluster',
        x: 530,
        y: 300,
        containerId: 'c_alig_eu',
        specs: { count: 2, storageGb: 1000, region: 'eu-central-1' }
      },
      {
        id: 'n_alig_us_ack',
        name: 'ACK DR Standby (US)',
        provider: 'alibaba',
        category: 'container',
        iconKey: 'alibaba_ack',
        resourceType: 'alicloud_cs_managed_kubernetes',
        x: 910,
        y: 135,
        containerId: 'c_alig_us',
        specs: { count: 2, region: 'us-east-1' }
      },
      {
        id: 'n_alig_us_db',
        name: 'PolarDB DR Replica (US)',
        provider: 'alibaba',
        category: 'database',
        iconKey: 'alibaba_polardb',
        resourceType: 'alicloud_polardb_cluster',
        x: 910,
        y: 300,
        containerId: 'c_alig_us',
        specs: { count: 2, storageGb: 1000, region: 'us-east-1' }
      }
    ],
    links: [
      { id: 'l_alig_1', from: 'n_alig_sg_ack', to: 'n_alig_sg_db', label: 'Local R/W', protocol: 'SQL', style: 'solid' },
      { id: 'l_alig_2', from: 'n_alig_eu_ack', to: 'n_alig_eu_db', label: 'Local Read', protocol: 'SQL', style: 'solid' },
      { id: 'l_alig_3', from: 'n_alig_us_ack', to: 'n_alig_us_db', label: 'Standby Ready', protocol: 'SQL', style: 'dashed' },
      { id: 'l_alig_4', from: 'n_alig_sg_db', to: 'n_alig_eu_db', label: 'PolarDB GDN Sync (CEN)', protocol: 'TCP', style: 'dashed' },
      { id: 'l_alig_5', from: 'n_alig_eu_db', to: 'n_alig_us_db', label: 'Cross-Region DR Sync', protocol: 'TCP', style: 'dashed' }
    ]
  }
];
