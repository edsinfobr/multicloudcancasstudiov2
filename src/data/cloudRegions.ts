import { CloudProvider, DiagramContainer, DiagramLink, DiagramNode, DiagramState } from '../types';

export interface CloudRegionGeo {
  code: string;
  name: string;
  city: string;
  country: string;
  continent: 'americas' | 'europe' | 'asia_pacific' | 'middle_east_africa';
  provider: CloudProvider;
  lat: number;
  lon: number;
  aliases?: string[];
}

export const CLOUD_REGIONS_CATALOG: CloudRegionGeo[] = [
  // ==========================================
  // MGC (Magalu Cloud)
  // ==========================================
  {
    code: 'br-se1',
    name: 'MGC Sudeste (São Paulo)',
    city: 'São Paulo',
    country: 'Brasil',
    continent: 'americas',
    provider: 'magalu',
    lat: -23.55,
    lon: -46.63,
    aliases: ['sudeste', 'campinas', 'magalu sudeste', 'mgc sudeste']
  },
  {
    code: 'br-ne1',
    name: 'MGC Nordeste (Fortaleza)',
    city: 'Fortaleza',
    country: 'Brasil',
    continent: 'americas',
    provider: 'magalu',
    lat: -3.73,
    lon: -38.52,
    aliases: ['nordeste', 'fortaleza', 'magalu nordeste', 'mgc nordeste']
  },

  // ==========================================
  // AWS
  // ==========================================
  {
    code: 'us-east-1',
    name: 'AWS US East (N. Virginia)',
    city: 'Ashburn, VA',
    country: 'EUA',
    continent: 'americas',
    provider: 'aws',
    lat: 39.04,
    lon: -77.49,
    aliases: ['us-east-1a', 'us-east-1b', 'n. virginia', 'virginia']
  },
  {
    code: 'us-east-2',
    name: 'AWS US East (Ohio)',
    city: 'Columbus, OH',
    country: 'EUA',
    continent: 'americas',
    provider: 'aws',
    lat: 39.96,
    lon: -82.99,
    aliases: ['ohio']
  },
  {
    code: 'us-west-2',
    name: 'AWS US West (Oregon)',
    city: 'Boardman, OR',
    country: 'EUA',
    continent: 'americas',
    provider: 'aws',
    lat: 45.84,
    lon: -119.70,
    aliases: ['us-west-1', 'oregon', 'california']
  },
  {
    code: 'sa-east-1',
    name: 'AWS South America (São Paulo)',
    city: 'São Paulo',
    country: 'Brasil',
    continent: 'americas',
    provider: 'aws',
    lat: -23.15,
    lon: -46.90,
    aliases: ['sa-east-1a', 'sa-east-1b', 'aws sao paulo', 'aws são paulo']
  },
  {
    code: 'eu-west-1',
    name: 'AWS Europe (Ireland)',
    city: 'Dublin',
    country: 'Irlanda',
    continent: 'europe',
    provider: 'aws',
    lat: 53.35,
    lon: -6.26,
    aliases: ['ireland', 'dublin']
  },
  {
    code: 'eu-central-1',
    name: 'AWS Europe (Frankfurt)',
    city: 'Frankfurt',
    country: 'Alemanha',
    continent: 'europe',
    provider: 'aws',
    lat: 50.11,
    lon: 8.68,
    aliases: ['frankfurt', 'eu-west-2', 'london']
  },
  {
    code: 'ap-southeast-1',
    name: 'AWS Asia Pacific (Singapore)',
    city: 'Singapura',
    country: 'Singapura',
    continent: 'asia_pacific',
    provider: 'aws',
    lat: 1.35,
    lon: 103.82,
    aliases: ['singapore', 'singapura']
  },
  {
    code: 'ap-northeast-1',
    name: 'AWS Asia Pacific (Tokyo)',
    city: 'Tóquio',
    country: 'Japão',
    continent: 'asia_pacific',
    provider: 'aws',
    lat: 35.68,
    lon: 139.69,
    aliases: ['tokyo', 'tóquio', 'ap-south-1', 'mumbai']
  },
  {
    code: 'ap-southeast-2',
    name: 'AWS Asia Pacific (Sydney)',
    city: 'Sydney',
    country: 'Austrália',
    continent: 'asia_pacific',
    provider: 'aws',
    lat: -33.87,
    lon: 151.21,
    aliases: ['sydney']
  },
  {
    code: 'af-south-1',
    name: 'AWS Africa (Cape Town)',
    city: 'Cidade do Cabo',
    country: 'África do Sul',
    continent: 'middle_east_africa',
    provider: 'aws',
    lat: -33.92,
    lon: 18.42,
    aliases: ['cape town']
  },

  // ==========================================
  // Azure
  // ==========================================
  {
    code: 'eastus',
    name: 'Azure East US',
    city: 'Virginia',
    country: 'EUA',
    continent: 'americas',
    provider: 'azure',
    lat: 37.37,
    lon: -79.81,
    aliases: ['east us', 'eastus2', 'east us 2']
  },
  {
    code: 'westus2',
    name: 'Azure West US 2',
    city: 'Washington',
    country: 'EUA',
    continent: 'americas',
    provider: 'azure',
    lat: 47.23,
    lon: -119.85,
    aliases: ['west us', 'westus', 'west us 2']
  },
  {
    code: 'brazilsouth',
    name: 'Azure Brazil South',
    city: 'São Paulo',
    country: 'Brasil',
    continent: 'americas',
    provider: 'azure',
    lat: -23.95,
    lon: -46.33,
    aliases: ['brazil south', 'brazilsoutheast', 'brazil southeast']
  },
  {
    code: 'westeurope',
    name: 'Azure West Europe',
    city: 'Amsterdã',
    country: 'Países Baixos',
    continent: 'europe',
    provider: 'azure',
    lat: 52.37,
    lon: 4.90,
    aliases: ['west europe', 'northeurope', 'north europe', 'amsterdam']
  },
  {
    code: 'germanywestcentral',
    name: 'Azure Germany West Central',
    city: 'Frankfurt',
    country: 'Alemanha',
    continent: 'europe',
    provider: 'azure',
    lat: 50.11,
    lon: 8.68,
    aliases: ['germany', 'uksouth', 'uk south']
  },
  {
    code: 'southeastasia',
    name: 'Azure Southeast Asia',
    city: 'Singapura',
    country: 'Singapura',
    continent: 'asia_pacific',
    provider: 'azure',
    lat: 1.29,
    lon: 103.85,
    aliases: ['southeast asia', 'eastasia']
  },
  {
    code: 'japaneast',
    name: 'Azure Japan East',
    city: 'Tóquio',
    country: 'Japão',
    continent: 'asia_pacific',
    provider: 'azure',
    lat: 35.68,
    lon: 139.77,
    aliases: ['japan east', 'japanwest']
  },

  // ==========================================
  // GCP
  // ==========================================
  {
    code: 'us-central1',
    name: 'GCP US Central (Iowa)',
    city: 'Council Bluffs, IA',
    country: 'EUA',
    continent: 'americas',
    provider: 'gcp',
    lat: 41.26,
    lon: -95.86,
    aliases: ['iowa', 'us-east1', 'us-east4']
  },
  {
    code: 'us-west1',
    name: 'GCP US West (Oregon)',
    city: 'The Dalles, OR',
    country: 'EUA',
    continent: 'americas',
    provider: 'gcp',
    lat: 45.60,
    lon: -121.18,
    aliases: ['us-west4']
  },
  {
    code: 'southamerica-east1',
    name: 'GCP South America East (São Paulo)',
    city: 'Osasco / São Paulo',
    country: 'Brasil',
    continent: 'americas',
    provider: 'gcp',
    lat: -23.53,
    lon: -46.79,
    aliases: ['gcp sao paulo', 'osasco']
  },
  {
    code: 'southamerica-west1',
    name: 'GCP South America West (Santiago)',
    city: 'Santiago',
    country: 'Chile',
    continent: 'americas',
    provider: 'gcp',
    lat: -33.45,
    lon: -70.66,
    aliases: ['santiago']
  },
  {
    code: 'europe-west1',
    name: 'GCP Europe West (Belgium)',
    city: 'St. Ghislain',
    country: 'Bélgica',
    continent: 'europe',
    provider: 'gcp',
    lat: 50.45,
    lon: 3.82,
    aliases: ['europe-west3', 'europe-west4', 'belgium']
  },
  {
    code: 'asia-northeast1',
    name: 'GCP Asia Northeast (Tokyo)',
    city: 'Tóquio',
    country: 'Japão',
    continent: 'asia_pacific',
    provider: 'gcp',
    lat: 35.69,
    lon: 139.70,
    aliases: ['asia-east1', 'asia-southeast1']
  },

  // ==========================================
  // OCI
  // ==========================================
  {
    code: 'us-ashburn-1',
    name: 'OCI US East (Ashburn)',
    city: 'Ashburn, VA',
    country: 'EUA',
    continent: 'americas',
    provider: 'oci',
    lat: 39.04,
    lon: -77.49,
    aliases: ['ashburn']
  },
  {
    code: 'us-phoenix-1',
    name: 'OCI US West (Phoenix)',
    city: 'Phoenix, AZ',
    country: 'EUA',
    continent: 'americas',
    provider: 'oci',
    lat: 33.45,
    lon: -112.07,
    aliases: ['phoenix']
  },
  {
    code: 'sa-saopaulo-1',
    name: 'OCI Brazil East (São Paulo)',
    city: 'São Paulo',
    country: 'Brasil',
    continent: 'americas',
    provider: 'oci',
    lat: -23.55,
    lon: -46.63,
    aliases: ['sa-vinhedo-1', 'vinhedo', 'oci sao paulo']
  },
  {
    code: 'eu-frankfurt-1',
    name: 'OCI Germany Central (Frankfurt)',
    city: 'Frankfurt',
    country: 'Alemanha',
    continent: 'europe',
    provider: 'oci',
    lat: 50.11,
    lon: 8.68,
    aliases: ['uk-london-1', 'eu-amsterdam-1']
  },
  {
    code: 'ap-tokyo-1',
    name: 'OCI Japan East (Tokyo)',
    city: 'Tóquio',
    country: 'Japão',
    continent: 'asia_pacific',
    provider: 'oci',
    lat: 35.68,
    lon: 139.69,
    aliases: ['ap-singapore-1', 'ap-sydney-1']
  },

  // ==========================================
  // Huawei Cloud
  // ==========================================
  {
    code: 'sa-brazil-1',
    name: 'Huawei Cloud LA-Sao Paulo1',
    city: 'São Paulo',
    country: 'Brasil',
    continent: 'americas',
    provider: 'huawei',
    lat: -23.55,
    lon: -46.63,
    aliases: ['la-sao paulo1', 'huawei sao paulo', 'huawei são paulo', 'sa-brazil']
  },
  {
    code: 'la-south-2',
    name: 'Huawei Cloud LA-Santiago',
    city: 'Santiago',
    country: 'Chile',
    continent: 'americas',
    provider: 'huawei',
    lat: -33.45,
    lon: -70.66,
    aliases: ['la-santiago', 'huawei santiago']
  },
  {
    code: 'la-north-2',
    name: 'Huawei Cloud LA-Mexico City2',
    city: 'Cidade do México',
    country: 'México',
    continent: 'americas',
    provider: 'huawei',
    lat: 19.43,
    lon: -99.13,
    aliases: ['mexico city', 'huawei mexico']
  },
  {
    code: 'cn-north-4',
    name: 'Huawei Cloud CN North-Beijing4',
    city: 'Pequim',
    country: 'China',
    continent: 'asia_pacific',
    provider: 'huawei',
    lat: 39.90,
    lon: 116.40,
    aliases: ['beijing', 'pequim', 'cn-east-3', 'cn-south-1']
  },
  {
    code: 'ap-southeast-3',
    name: 'Huawei Cloud AP-Singapore',
    city: 'Singapura',
    country: 'Singapura',
    continent: 'asia_pacific',
    provider: 'huawei',
    lat: 1.35,
    lon: 103.82,
    aliases: ['huawei singapore', 'huawei singapura', 'ap-southeast-1']
  },
  {
    code: 'eu-west-101',
    name: 'Huawei Cloud EU-Dublin',
    city: 'Dublin',
    country: 'Irlanda',
    continent: 'europe',
    provider: 'huawei',
    lat: 53.35,
    lon: -6.26,
    aliases: ['eu-dublin', 'huawei dublin', 'eu-west-0']
  },
  {
    code: 'af-south-1',
    name: 'Huawei Cloud AF-Johannesburg',
    city: 'Joanesburgo',
    country: 'África do Sul',
    continent: 'middle_east_africa',
    provider: 'huawei',
    lat: -26.20,
    lon: 28.04,
    aliases: ['johannesburg', 'joanesburgo', 'huawei johannesburg']
  },

  // ==========================================
  // Alibaba Cloud
  // ==========================================
  {
    code: 'ap-southeast-1',
    name: 'Alibaba Cloud Singapore',
    city: 'Singapura',
    country: 'Singapura',
    continent: 'asia_pacific',
    provider: 'alibaba',
    lat: 1.35,
    lon: 103.82,
    aliases: ['alibaba singapore', 'alibaba singapura']
  },
  {
    code: 'cn-hangzhou',
    name: 'Alibaba Cloud China (Hangzhou)',
    city: 'Hangzhou',
    country: 'China',
    continent: 'asia_pacific',
    provider: 'alibaba',
    lat: 30.27,
    lon: 120.15,
    aliases: ['hangzhou']
  },
  {
    code: 'cn-shanghai',
    name: 'Alibaba Cloud China (Shanghai)',
    city: 'Xangai',
    country: 'China',
    continent: 'asia_pacific',
    provider: 'alibaba',
    lat: 31.23,
    lon: 121.47,
    aliases: ['shanghai', 'xangai', 'cn-beijing', 'cn-shenzhen']
  },
  {
    code: 'cn-hongkong',
    name: 'Alibaba Cloud China (Hong Kong)',
    city: 'Hong Kong',
    country: 'China',
    continent: 'asia_pacific',
    provider: 'alibaba',
    lat: 22.32,
    lon: 114.17,
    aliases: ['hong kong', 'hongkong']
  },
  {
    code: 'ap-northeast-1',
    name: 'Alibaba Cloud Japan (Tokyo)',
    city: 'Tóquio',
    country: 'Japão',
    continent: 'asia_pacific',
    provider: 'alibaba',
    lat: 35.68,
    lon: 139.69,
    aliases: ['alibaba tokyo', 'alibaba tóquio']
  },
  {
    code: 'eu-central-1',
    name: 'Alibaba Cloud Germany (Frankfurt)',
    city: 'Frankfurt',
    country: 'Alemanha',
    continent: 'europe',
    provider: 'alibaba',
    lat: 50.11,
    lon: 8.68,
    aliases: ['alibaba frankfurt', 'eu-west-1']
  },
  {
    code: 'us-east-1',
    name: 'Alibaba Cloud US (Virginia)',
    city: 'Virginia',
    country: 'EUA',
    continent: 'americas',
    provider: 'alibaba',
    lat: 39.04,
    lon: -77.49,
    aliases: ['alibaba virginia']
  },
  {
    code: 'us-west-1',
    name: 'Alibaba Cloud US (Silicon Valley)',
    city: 'Silicon Valley, CA',
    country: 'EUA',
    continent: 'americas',
    provider: 'alibaba',
    lat: 37.39,
    lon: -122.08,
    aliases: ['silicon valley', 'alibaba california']
  },
  {
    code: 'me-east-1',
    name: 'Alibaba Cloud UAE (Dubai)',
    city: 'Dubai',
    country: 'Emirados Árabes',
    continent: 'middle_east_africa',
    provider: 'alibaba',
    lat: 25.20,
    lon: 55.27,
    aliases: ['dubai', 'me-central-1']
  },

  // ==========================================
  // On-Premise / Global Edge
  // ==========================================
  {
    code: 'onprem-br-sp',
    name: 'Datacenter On-Premises (Brasil)',
    city: 'São Paulo',
    country: 'Brasil',
    continent: 'americas',
    provider: 'onprem',
    lat: -22.90,
    lon: -47.06,
    aliases: ['on-premise', 'onprem', 'datacenter', 'curitiba', 'rio de janeiro']
  },
  {
    code: 'onprem-us-ny',
    name: 'Datacenter On-Premises (EUA)',
    city: 'Nova York',
    country: 'EUA',
    continent: 'americas',
    provider: 'onprem',
    lat: 40.71,
    lon: -74.00,
    aliases: ['new york', 'nyc']
  },
  {
    code: 'global-edge',
    name: 'Global Edge / CDN Anycast',
    city: 'Borda Global',
    country: 'Multi-Região',
    continent: 'europe',
    provider: 'generic',
    lat: 38.72,
    lon: -9.14,
    aliases: ['global', 'edge', 'cdn', 'anycast']
  }
];

export const PROVIDER_BRAND_COLOR: Record<string, string> = {
  aws: '#FF9900',
  azure: '#0078D4',
  gcp: '#34A853',
  oci: '#E53935',
  magalu: '#0086FF',
  huawei: '#CF0A2C',
  alibaba: '#FF6A00',
  onprem: '#64748B',
  generic: '#6366F1'
};

export const formatProviderShort = (provider: string): string => {
  if (provider === 'magalu') return 'MGC';
  if (provider === 'huawei') return 'Huawei';
  if (provider === 'alibaba') return 'Alibaba';
  if (provider === 'onprem') return 'On-Prem';
  return provider.toUpperCase();
};

export const getDefaultRegionForProvider = (provider: CloudProvider): CloudRegionGeo => {
  switch (provider) {
    case 'magalu':
      return CLOUD_REGIONS_CATALOG.find((r) => r.code === 'br-se1' && r.provider === 'magalu')!;
    case 'huawei':
      return CLOUD_REGIONS_CATALOG.find((r) => r.code === 'sa-brazil-1' && r.provider === 'huawei')!;
    case 'alibaba':
      return CLOUD_REGIONS_CATALOG.find((r) => r.code === 'ap-southeast-1' && r.provider === 'alibaba')!;
    case 'aws':
      return CLOUD_REGIONS_CATALOG.find((r) => r.code === 'us-east-1' && r.provider === 'aws')!;
    case 'azure':
      return CLOUD_REGIONS_CATALOG.find((r) => r.code === 'eastus' && r.provider === 'azure')!;
    case 'gcp':
      return CLOUD_REGIONS_CATALOG.find((r) => r.code === 'us-central1' && r.provider === 'gcp')!;
    case 'oci':
      return CLOUD_REGIONS_CATALOG.find((r) => r.code === 'us-ashburn-1' && r.provider === 'oci')!;
    case 'onprem':
      return CLOUD_REGIONS_CATALOG.find((r) => r.code === 'onprem-br-sp')!;
    default:
      return CLOUD_REGIONS_CATALOG.find((r) => r.code === 'us-east-1' && r.provider === 'aws')!;
  }
};

export const findRegionByHint = (hint: string | undefined, preferredProvider?: CloudProvider): CloudRegionGeo | null => {
  if (!hint) return null;
  const norm = hint.toLowerCase().trim();
  if (!norm) return null;

  // 1. Exact region code match (prefer matching provider if duplicates exist)
  const exactMatches = CLOUD_REGIONS_CATALOG.filter((r) => r.code.toLowerCase() === norm);
  if (exactMatches.length > 0) {
    return exactMatches.find((r) => r.provider === preferredProvider) || exactMatches[0];
  }

  // 2. Substring code match inside longer container/node names e.g. "MGC Region Nordeste — DR (br-ne1)"
  const codeInText = CLOUD_REGIONS_CATALOG.filter((r) => norm.includes(r.code.toLowerCase()));
  if (codeInText.length > 0) {
    return codeInText.find((r) => r.provider === preferredProvider) || codeInText[0];
  }

  // 3. Alias or city match (prefer matching provider)
  const aliasMatches = CLOUD_REGIONS_CATALOG.filter((r) => {
    const aliasHit = (r.aliases || []).some((a) => norm.includes(a.toLowerCase()));
    const cityHit = norm.includes(r.city.toLowerCase());
    return aliasHit || cityHit;
  });
  if (aliasMatches.length > 0) {
    return aliasMatches.find((r) => r.provider === preferredProvider) || aliasMatches[0];
  }

  return null;
};

/**
 * Great-circle Haversine distance in kilometers.
 */
export const calculateDistanceKm = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
};

/**
 * Estimates round-trip fiber network latency (RTT ms) from geodesic distance.
 * Optical fiber propagation + submarine/terrestrial routing overhead (~14.5ms per 1000km RTT + 4ms base).
 */
export const estimateRttMs = (distanceKm: number): number => {
  if (distanceKm < 25) return 3;
  return Math.max(5, Math.round(distanceKm * 0.0145 + 4));
};

export type RegionSiteRole = 'primary' | 'dr_standby' | 'active_active' | 'edge';

export interface MappedRegionSite {
  key: string; // e.g. "magalu:br-se1"
  region: CloudRegionGeo;
  provider: CloudProvider;
  role: RegionSiteRole;
  nodes: DiagramNode[];
  containers: DiagramContainer[];
  isDrHinted: boolean;
}

export interface MappedGeoArc {
  id: string;
  fromSiteKey: string;
  toSiteKey: string;
  fromSite: MappedRegionSite;
  toSite: MappedRegionSite;
  links: DiagramLink[];
  label: string;
  protocol: string;
  isDrReplication: boolean;
  distanceKm: number;
  latencyMs: number;
}

export interface ExtractedGeoTopology {
  sites: MappedRegionSite[];
  arcs: MappedGeoArc[];
  strategyLabel: string;
  isMultiRegion: boolean;
  isMultiCloud: boolean;
  hasDrTopology: boolean;
  avgInterRegionLatencyMs: number;
}

const DR_KEYWORDS = /\b(dr|standby|failover|backup|replica|replicação|vault|secondary|secundári|disaster|cold|warm|pilot)\b/i;
const EDGE_KEYWORDS = /\b(cloudfront|waf|route53|route 53|front door|cdn|edge|global|anycast|dns|internet|clients|usuários|clientes)\b/i;

export const extractGeoTopology = (
  diagram: DiagramState,
  roleOverrides: Record<string, RegionSiteRole> = {}
): ExtractedGeoTopology => {
  const containers = diagram.containers || [];
  const nodes = diagram.nodes || [];
  const links = diagram.links || [];

  const containerById = new Map(containers.map((c) => [c.id, c]));

  // Find enclosing containers (geometrically & via containerId) for a node
  const getEnclosingContainers = (node: DiagramNode): DiagramContainer[] => {
    const result: DiagramContainer[] = [];
    if (node.containerId && containerById.has(node.containerId)) {
      result.push(containerById.get(node.containerId)!);
    }
    const nx = node.x + 48;
    const ny = node.y + 52;
    for (const c of containers) {
      if (result.some((r) => r.id === c.id)) continue;
      if (nx >= c.x && nx <= c.x + c.width && ny >= c.y && ny <= c.y + c.height) {
        result.push(c);
      }
    }
    // Sort smallest to largest so inner subnet/vpc checked before outer region
    return result.sort((a, b) => a.width * a.height - b.width * b.height);
  };

  const siteMap = new Map<string, MappedRegionSite>();
  const nodeToSiteKey = new Map<string, string>();

  const ensureSite = (region: CloudRegionGeo, provider: CloudProvider): MappedRegionSite => {
    const key = `${provider}:${region.code}`;
    let existing = siteMap.get(key);
    if (!existing) {
      existing = {
        key,
        region,
        provider,
        role: 'primary',
        nodes: [],
        containers: [],
        isDrHinted: false
      };
      siteMap.set(key, existing);
    }
    return existing;
  };

  // Resolve each node to a real geographic cloud region
  for (const node of nodes) {
    const enclosing = getEnclosingContainers(node);
    const effectiveProvider: CloudProvider =
      node.provider !== 'generic'
        ? node.provider
        : enclosing.find((c) => c.provider !== 'generic')?.provider || diagram.primaryProvider || 'generic';

    // Try resolution hierarchy:
    // 1. Explicit node.specs.region or liveState.region
    let resolved =
      findRegionByHint(node.specs?.region, effectiveProvider) ||
      findRegionByHint(node.liveState?.region, effectiveProvider);

    // 2. Node name hint (e.g. "Standby DBaaS (br-ne1)", "Frankfurt Cluster")
    if (!resolved) {
      resolved = findRegionByHint(node.name, effectiveProvider);
    }

    // 3. Enclosing containers (from innermost to outermost)
    if (!resolved) {
      for (const c of enclosing) {
        const hit = findRegionByHint(c.name, effectiveProvider);
        if (hit) {
          resolved = hit;
          break;
        }
      }
    }

    // 4. Global CDN/Edge nodes when they don't belong to a specific region
    const isEdgeNode =
      EDGE_KEYWORDS.test(node.name) ||
      ['aws_cloudfront', 'aws_route53', 'azure_front_door', 'generic_internet'].includes(node.iconKey);

    if (!resolved) {
      if (isEdgeNode && node.provider === 'generic') {
        resolved = CLOUD_REGIONS_CATALOG.find((r) => r.code === 'global-edge')!;
      } else {
        resolved = getDefaultRegionForProvider(effectiveProvider);
      }
    }

    const site = ensureSite(resolved, effectiveProvider);
    site.nodes.push(node);
    nodeToSiteKey.set(node.id, site.key);

    // Check DR hints on node or its enclosing containers
    if (DR_KEYWORDS.test(node.name) || enclosing.some((c) => DR_KEYWORDS.test(c.name))) {
      site.isDrHinted = true;
    }

    for (const c of enclosing) {
      if (!site.containers.some((existing) => existing.id === c.id)) {
        site.containers.push(c);
      }
    }
  }

  // Also include empty region containers that have explicit region hints
  for (const c of containers) {
    if (c.type === 'region') {
      const hit = findRegionByHint(c.name, c.provider);
      if (hit) {
        const site = ensureSite(hit, c.provider);
        if (!site.containers.some((ec) => ec.id === c.id)) {
          site.containers.push(c);
        }
        if (DR_KEYWORDS.test(c.name)) {
          site.isDrHinted = true;
        }
      }
    }
  }

  const sites = Array.from(siteMap.values());

  // Assign default roles based on heuristics + overrides
  sites.forEach((site) => {
    if (roleOverrides[site.key]) {
      site.role = roleOverrides[site.key];
      return;
    }

    const allEdge =
      site.region.code === 'global-edge' ||
      (site.nodes.length > 0 && site.nodes.every((n) => EDGE_KEYWORDS.test(n.name) || n.iconKey === 'generic_user'));

    if (allEdge) {
      site.role = 'edge';
    } else if (site.isDrHinted) {
      site.role = 'dr_standby';
    } else {
      site.role = 'primary';
    }
  });

  // Aggregate links that cross between two distinct region sites
  const arcMap = new Map<string, MappedGeoArc>();

  for (const link of links) {
    const fromKey = nodeToSiteKey.get(link.from);
    const toKey = nodeToSiteKey.get(link.to);
    if (!fromKey || !toKey || fromKey === toKey) continue;

    const fromSite = siteMap.get(fromKey);
    const toSite = siteMap.get(toKey);
    if (!fromSite || !toSite) continue;

    const arcKey = `${fromKey}-->${toKey}`;
    const isDrLink =
      DR_KEYWORDS.test(link.label || '') ||
      link.style === 'dashed' && (toSite.role === 'dr_standby' || fromSite.role === 'dr_standby') ||
      toSite.role === 'dr_standby';

    const existing = arcMap.get(arcKey);
    if (existing) {
      existing.links.push(link);
      if (isDrLink) existing.isDrReplication = true;
      if (link.label && !existing.label.includes(link.label)) {
        existing.label = `${existing.label} · ${link.label}`;
      }
    } else {
      const distanceKm = calculateDistanceKm(
        fromSite.region.lat,
        fromSite.region.lon,
        toSite.region.lat,
        toSite.region.lon
      );
      arcMap.set(arcKey, {
        id: arcKey,
        fromSiteKey: fromKey,
        toSiteKey: toKey,
        fromSite,
        toSite,
        links: [link],
        label: link.label || link.protocol || 'Inter-Region Link',
        protocol: link.protocol || 'HTTPS',
        isDrReplication: isDrLink,
        distanceKm,
        latencyMs: estimateRttMs(distanceKm)
      });
    }
  }

  const arcs = Array.from(arcMap.values());
  const nonEdgeSites = sites.filter((s) => s.role !== 'edge');
  const uniqueProviders = new Set(nonEdgeSites.map((s) => s.provider));
  const uniqueRegionCodes = new Set(nonEdgeSites.map((s) => s.region.code));

  const isMultiRegion = uniqueRegionCodes.size > 1;
  const isMultiCloud = uniqueProviders.size > 1;
  const hasDrTopology =
    sites.some((s) => s.role === 'dr_standby' || s.role === 'active_active') ||
    arcs.some((a) => a.isDrReplication);

  let strategyLabel = 'Região Única';
  if (sites.some((s) => s.role === 'active_active')) {
    strategyLabel = isMultiCloud ? 'Multi-Cloud Active-Active' : 'Global Active-Active';
  } else if (hasDrTopology) {
    strategyLabel = isMultiCloud ? 'Multi-Cloud DR (Ativo-Passivo)' : 'Multi-Região DR (Ativo-Passivo)';
  } else if (isMultiCloud) {
    strategyLabel = 'Arquitetura Multi-Cloud';
  } else if (isMultiRegion) {
    strategyLabel = 'Multi-Região Global';
  }

  const avgInterRegionLatencyMs =
    arcs.length > 0 ? Math.round(arcs.reduce((sum, a) => sum + a.latencyMs, 0) / arcs.length) : 0;

  return {
    sites,
    arcs,
    strategyLabel,
    isMultiRegion,
    isMultiCloud,
    hasDrTopology,
    avgInterRegionLatencyMs
  };
};
