import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Search, Box, Boxes, Layers, ArrowRightLeft, Shield, Server, Database, Cpu, Cloud, Globe, Sparkles, Network, ChevronDown, ChevronLeft, ChevronRight, AppWindow, FolderKanban, Zap } from 'lucide-react';
import { CLOUD_ICONS } from '../data/cloudIcons';
import { getCloudLogoSvg } from '../data/cloudLogos';
import { CloudProvider, ServiceCategory, CloudIconDefinition, DiagramContainer, ContainerType } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface ContainerOptionItem {
  id: string;
  btnId: string;
  type: ContainerType;
  provider: CloudProvider;
  label: string;
  badge: string;
  badgeColor: string;
  category?: 'region' | 'scope' | 'subnet' | 'infra';
  description: string;
  icon: React.ReactNode;
}

const CONTAINER_OPTIONS: ContainerOptionItem[] = [
  {
    id: 'aws_region',
    btnId: 'btn-container-awsregion',
    type: 'region',
    provider: 'aws',
    category: 'region',
    label: 'AWS Region',
    badge: 'AWS Region',
    badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    description: 'Região AWS (ex: us-east-1, sa-east-1)',
    icon: <Globe className="w-3.5 h-3.5 text-amber-500 shrink-0" />
  },
  {
    id: 'azure_region',
    btnId: 'btn-container-azureregion',
    type: 'region',
    provider: 'azure',
    category: 'region',
    label: 'Azure Region',
    badge: 'Azure Region',
    badgeColor: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
    description: 'Região Azure (ex: East US, Brazil South)',
    icon: <Globe className="w-3.5 h-3.5 text-sky-500 shrink-0" />
  },
  {
    id: 'gcp_region',
    btnId: 'btn-container-gcpregion',
    type: 'region',
    provider: 'gcp',
    category: 'region',
    label: 'GCP Region',
    badge: 'GCP Region',
    badgeColor: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
    description: 'Região GCP (ex: us-central1, southamerica-east1)',
    icon: <Globe className="w-3.5 h-3.5 text-blue-500 shrink-0" />
  },
  {
    id: 'oci_region',
    btnId: 'btn-container-ociregion',
    type: 'region',
    provider: 'oci',
    category: 'region',
    label: 'OCI Region',
    badge: 'OCI Region',
    badgeColor: 'text-red-400 bg-red-500/10 border-red-500/20',
    description: 'Região OCI (ex: us-ashburn-1, sa-saopaulo-1)',
    icon: <Globe className="w-3.5 h-3.5 text-red-500 shrink-0" />
  },
  {
    id: 'magalu_region',
    btnId: 'btn-container-magaluregion',
    type: 'region',
    provider: 'magalu',
    category: 'region',
    label: 'MGC Region',
    badge: 'MGC',
    badgeColor: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
    description: 'Região MGC (ex: br-se1, br-ne1)',
    icon: <Globe className="w-3.5 h-3.5 text-[#0086FF] shrink-0" />
  },
  {
    id: 'huawei_region',
    btnId: 'btn-container-huaweiregion',
    type: 'region',
    provider: 'huawei',
    category: 'region',
    label: 'Huawei Region',
    badge: 'Huawei',
    badgeColor: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
    description: 'Região Huawei Cloud (ex: sa-brazil-1, la-south-2)',
    icon: <Globe className="w-3.5 h-3.5 text-[#CF0A2C] shrink-0" />
  },
  {
    id: 'alibaba_region',
    btnId: 'btn-container-alibabaregion',
    type: 'region',
    provider: 'alibaba',
    category: 'region',
    label: 'Alibaba Region',
    badge: 'Alibaba',
    badgeColor: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
    description: 'Região Alibaba Cloud (ex: ap-southeast-1, eu-central-1)',
    icon: <Globe className="w-3.5 h-3.5 text-[#FF6A00] shrink-0" />
  },
  {
    id: 'compartment',
    btnId: 'btn-container-compartment',
    type: 'compartment',
    provider: 'oci',
    category: 'scope',
    label: 'Compartment',
    badge: 'OCI',
    badgeColor: 'text-red-400 bg-red-500/10 border-red-500/20',
    description: 'Compartimento OCI',
    icon: <Network className="w-3.5 h-3.5 text-red-500 shrink-0" />
  },
  {
    id: 'on_premise',
    btnId: 'btn-container-onpremise',
    type: 'on_premise',
    provider: 'onprem',
    category: 'infra',
    label: 'On-Premise',
    badge: 'Datacenter',
    badgeColor: 'text-slate-400 bg-slate-500/10 border-slate-500/20',
    description: 'Rede Local / Datacenter',
    icon: <Server className="w-3.5 h-3.5 text-slate-400 shrink-0" />
  },
  {
    id: 'cluster',
    btnId: 'btn-container-cluster',
    type: 'cluster',
    provider: 'generic',
    category: 'infra',
    label: 'Cluster',
    badge: 'K8s / ECS',
    badgeColor: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
    description: 'Kubernetes / Container Cluster',
    icon: <Boxes className="w-3.5 h-3.5 text-blue-500 shrink-0" />
  },
  {
    id: 'ai_stack',
    btnId: 'btn-container-aistack',
    type: 'ai_stack',
    provider: 'generic',
    category: 'infra',
    label: 'AI / GenAI Stack',
    badge: 'LLM & Agents',
    badgeColor: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
    description: 'Agrupamento para Modelos de IA, Agentes e Bancos Vetoriais',
    icon: <Sparkles className="w-3.5 h-3.5 text-purple-400 shrink-0" />
  },
  {
    id: 'app',
    btnId: 'btn-container-app',
    type: 'app',
    provider: 'generic',
    category: 'infra',
    label: 'App',
    badge: 'Aplicação',
    badgeColor: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
    description: 'Fronteira lógica de aplicação',
    icon: <AppWindow className="w-3.5 h-3.5 text-purple-500 shrink-0" />
  },
  {
    id: 'generic',
    btnId: 'btn-container-generico',
    type: 'generic',
    provider: 'generic',
    category: 'infra',
    label: 'Generico',
    badge: 'Genérico',
    badgeColor: 'text-teal-400 bg-teal-500/10 border-teal-500/20',
    description: 'Container genérico livre',
    icon: <Box className="w-3.5 h-3.5 text-teal-500 shrink-0" />
  },
  // C4 Model Boundaries
  {
    id: 'c4_boundary_enterprise',
    btnId: 'btn-container-c4enterprise',
    type: 'c4_boundary_enterprise',
    provider: 'c4',
    category: 'scope',
    label: 'C4 Enterprise Boundary',
    badge: 'C4 L1 Context',
    badgeColor: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
    description: 'Fronteira corporativa / limite da organização',
    icon: <Globe className="w-3.5 h-3.5 text-blue-500 shrink-0" />
  },
  {
    id: 'c4_boundary_system',
    btnId: 'btn-container-c4system',
    type: 'c4_boundary_system',
    provider: 'c4',
    category: 'scope',
    label: 'C4 System Boundary',
    badge: 'C4 L2 Container',
    badgeColor: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
    description: 'Fronteira do Software System agrupando containers',
    icon: <Boxes className="w-3.5 h-3.5 text-sky-500 shrink-0" />
  },
  {
    id: 'c4_boundary_container',
    btnId: 'btn-container-c4container',
    type: 'c4_boundary_container',
    provider: 'c4',
    category: 'scope',
    label: 'C4 Container Boundary',
    badge: 'C4 L3 Component',
    badgeColor: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
    description: 'Fronteira de Container agrupando componentes internos',
    icon: <AppWindow className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
  },
  // ArchiMate Groups & Plateaus
  {
    id: 'archimate_group',
    btnId: 'btn-container-archimategroup',
    type: 'archimate_group',
    provider: 'archimate',
    category: 'scope',
    label: 'ArchiMate Group',
    badge: 'ArchiMate',
    badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    description: 'Agrupamento visual ou conceitual de elementos ArchiMate',
    icon: <Layers className="w-3.5 h-3.5 text-amber-500 shrink-0" />
  },
  {
    id: 'archimate_plateau',
    btnId: 'btn-container-archimateplateau',
    type: 'archimate_plateau',
    provider: 'archimate',
    category: 'scope',
    label: 'ArchiMate Plateau',
    badge: 'ArchiMate',
    badgeColor: 'text-pink-400 bg-pink-500/10 border-pink-500/20',
    description: 'Fronteira de Estado Arquitetural (Baseline / Target / Transition)',
    icon: <FolderKanban className="w-3.5 h-3.5 text-pink-500 shrink-0" />
  },
  // TOGAF ADM & Continuum
  {
    id: 'togaf_adm_phase',
    btnId: 'btn-container-togafphase',
    type: 'togaf_adm_phase',
    provider: 'togaf',
    category: 'scope',
    label: 'TOGAF ADM Phase Boundary',
    badge: 'TOGAF ADM',
    badgeColor: 'text-teal-400 bg-teal-500/10 border-teal-500/20',
    description: 'Fronteira de Fase ADM (Fase A, B, C, D, E, F, G ou H)',
    icon: <Sparkles className="w-3.5 h-3.5 text-teal-500 shrink-0" />
  },
  {
    id: 'asg',
    btnId: 'btn-container-asg',
    type: 'asg',
    provider: 'aws',
    category: 'scope',
    label: 'Auto Scaling Group',
    badge: 'AWS ASG',
    badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    description: 'Escalonamento automático AWS',
    icon: <Zap className="w-3.5 h-3.5 text-amber-500 shrink-0" />
  },
  {
    id: 'aws_account',
    btnId: 'btn-container-awsaccount',
    type: 'aws_account',
    provider: 'aws',
    category: 'scope',
    label: 'AWS Account',
    badge: 'Conta AWS',
    badgeColor: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
    description: 'Fronteira de conta AWS',
    icon: <Shield className="w-3.5 h-3.5 text-orange-500 shrink-0" />
  },
  {
    id: 'resource_group',
    btnId: 'btn-container-azurerg',
    type: 'resource_group',
    provider: 'azure',
    category: 'scope',
    label: 'Azure Resource Group',
    badge: 'Azure',
    badgeColor: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
    description: 'Grupo de recursos Azure',
    icon: <FolderKanban className="w-3.5 h-3.5 text-sky-500 shrink-0" />
  },
  {
    id: 'azure_subscription',
    btnId: 'btn-container-azuresubscription',
    type: 'azure_subscription',
    provider: 'azure',
    category: 'scope',
    label: 'Azure Subscription',
    badge: 'Azure',
    badgeColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
    description: 'Fronteira de assinatura Azure',
    icon: <Shield className="w-3.5 h-3.5 text-cyan-500 shrink-0" />
  },
  {
    id: 'azure_subnet',
    btnId: 'btn-container-azuresubnet',
    type: 'subnet',
    provider: 'azure',
    category: 'subnet',
    label: 'Azure Subnet',
    badge: 'Azure VNet',
    badgeColor: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
    description: 'Sub-rede (Subnet) da Azure Virtual Network',
    icon: <Box className="w-3.5 h-3.5 text-sky-500 shrink-0" />
  },
  {
    id: 'oci_subnet',
    btnId: 'btn-container-ocisubnet',
    type: 'subnet',
    provider: 'oci',
    category: 'subnet',
    label: 'OCI Subnet',
    badge: 'OCI VCN',
    badgeColor: 'text-red-400 bg-red-500/10 border-red-500/20',
    description: 'Sub-rede (Subnet) da Oracle Cloud VCN',
    icon: <Box className="w-3.5 h-3.5 text-red-500 shrink-0" />
  },
  {
    id: 'gcp_subnet',
    btnId: 'btn-container-gcpsubnet',
    type: 'subnet',
    provider: 'gcp',
    category: 'subnet',
    label: 'GCP Subnet',
    badge: 'GCP VPC',
    badgeColor: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
    description: 'Sub-rede (Subnetwork) da Google Cloud VPC',
    icon: <Box className="w-3.5 h-3.5 text-blue-500 shrink-0" />
  },
  {
    id: 'aws_subnet',
    btnId: 'btn-container-awssubnet',
    type: 'subnet',
    provider: 'aws',
    category: 'subnet',
    label: 'AWS Subnet',
    badge: 'AWS VPC',
    badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    description: 'Sub-rede (Subnet) da Amazon VPC',
    icon: <Box className="w-3.5 h-3.5 text-amber-500 shrink-0" />
  },
  {
    id: 'magalu_subnet',
    btnId: 'btn-container-magalusubnet',
    type: 'subnet',
    provider: 'magalu',
    category: 'subnet',
    label: 'MGC Subnet',
    badge: 'MGC VPC',
    badgeColor: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
    description: 'Sub-rede (Subnet) da MGC VPC',
    icon: <Box className="w-3.5 h-3.5 text-[#0086FF] shrink-0" />
  },
  {
    id: 'huawei_subnet',
    btnId: 'btn-container-huaweisubnet',
    type: 'subnet',
    provider: 'huawei',
    category: 'subnet',
    label: 'Huawei Subnet',
    badge: 'Huawei VPC',
    badgeColor: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
    description: 'Sub-rede (Subnet) da Huawei Cloud VPC',
    icon: <Box className="w-3.5 h-3.5 text-[#CF0A2C] shrink-0" />
  },
  {
    id: 'alibaba_subnet',
    btnId: 'btn-container-alibabasubnet',
    type: 'subnet',
    provider: 'alibaba',
    category: 'subnet',
    label: 'Alibaba VSwitch',
    badge: 'Alibaba VPC',
    badgeColor: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
    description: 'Sub-rede (VSwitch) da Alibaba Cloud VPC',
    icon: <Box className="w-3.5 h-3.5 text-[#FF6A00] shrink-0" />
  }
];

interface SidebarCatalogProps {
  containers?: DiagramContainer[];
  onAddNode: (icon: CloudIconDefinition) => void;
  onAddContainer: (type: ContainerType, provider: CloudProvider, customCidr?: string) => void;
  onGroupByCloud?: (provider?: CloudProvider | 'all') => void;
  isConnectingMode: boolean;
  setIsConnectingMode: (active: boolean) => void;
  theme?: 'dark' | 'light';
  isCollapsed?: boolean;
  onToggleCollapse?: (collapsed: boolean) => void;
}

export const SidebarCatalog: React.FC<SidebarCatalogProps> = ({
  containers = [],
  onAddNode,
  onAddContainer,
  onGroupByCloud,
  isConnectingMode,
  setIsConnectingMode,
  theme = 'dark',
  isCollapsed: controlledIsCollapsed,
  onToggleCollapse
}) => {
  const { language, tr } = useLanguage();
  const isLight = theme === 'light';

  const getLocalizedContainerOption = (opt: ContainerOptionItem) => {
    const map: Record<string, { label?: string; badge?: string; description: string }> = {
      aws_region: { description: tr('Região AWS (ex: us-east-1, sa-east-1)', 'AWS Region (e.g. us-east-1, sa-east-1)', 'Región AWS (ej: us-east-1, sa-east-1)') },
      azure_region: { description: tr('Região Azure (ex: East US, Brazil South)', 'Azure Region (e.g. East US, Brazil South)', 'Región Azure (ej: East US, Brazil South)') },
      gcp_region: { description: tr('Região GCP (ex: us-central1, southamerica-east1)', 'GCP Region (e.g. us-central1, southamerica-east1)', 'Región GCP (ej: us-central1, southamerica-east1)') },
      oci_region: { description: tr('Região OCI (ex: us-ashburn-1, sa-saopaulo-1)', 'OCI Region (e.g. us-ashburn-1, sa-saopaulo-1)', 'Región OCI (ej: us-ashburn-1, sa-saopaulo-1)') },
      magalu_region: { description: tr('Região MGC (ex: br-se1, br-ne1)', 'MGC Region (e.g. br-se1, br-ne1)', 'Región MGC (ej: br-se1, br-ne1)') },
      huawei_region: { description: tr('Região Huawei Cloud (ex: sa-brazil-1, la-south-2)', 'Huawei Cloud Region (e.g. sa-brazil-1, la-south-2)', 'Región Huawei Cloud (ej: sa-brazil-1, la-south-2)') },
      alibaba_region: { description: tr('Região Alibaba Cloud (ex: ap-southeast-1, eu-central-1)', 'Alibaba Cloud Region (e.g. ap-southeast-1, eu-central-1)', 'Región Alibaba Cloud (ej: ap-southeast-1, eu-central-1)') },
      compartment: { description: tr('Compartimento OCI', 'OCI Compartment', 'Compartimento OCI') },
      on_premise: { description: tr('Rede Local / Datacenter', 'Local Network / Datacenter', 'Red Local / Datacenter') },
      cluster: { description: tr('Kubernetes / Cluster de Containers', 'Kubernetes / Container Cluster', 'Kubernetes / Clúster de Contenedores') },
      ai_stack: { description: tr('Agrupamento para Modelos de IA, Agentes e Bancos Vetoriais', 'Group for AI Models, Agents & Vector Databases', 'Agrupación para Modelos de IA, Agentes y Bases Vectoriales') },
      app: { badge: tr('Aplicação', 'App', 'Aplicación'), description: tr('Fronteira lógica de aplicação', 'Logical application boundary', 'Frontera lógica de aplicación') },
      generic: { label: tr('Genérico', 'Generic', 'Genérico'), badge: tr('Genérico', 'Generic', 'Genérico'), description: tr('Container genérico livre', 'Free generic container', 'Contenedor genérico libre') },
      c4_boundary_enterprise: { description: tr('Fronteira corporativa / limite da organização', 'Enterprise / organization boundary', 'Frontera corporativa / límite de la organización') },
      c4_boundary_system: { description: tr('Fronteira do Software System agrupando containers', 'Software System boundary grouping containers', 'Frontera de Software System agrupando contenedores') },
      c4_boundary_container: { description: tr('Fronteira de Container agrupando componentes internos', 'Container boundary grouping internal components', 'Frontera de Contenedor agrupando componentes internos') },
      archimate_group: { description: tr('Agrupamento visual ou conceitual de elementos ArchiMate', 'Visual or conceptual ArchiMate element group', 'Agrupación visual o conceptual de elementos ArchiMate') },
      archimate_plateau: { description: tr('Fronteira de Estado Arquitetural (Baseline / Target / Transition)', 'Architectural State Boundary (Baseline / Target / Transition)', 'Frontera de Estado Arquitectónico (Baseline / Target / Transition)') },
      togaf_adm_phase: { description: tr('Fronteira de Fase ADM (Fase A, B, C, D, E, F, G ou H)', 'ADM Phase Boundary (Phase A, B, C, D, E, F, G or H)', 'Frontera de Fase ADM (Fase A, B, C, D, E, F, G o H)') },
      asg: { description: tr('Escalonamento automático AWS', 'AWS automatic scaling group', 'Escalado automático AWS') },
      aws_account: { badge: tr('Conta AWS', 'AWS Account', 'Cuenta AWS'), description: tr('Fronteira de conta AWS', 'AWS account boundary', 'Frontera de cuenta AWS') },
      resource_group: { description: tr('Grupo de recursos Azure', 'Azure Resource Group', 'Grupo de recursos Azure') },
      azure_subscription: { description: tr('Fronteira de assinatura Azure', 'Azure subscription boundary', 'Frontera de suscripción Azure') },
      azure_subnet: { description: tr('Sub-rede (Subnet) da Azure Virtual Network', 'Azure Virtual Network Subnet', 'Subred (Subnet) de Azure Virtual Network') },
      oci_subnet: { description: tr('Sub-rede (Subnet) da Oracle Cloud VCN', 'Oracle Cloud VCN Subnet', 'Subred (Subnet) de Oracle Cloud VCN') },
      gcp_subnet: { description: tr('Sub-rede (Subnetwork) da Google Cloud VPC', 'Google Cloud VPC Subnetwork', 'Subred (Subnetwork) de Google Cloud VPC') },
      aws_subnet: { description: tr('Sub-rede (Subnet) da Amazon VPC', 'Amazon VPC Subnet', 'Subred (Subnet) de Amazon VPC') },
      magalu_subnet: { description: tr('Sub-rede (Subnet) da MGC VPC', 'MGC VPC Subnet', 'Subred (Subnet) de MGC VPC') },
      huawei_subnet: { description: tr('Sub-rede (Subnet) da Huawei Cloud VPC', 'Huawei Cloud VPC Subnet', 'Subred (Subnet) de Huawei Cloud VPC') },
      alibaba_subnet: { description: tr('Sub-rede (VSwitch) da Alibaba Cloud VPC', 'Alibaba Cloud VPC VSwitch', 'Subred (VSwitch) de Alibaba Cloud VPC') },
    };
    const localized = map[opt.id];
    return {
      ...opt,
      label: localized?.label || opt.label,
      badge: localized?.badge || opt.badge,
      description: localized?.description || opt.description,
    };
  };
  const [internalCollapsed, setInternalCollapsed] = useState(false);
  const isCollapsed = controlledIsCollapsed !== undefined ? controlledIsCollapsed : internalCollapsed;
  const setIsCollapsed = (collapsed: boolean) => {
    setInternalCollapsed(collapsed);
    onToggleCollapse?.(collapsed);
  };
  const [selectedProvider, setSelectedProvider] = useState<CloudProvider | 'ai' | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isNetworkDropdownOpen, setIsNetworkDropdownOpen] = useState(false);
  const [isSubnetDropdownOpen, setIsSubnetDropdownOpen] = useState(false);
  const [isContainerListDropdownOpen, setIsContainerListDropdownOpen] = useState(false);
  const [selectedContainerOptionId, setSelectedContainerOptionId] = useState<string>('aws_region');
  const [draggingIconKey, setDraggingIconKey] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const subnetDropdownRef = useRef<HTMLDivElement>(null);
  const containerDropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const categoryScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkCategoryScroll = () => {
    if (categoryScrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = categoryScrollRef.current;
      setCanScrollLeft(scrollLeft > 2);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 2);
    }
  };

  useEffect(() => {
    checkCategoryScroll();
    const el = categoryScrollRef.current;
    if (el) {
      el.addEventListener('scroll', checkCategoryScroll);
      window.addEventListener('resize', checkCategoryScroll);
      return () => {
        el.removeEventListener('scroll', checkCategoryScroll);
        window.removeEventListener('resize', checkCategoryScroll);
      };
    }
  }, []);

  const scrollCategories = (direction: 'left' | 'right') => {
    if (categoryScrollRef.current) {
      const scrollAmount = 140;
      categoryScrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
      setTimeout(checkCategoryScroll, 300);
    }
  };

  // Quick search shortcut listeners (/ or Ctrl+K / Cmd+K)
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement as HTMLElement | null;
      const isInputActive =
        activeEl &&
        (activeEl.tagName === 'INPUT' ||
          activeEl.tagName === 'TEXTAREA' ||
          activeEl.isContentEditable);

      // Ctrl+K or Cmd+K
      if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        setIsCollapsed(false);
        setTimeout(() => {
          searchInputRef.current?.focus();
          searchInputRef.current?.select();
        }, 60);
        return;
      }

      // '/' shortcut to quick-focus search when not inside an input field
      if (e.key === '/' && !isInputActive) {
        e.preventDefault();
        setIsCollapsed(false);
        setTimeout(() => {
          searchInputRef.current?.focus();
          searchInputRef.current?.select();
        }, 60);
        return;
      }

      // Escape inside search input clears and unfocuses
      if (e.key === 'Escape' && activeEl === searchInputRef.current) {
        searchInputRef.current?.blur();
        if (searchTerm) setSearchTerm('');
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [searchTerm]);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, icon: CloudIconDefinition) => {
    e.dataTransfer.setData('application/json', JSON.stringify(icon));
    e.dataTransfer.effectAllowed = 'copy';
    setDraggingIconKey(icon.key);

    // Create custom ghost drag preview element
    const ghost = document.createElement('div');
    ghost.style.position = 'fixed';
    ghost.style.top = '-1000px';
    ghost.style.left = '-1000px';
    ghost.style.pointerEvents = 'none';
    ghost.style.zIndex = '99999';
    ghost.className = `flex items-center space-x-3 px-3.5 py-2.5 rounded-xl border-2 border-dashed shadow-2xl backdrop-blur-md opacity-90 ${
      isLight 
        ? 'bg-white/95 border-blue-500 text-slate-900 shadow-blue-500/30' 
        : 'bg-[#12141A]/95 border-blue-400 text-slate-100 shadow-blue-500/40'
    }`;
    
    ghost.innerHTML = `
      <div style="width: 32px; height: 32px; display: flex; align-items: center; justify-content: center;">
        ${icon.svg}
      </div>
      <div style="display: flex; flex-direction: column;">
        <span style="font-size: 12px; font-weight: 800; color: ${isLight ? '#0f172a' : '#f8fafc'};">${icon.name}</span>
        <span style="font-size: 9px; font-weight: 800; text-transform: uppercase; color: ${icon.brandColor || '#3b82f6'};">${icon.provider === 'magalu' ? 'MGC' : icon.provider === 'huawei' ? 'Huawei' : icon.provider === 'alibaba' ? 'Alibaba' : icon.provider}</span>
      </div>
    `;
    
    document.body.appendChild(ghost);
    e.dataTransfer.setDragImage(ghost, 45, 25);

    setTimeout(() => {
      if (ghost.parentNode) {
        ghost.parentNode.removeChild(ghost);
      }
    }, 0);
  };

  const handleDragEnd = () => {
    setDraggingIconKey(null);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsNetworkDropdownOpen(false);
      }
      if (subnetDropdownRef.current && !subnetDropdownRef.current.contains(event.target as Node)) {
        setIsSubnetDropdownOpen(false);
      }
      if (containerDropdownRef.current && !containerDropdownRef.current.contains(event.target as Node)) {
        setIsContainerListDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getVpcButtonText = () => {
    switch (selectedProvider) {
      case 'aws': return 'AWS Network';
      case 'azure': return 'Azure Network';
      case 'gcp': return 'GCP Network';
      case 'oci': return 'OCI Network';
      case 'magalu': return 'MGC VPC';
      case 'huawei': return 'Huawei VPC';
      case 'alibaba': return 'Alibaba VPC';
      case 'onprem': return 'On-Prem Network';
      case 'c4': return 'C4 System Boundary';
      case 'archimate': return 'ArchiMate Boundary';
      case 'togaf': return 'TOGAF ADM Boundary';
      default: return 'Network';
    }
  };

  const getSubnetButtonText = () => {
    switch (selectedProvider) {
      case 'aws': return 'AWS Subnet';
      case 'azure': return 'Azure Subnet';
      case 'gcp': return 'GCP Subnet';
      case 'oci': return 'OCI Subnet';
      case 'magalu': return 'MGC Subnet';
      case 'huawei': return 'Huawei Subnet';
      case 'alibaba': return 'Alibaba VSwitch';
      case 'onprem': return 'On-Prem VLAN';
      case 'c4': return 'C4 Container Boundary';
      case 'archimate': return 'ArchiMate Group';
      case 'togaf': return 'TOGAF Phase';
      default: return 'Subnet';
    }
  };

  const filteredIcons = CLOUD_ICONS.filter((icon) => {
    let matchesProvider = false;
    if (selectedProvider === 'all') {
      matchesProvider = true;
    } else if (selectedProvider === 'ai') {
      matchesProvider = icon.category === 'ai' || icon.key.startsWith('ai_');
    } else if (selectedProvider === 'magalu') {
      matchesProvider = icon.provider === 'magalu';
    } else if (selectedProvider === 'huawei') {
      matchesProvider = icon.provider === 'huawei';
    } else if (selectedProvider === 'alibaba') {
      matchesProvider = icon.provider === 'alibaba';
    } else if (selectedProvider === 'onprem') {
      matchesProvider = icon.provider === 'onprem';
    } else if (selectedProvider === 'c4') {
      matchesProvider = icon.provider === 'c4';
    } else if (selectedProvider === 'archimate') {
      matchesProvider = icon.provider === 'archimate';
    } else if (selectedProvider === 'togaf') {
      matchesProvider = icon.provider === 'togaf';
    } else {
      matchesProvider = icon.provider === selectedProvider || icon.provider === 'generic';
    }

    const matchesCategory = selectedCategory === 'all' || icon.category === selectedCategory;
    const matchesSearch = icon.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (icon.description || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                          icon.key.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesProvider && matchesCategory && matchesSearch;
  });

  const isAiView = selectedCategory === 'ai' || selectedProvider === 'ai';
  const isC4View = selectedProvider === 'c4';
  const isArchimateView = selectedProvider === 'archimate';
  const isTogafView = selectedProvider === 'togaf';

  const groupedAiIcons = useMemo(() => {
    if (!isAiView) return null;

    const groupDefs = [
      { key: 'Modelos Fundacionais & LLMs', label: tr('Modelos Fundacionais & LLMs', 'Foundation Models & LLMs', 'Modelos Fundacionales y LLMs') },
      { key: 'Aceleração & Inferência', label: tr('Aceleração & Inferência', 'Acceleration & Inference', 'Aceleración e Inferencia') },
      { key: 'Bancos Vetoriais & RAG', label: tr('Bancos Vetoriais & RAG', 'Vector Databases & RAG', 'Bases Vectoriales y RAG') },
      { key: 'Agentes & Orquestração', label: tr('Agentes & Orquestração', 'Agents & Orchestration', 'Agentes y Orquestación') },
      { key: 'Pesquisa & Plataformas', label: tr('Pesquisa & Plataformas', 'Search & Platforms', 'Búsqueda y Plataformas') },
      { key: 'Multimodal & Geração', label: tr('Multimodal & Geração', 'Multimodal & Generation', 'Multimodal y Generación') },
      { key: 'Nuvem & Outros Serviços de IA', label: tr('Nuvem & Outros Serviços de IA', 'Cloud & Other AI Services', 'Nube y Otros Servicios de IA') },
    ];

    const map: Record<string, CloudIconDefinition[]> = {};
    groupDefs.forEach((g) => { map[g.key] = []; });

    filteredIcons.forEach((icon) => {
      let g = icon.aiGroup;
      if (!g) {
        if (icon.provider !== 'generic') {
          g = 'Nuvem & Outros Serviços de IA';
        } else {
          g = 'Modelos Fundacionais & LLMs';
        }
      }
      if (!map[g]) map[g] = [];
      map[g].push(icon);
    });

    return groupDefs
      .map((g) => ({ name: g.label, icons: map[g.key] || [] }))
      .filter((grp) => grp.icons.length > 0);
  }, [isAiView, filteredIcons, language]);

  const groupedC4Icons = useMemo(() => {
    if (!isC4View) return null;
    const groupDefs = [
      { key: 'l1', label: tr('Nível 1: Contexto de Sistema (System Context)', 'Level 1: System Context', 'Nivel 1: Contexto de Sistema (System Context)') },
      { key: 'l2', label: tr('Nível 2: Containers de Software (Containers)', 'Level 2: Software Containers', 'Nivel 2: Contenedores de Software (Containers)') },
      { key: 'l3', label: tr('Nível 3: Componentes de Aplicação (Components)', 'Level 3: Application Components', 'Nivel 3: Componentes de Aplicación (Components)') },
      { key: 'l4', label: tr('Nível 4: Código & Interfaces (Code)', 'Level 4: Code & Interfaces', 'Nivel 4: Código e Interfaces (Code)') }
    ];
    const map: Record<string, CloudIconDefinition[]> = { l1: [], l2: [], l3: [], l4: [] };

    filteredIcons.forEach((icon) => {
      const k = icon.key;
      if (k.startsWith('c4_person') || k.startsWith('c4_software_system') || k.startsWith('c4_external_system')) {
        map.l1.push(icon);
      } else if (k.startsWith('c4_container')) {
        map.l2.push(icon);
      } else if (k.startsWith('c4_component')) {
        map.l3.push(icon);
      } else if (k.startsWith('c4_code')) {
        map.l4.push(icon);
      } else {
        map.l1.push(icon);
      }
    });

    return groupDefs
      .map((g) => ({ name: g.label, color: '#1168BD', icons: map[g.key] || [] }))
      .filter((grp) => grp.icons.length > 0);
  }, [isC4View, filteredIcons, language]);

  const groupedArchimateIcons = useMemo(() => {
    if (!isArchimateView) return null;
    const groupDefs = [
      { key: 'motivation', color: '#8B5CF6', label: tr('Camada de Motivação & Estratégia', 'Motivation & Strategy Layer', 'Capa de Motivación y Estrategia') },
      { key: 'business', color: '#CA8A04', label: tr('Camada de Negócio (Business Layer)', 'Business Layer', 'Capa de Negocio (Business Layer)') },
      { key: 'application', color: '#0284C7', label: tr('Camada de Aplicação (Application Layer)', 'Application Layer', 'Capa de Aplicación (Application Layer)') },
      { key: 'technology', color: '#16A34A', label: tr('Camada de Tecnologia (Technology Layer)', 'Technology Layer', 'Capa de Tecnología (Technology Layer)') },
      { key: 'implementation', color: '#DB2777', label: tr('Implementação & Migração (Implementation Layer)', 'Implementation & Migration Layer', 'Implementación y Migración (Implementation Layer)') }
    ];
    const map: Record<string, CloudIconDefinition[]> = {
      motivation: [],
      business: [],
      application: [],
      technology: [],
      implementation: []
    };

    filteredIcons.forEach((icon) => {
      const k = icon.key;
      if (k.includes('stakeholder') || k.includes('driver') || k.includes('goal') || k.includes('principle') || k.includes('requirement') || k.includes('capability') || k.includes('value_stream')) {
        map.motivation.push(icon);
      } else if (k.includes('business')) {
        map.business.push(icon);
      } else if (k.includes('app_') || k.includes('data_object')) {
        map.application.push(icon);
      } else if (k.includes('node') || k.includes('device') || k.includes('system_software') || k.includes('artifact') || k.includes('comm_network')) {
        map.technology.push(icon);
      } else if (k.includes('work_package') || k.includes('plateau') || k.includes('gap')) {
        map.implementation.push(icon);
      } else {
        map.application.push(icon);
      }
    });

    return groupDefs
      .map((g) => ({
        name: g.label,
        color: g.color,
        icons: map[g.key] || []
      }))
      .filter((grp) => grp.icons.length > 0);
  }, [isArchimateView, filteredIcons, language]);

  const groupedTogafIcons = useMemo(() => {
    if (!isTogafView) return null;
    const groupDefs = [
      { key: 'bb', label: tr('Blocos de Construção (ABB & SBB)', 'Building Blocks (ABB & SBB)', 'Bloques de Construcción (ABB y SBB)') },
      { key: 'ab', label: tr('Fases ADM: Visão & Negócio (A & B)', 'ADM Phases: Vision & Business (A & B)', 'Fases ADM: Visión y Negocio (A y B)') },
      { key: 'cd', label: tr('Fases ADM: Sistemas de Informação & Tecnologia (C & D)', 'ADM Phases: Information Systems & Technology (C & D)', 'Fases ADM: Sistemas de Información y Tecnología (C y D)') },
      { key: 'efgh', label: tr('Fases ADM: Oportunidades, Migração & Governança (E, F, G, H)', 'ADM Phases: Opportunities, Migration & Governance (E, F, G, H)', 'Fases ADM: Oportunidades, Migración y Gobernanza (E, F, G, H)') }
    ];
    const map: Record<string, CloudIconDefinition[]> = { bb: [], ab: [], cd: [], efgh: [] };

    filteredIcons.forEach((icon) => {
      const k = icon.key;
      if (k === 'togaf_abb' || k === 'togaf_sbb') {
        map.bb.push(icon);
      } else if (k === 'togaf_phase_a' || k === 'togaf_phase_b') {
        map.ab.push(icon);
      } else if (k === 'togaf_phase_c' || k === 'togaf_phase_d') {
        map.cd.push(icon);
      } else {
        map.efgh.push(icon);
      }
    });

    return groupDefs
      .map((g) => ({ name: g.label, color: '#0D9488', icons: map[g.key] || [] }))
      .filter((grp) => grp.icons.length > 0);
  }, [isTogafView, filteredIcons, language]);

  if (isCollapsed) {
    return (
      <aside
        id="sidebar-catalog-collapsed"
        className={`w-12 border-r flex flex-col items-center py-4 select-none transition-all duration-200 z-20 ${
          isLight ? 'bg-[#F8FCFD] border-[#ADE8F4] text-[#03045E]' : 'bg-[#020B24] border-[#023E8A]/40 text-slate-300'
        }`}
      >
        <button
          onClick={() => setIsCollapsed(false)}
          className={`p-2 rounded-xl transition-all shadow-md border ${
            isLight
              ? 'bg-[#ADE8F4]/30 hover:bg-[#ADE8F4]/60 text-[#023E8A] border-[#ADE8F4]'
              : 'bg-[#023E8A]/30 hover:bg-[#023E8A]/50 text-[#48CAE4] border-[#0077B6]/30'
          }`}
          title={tr(
            'Expandir Ferramentas & Catálogo (clique para abrir)',
            'Expand Canvas Tools & Catalog (click to open)',
            'Expandir Herramientas y Catálogo (clic para abrir)'
          )}
        >
          <ChevronRight className="w-5 h-5 text-[#0077B6] dark:text-[#48CAE4]" />
        </button>

        <div className="flex-1 flex flex-col items-center justify-center space-y-6">
          <Box className={`w-4 h-4 ${isLight ? 'text-[#023E8A]' : 'text-[#48CAE4]'}`} />
          <span
            className={`text-[10px] font-bold uppercase tracking-widest whitespace-nowrap ${
              isLight ? 'text-[#03045E]' : 'text-[#ADE8F4]'
            }`}
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            {tr('Ferramentas & Catálogo', 'Canvas Tools & Catalog', 'Herramientas y Catálogo')}
          </span>
        </div>
      </aside>
    );
  }

  return (
    <aside id="sidebar-catalog" className={`w-80 border-r flex flex-col h-full z-20 shadow-xl select-none transition-colors ${
      isLight ? 'bg-[#F8FCFD] border-[#ADE8F4] text-[#03045E]' : 'bg-[#020B24] border-[#023E8A]/40 text-slate-100'
    }`}>
      {/* Quick Action Tools: Containers & Connector */}
      <div className={`p-3 border-b space-y-2 ${
        isLight ? 'border-[#ADE8F4]/80 bg-[#ADE8F4]/15' : 'border-[#023E8A]/30 bg-[#03045E]/30'
      }`}>
        <div className="flex items-center justify-between px-1">
          <span className={`text-[10px] font-bold uppercase tracking-wider block ${
            isLight ? 'text-slate-900' : 'text-slate-500'
          }`}>
            {tr('Ferramentas & Fronteiras', 'Canvas Tools & Boundaries', 'Herramientas y Fronteras')}
          </span>
          <button
            onClick={() => setIsCollapsed(true)}
            className={`p-1.5 rounded-lg border transition-all ${
              isLight
                ? 'hover:bg-slate-200 text-slate-800 border-slate-300'
                : 'hover:bg-white/10 text-slate-300 border-white/10'
            }`}
            title={tr('Recolher painel de ferramentas para a esquerda', 'Collapse Canvas Tools panel', 'Contraer panel de herramientas')}
          >
            <ChevronLeft className="w-4 h-4 text-blue-500" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            id="btn-toggle-connector"
            onClick={() => setIsConnectingMode(!isConnectingMode)}
            className={`flex items-center justify-center space-x-1.5 px-3 py-2 rounded-md text-xs font-semibold border transition-all ${
              isConnectingMode
                ? 'bg-blue-600 border-blue-400 text-white shadow-lg shadow-blue-600/30'
                : isLight
                ? 'bg-white border-slate-300 hover:bg-slate-50 text-slate-900 font-bold'
                : 'bg-white/5 border-white/10 hover:bg-white/10 text-slate-200'
            }`}
          >
            <ArrowRightLeft className="w-3.5 h-3.5 text-amber-500" />
            <span>
              {isConnectingMode
                ? tr('Modo Conexão', 'Connecting Mode', 'Modo Conexión')
                : tr('Conectar Nós', 'Connect Nodes', 'Conectar Nodos')}
            </span>
          </button>

          {/* VPC / VNet / VCN Boundary Selector Button with Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              id="btn-add-vpc"
              title={tr('Rede (Network Boundary)', 'Network Boundary', 'Red (Network Boundary)')}
              onClick={() => {
                if (selectedProvider === 'all' || selectedProvider === 'generic') {
                  setIsNetworkDropdownOpen(!isNetworkDropdownOpen);
                } else {
                  onAddContainer('vpc', selectedProvider);
                }
              }}
              className={`w-full flex items-center justify-between border px-2.5 py-2 rounded-md text-xs font-semibold transition-all ${
                isLight
                  ? 'bg-white hover:bg-slate-50 border-slate-300 text-slate-900'
                  : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-200'
              }`}
            >
              <div className="flex items-center space-x-1.5 truncate">
                <Layers className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                <span className="truncate">{getVpcButtonText()}</span>
              </div>
              <ChevronDown
                className={`w-3 h-3 transition-transform duration-150 shrink-0 ${
                  isLight ? 'text-slate-700' : 'text-slate-400'
                } ${isNetworkDropdownOpen ? 'rotate-180' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setIsNetworkDropdownOpen(!isNetworkDropdownOpen);
                }}
              />
            </button>

            {/* Network Provider Dropdown Popover */}
            {isNetworkDropdownOpen && (
              <div className={`absolute top-full left-0 right-0 mt-1 border rounded-lg shadow-2xl z-50 py-1 divide-y ${
                isLight ? 'bg-white border-slate-300 divide-slate-200' : 'bg-[#1A1D24] border-white/15 divide-white/5'
              }`}>
                <div className={`px-2 py-1 text-[9px] font-bold uppercase tracking-wider ${
                  isLight ? 'text-slate-800' : 'text-slate-400'
                }`}>
                  {tr('Selecione a Rede (Network Boundary)', 'Select Network Boundary', 'Selecciona la Red (Network Boundary)')}
                </div>

                <div className="py-1">
                  <button
                    onClick={() => {
                      onAddContainer('vpc', 'aws');
                      setIsNetworkDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 flex items-center justify-between text-xs transition-colors ${
                      isLight ? 'hover:bg-slate-100 text-slate-900' : 'hover:bg-white/10 text-slate-200'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-amber-500 inline-block"></span>
                      <span className={`font-semibold ${isLight ? 'text-amber-950' : 'text-amber-300'}`}>AWS VPC</span>
                    </div>
                    <span className={`text-[10px] ${isLight ? 'text-slate-600 font-medium' : 'text-slate-500'}`}>Virtual Private Cloud</span>
                  </button>

                  <button
                    onClick={() => {
                      onAddContainer('vpc', 'azure');
                      setIsNetworkDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 flex items-center justify-between text-xs transition-colors ${
                      isLight ? 'hover:bg-slate-100 text-slate-900' : 'hover:bg-white/10 text-slate-200'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-sky-500 inline-block"></span>
                      <span className={`font-semibold ${isLight ? 'text-sky-950' : 'text-sky-300'}`}>Azure VNet</span>
                    </div>
                    <span className={`text-[10px] ${isLight ? 'text-slate-600 font-medium' : 'text-slate-500'}`}>Virtual Network</span>
                  </button>

                  <button
                    onClick={() => {
                      onAddContainer('vpc', 'gcp');
                      setIsNetworkDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 flex items-center justify-between text-xs transition-colors ${
                      isLight ? 'hover:bg-slate-100 text-slate-900' : 'hover:bg-white/10 text-slate-200'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
                      <span className={`font-semibold ${isLight ? 'text-emerald-950' : 'text-emerald-300'}`}>GCP VPC</span>
                    </div>
                    <span className={`text-[10px] ${isLight ? 'text-slate-600 font-medium' : 'text-slate-500'}`}>Virtual Private Cloud</span>
                  </button>

                  <button
                    onClick={() => {
                      onAddContainer('vpc', 'oci');
                      setIsNetworkDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 flex items-center justify-between text-xs transition-colors ${
                      isLight ? 'hover:bg-slate-100 text-slate-900' : 'hover:bg-white/10 text-slate-200'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-red-500 inline-block"></span>
                      <span className={`font-semibold ${isLight ? 'text-red-950' : 'text-red-300'}`}>OCI VCN</span>
                    </div>
                    <span className={`text-[10px] ${isLight ? 'text-slate-600 font-medium' : 'text-slate-500'}`}>Virtual Cloud Network</span>
                  </button>

                  <button
                    onClick={() => {
                      onAddContainer('vpc', 'magalu');
                      setIsNetworkDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 flex items-center justify-between text-xs transition-colors ${
                      isLight ? 'hover:bg-slate-100 text-slate-900' : 'hover:bg-white/10 text-slate-200'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-[#0086FF] inline-block"></span>
                      <span className={`font-semibold ${isLight ? 'text-blue-950' : 'text-sky-300'}`}>MGC VPC</span>
                    </div>
                    <span className={`text-[10px] ${isLight ? 'text-slate-600 font-medium' : 'text-slate-500'}`}>Virtual Private Cloud</span>
                  </button>

                  <button
                    onClick={() => {
                      onAddContainer('vpc', 'huawei');
                      setIsNetworkDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 flex items-center justify-between text-xs transition-colors ${
                      isLight ? 'hover:bg-slate-100 text-slate-900' : 'hover:bg-white/10 text-slate-200'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-[#CF0A2C] inline-block"></span>
                      <span className={`font-semibold ${isLight ? 'text-rose-950' : 'text-rose-300'}`}>Huawei VPC</span>
                    </div>
                    <span className={`text-[10px] ${isLight ? 'text-slate-600 font-medium' : 'text-slate-500'}`}>Virtual Private Cloud</span>
                  </button>

                  <button
                    onClick={() => {
                      onAddContainer('vpc', 'alibaba');
                      setIsNetworkDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 flex items-center justify-between text-xs transition-colors ${
                      isLight ? 'hover:bg-slate-100 text-slate-900' : 'hover:bg-white/10 text-slate-200'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-[#FF6A00] inline-block"></span>
                      <span className={`font-semibold ${isLight ? 'text-orange-950' : 'text-orange-300'}`}>Alibaba VPC</span>
                    </div>
                    <span className={`text-[10px] ${isLight ? 'text-slate-600 font-medium' : 'text-slate-500'}`}>Virtual Private Cloud</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-0.5 relative" ref={subnetDropdownRef}>
          <button
            id="btn-add-subnet"
            onClick={() => {
              if (selectedProvider === 'all' || selectedProvider === 'generic' || selectedProvider === 'ai') {
                setIsSubnetDropdownOpen(!isSubnetDropdownOpen);
              } else {
                onAddContainer('subnet', selectedProvider);
              }
            }}
            className={`w-full flex items-center justify-between space-x-1 px-2 py-1.5 rounded-md text-xs font-semibold border transition-all ${
              isLight
                ? 'bg-white hover:bg-slate-100 border-slate-300 text-slate-900'
                : 'bg-white/5 hover:bg-white/10 border-white/5 text-slate-300'
            }`}
            title={tr(
              'Adicionar Subnet (AWS, Azure, GCP, OCI, MGC, Huawei ou Alibaba)',
              'Add Subnet (AWS, Azure, GCP, OCI, MGC, Huawei or Alibaba)',
              'Agregar Subnet (AWS, Azure, GCP, OCI, MGC, Huawei o Alibaba)'
            )}
          >
            <div className="flex items-center space-x-1.5 truncate">
              <Box className={`w-3.5 h-3.5 shrink-0 ${
                selectedProvider === 'aws' ? 'text-amber-500' :
                selectedProvider === 'azure' ? 'text-sky-500' :
                selectedProvider === 'gcp' ? 'text-blue-500' :
                selectedProvider === 'oci' ? 'text-red-500' :
                selectedProvider === 'magalu' ? 'text-[#0086FF]' :
                selectedProvider === 'huawei' ? 'text-[#CF0A2C]' :
                selectedProvider === 'alibaba' ? 'text-[#FF6A00]' :
                'text-emerald-500'
              }`} />
              <span className="truncate">{getSubnetButtonText()}</span>
            </div>
            <ChevronDown
              className={`w-3 h-3 transition-transform duration-150 shrink-0 ${
                isLight ? 'text-slate-700' : 'text-slate-400'
              } ${isSubnetDropdownOpen ? 'rotate-180' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                setIsSubnetDropdownOpen(!isSubnetDropdownOpen);
              }}
            />
          </button>

          {/* Subnet Provider Options Dropdown Popover */}
          {isSubnetDropdownOpen && (
            <div
              className={`absolute top-full left-0 mt-1 w-64 border rounded-lg shadow-2xl z-50 py-1 divide-y max-h-80 overflow-y-auto ${
                isLight
                  ? 'bg-white border-slate-300 divide-slate-200 text-slate-900'
                  : 'bg-[#1A1D24] border-white/15 divide-white/5 text-slate-200'
              }`}
            >
              <div className={`px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider ${
                isLight ? 'text-slate-800' : 'text-slate-400'
              }`}>
                {tr('Opções de Subnet por Nuvem', 'Subnet Options by Cloud', 'Opciones de Subnet por Nube')}
              </div>

              <div className="py-1">
                {/* Azure Subnet */}
                <button
                  id="btn-add-subnet-azure"
                  onClick={() => {
                    onAddContainer('subnet', 'azure');
                    setIsSubnetDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-1.5 flex items-center justify-between text-xs transition-colors ${
                    isLight ? 'hover:bg-slate-100 text-slate-900' : 'hover:bg-white/10 text-slate-200'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-sky-500 inline-block shrink-0"></span>
                    <span className={`font-semibold ${isLight ? 'text-sky-950' : 'text-sky-300'}`}>Azure Subnet</span>
                  </div>
                  <span className={`text-[10px] ${isLight ? 'text-slate-600 font-medium' : 'text-slate-500'}`}>VNet Subnet</span>
                </button>

                {/* OCI Subnet */}
                <button
                  id="btn-add-subnet-oci"
                  onClick={() => {
                    onAddContainer('subnet', 'oci');
                    setIsSubnetDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-1.5 flex items-center justify-between text-xs transition-colors ${
                    isLight ? 'hover:bg-slate-100 text-slate-900' : 'hover:bg-white/10 text-slate-200'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-red-500 inline-block shrink-0"></span>
                    <span className={`font-semibold ${isLight ? 'text-red-950' : 'text-red-300'}`}>OCI Subnet</span>
                  </div>
                  <span className={`text-[10px] ${isLight ? 'text-slate-600 font-medium' : 'text-slate-500'}`}>VCN Subnet</span>
                </button>

                {/* GCP Subnet */}
                <button
                  id="btn-add-subnet-gcp"
                  onClick={() => {
                    onAddContainer('subnet', 'gcp');
                    setIsSubnetDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-1.5 flex items-center justify-between text-xs transition-colors ${
                    isLight ? 'hover:bg-slate-100 text-slate-900' : 'hover:bg-white/10 text-slate-200'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500 inline-block shrink-0"></span>
                    <span className={`font-semibold ${isLight ? 'text-blue-950' : 'text-blue-300'}`}>GCP Subnet</span>
                  </div>
                  <span className={`text-[10px] ${isLight ? 'text-slate-600 font-medium' : 'text-slate-500'}`}>VPC Subnetwork</span>
                </button>

                {/* AWS Subnet */}
                <button
                  id="btn-add-subnet-aws"
                  onClick={() => {
                    onAddContainer('subnet', 'aws');
                    setIsSubnetDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-1.5 flex items-center justify-between text-xs transition-colors ${
                    isLight ? 'hover:bg-slate-100 text-slate-900' : 'hover:bg-white/10 text-slate-200'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-amber-500 inline-block shrink-0"></span>
                    <span className={`font-semibold ${isLight ? 'text-amber-950' : 'text-amber-300'}`}>AWS Subnet</span>
                  </div>
                  <span className={`text-[10px] ${isLight ? 'text-slate-600 font-medium' : 'text-slate-500'}`}>VPC Subnet</span>
                </button>

                {/* MGC Subnet */}
                <button
                  id="btn-add-subnet-magalu"
                  onClick={() => {
                    onAddContainer('subnet', 'magalu');
                    setIsSubnetDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-1.5 flex items-center justify-between text-xs transition-colors ${
                    isLight ? 'hover:bg-slate-100 text-slate-900' : 'hover:bg-white/10 text-slate-200'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-[#0086FF] inline-block shrink-0"></span>
                    <span className={`font-semibold ${isLight ? 'text-blue-950' : 'text-sky-300'}`}>MGC Subnet</span>
                  </div>
                  <span className={`text-[10px] ${isLight ? 'text-slate-600 font-medium' : 'text-slate-500'}`}>MGC VPC Subnet</span>
                </button>

                {/* Huawei Subnet */}
                <button
                  id="btn-add-subnet-huawei"
                  onClick={() => {
                    onAddContainer('subnet', 'huawei');
                    setIsSubnetDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-1.5 flex items-center justify-between text-xs transition-colors ${
                    isLight ? 'hover:bg-slate-100 text-slate-900' : 'hover:bg-white/10 text-slate-200'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-[#CF0A2C] inline-block shrink-0"></span>
                    <span className={`font-semibold ${isLight ? 'text-rose-950' : 'text-rose-300'}`}>Huawei Subnet</span>
                  </div>
                  <span className={`text-[10px] ${isLight ? 'text-slate-600 font-medium' : 'text-slate-500'}`}>Huawei VPC Subnet</span>
                </button>

                {/* Alibaba VSwitch */}
                <button
                  id="btn-add-subnet-alibaba"
                  onClick={() => {
                    onAddContainer('subnet', 'alibaba');
                    setIsSubnetDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-1.5 flex items-center justify-between text-xs transition-colors ${
                    isLight ? 'hover:bg-slate-100 text-slate-900' : 'hover:bg-white/10 text-slate-200'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-[#FF6A00] inline-block shrink-0"></span>
                    <span className={`font-semibold ${isLight ? 'text-orange-950' : 'text-orange-300'}`}>Alibaba VSwitch</span>
                  </div>
                  <span className={`text-[10px] ${isLight ? 'text-slate-600 font-medium' : 'text-slate-500'}`}>VPC VSwitch</span>
                </button>
              </div>
            </div>
          )}

          {/* Container Scopes / Groups List Dropdown */}
          <div className="relative" ref={containerDropdownRef}>
            {(() => {
              const currentContainerOption = (() => {
                if (selectedContainerOptionId) {
                  const found = CONTAINER_OPTIONS.find((o) => o.id === selectedContainerOptionId);
                  if (found) return found;
                }
                if (selectedProvider === 'aws') return CONTAINER_OPTIONS.find((o) => o.id === 'aws_region') || CONTAINER_OPTIONS[0];
                if (selectedProvider === 'azure') return CONTAINER_OPTIONS.find((o) => o.id === 'azure_region') || CONTAINER_OPTIONS[0];
                if (selectedProvider === 'gcp') return CONTAINER_OPTIONS.find((o) => o.id === 'gcp_region') || CONTAINER_OPTIONS[0];
                if (selectedProvider === 'oci') return CONTAINER_OPTIONS.find((o) => o.id === 'oci_region') || CONTAINER_OPTIONS[0];
                if (selectedProvider === 'magalu') return CONTAINER_OPTIONS.find((o) => o.id === 'magalu_region') || CONTAINER_OPTIONS[0];
                if (selectedProvider === 'huawei') return CONTAINER_OPTIONS.find((o) => o.id === 'huawei_region') || CONTAINER_OPTIONS[0];
                if (selectedProvider === 'alibaba') return CONTAINER_OPTIONS.find((o) => o.id === 'alibaba_region') || CONTAINER_OPTIONS[0];
                return CONTAINER_OPTIONS.find((o) => o.id === 'aws_region') || CONTAINER_OPTIONS[0];
              })();

              const localizedOptions = CONTAINER_OPTIONS.map(getLocalizedContainerOption);
              const regions = localizedOptions.filter((o) => o.category === 'region');
              const scopes = localizedOptions.filter((o) => o.category === 'scope');
              const subnets = localizedOptions.filter((o) => o.category === 'subnet');
              const infra = localizedOptions.filter((o) => o.category === 'infra');

              return (
                <>
                  <button
                    id="btn-add-compartment"
                    type="button"
                    onClick={() => setIsContainerListDropdownOpen(!isContainerListDropdownOpen)}
                    className={`w-full flex items-center justify-between space-x-1 px-2 py-1.5 rounded-md text-xs font-semibold border transition-all ${
                      isLight
                        ? 'bg-white hover:bg-slate-100 border-slate-300 text-slate-900'
                        : 'bg-white/5 hover:bg-white/10 border-white/5 text-slate-300'
                    }`}
                    title={tr(
                      'Grupos (Regiões, Contas, Compartimentos, Clusters)',
                      'Groups (Regions, Accounts, Compartments, Clusters)',
                      'Grupos (Regiones, Cuentas, Compartimentos, Clústeres)'
                    )}
                  >
                    <div className="flex items-center space-x-1.5 truncate">
                      <Boxes className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                      <span className="truncate">{tr('Grupos', 'Groups', 'Grupos')}</span>
                    </div>
                    <ChevronDown
                      className={`w-3 h-3 transition-transform duration-150 shrink-0 ${
                        isLight ? 'text-slate-700' : 'text-slate-400'
                      } ${isContainerListDropdownOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {/* Dropdown Menu List with all options categorized */}
                  {isContainerListDropdownOpen && (
                    <div
                      className={`absolute top-full right-0 mt-1 w-64 border rounded-lg shadow-2xl z-50 py-1.5 divide-y max-h-80 overflow-y-auto ${
                        isLight
                          ? 'bg-white border-slate-300 divide-slate-200 text-slate-900'
                          : 'bg-[#1A1D24] border-white/15 divide-white/5 text-slate-200'
                      }`}
                    >
                      <div className="px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
                        <span>{tr('Regiões & Escopos Cloud', 'Cloud Regions & Scopes', 'Regiones y Alcances Cloud')}</span>
                        <span className="text-[9px] font-mono font-semibold px-1 rounded bg-slate-500/10">
                          {CONTAINER_OPTIONS.length} {tr('opções', 'options', 'opciones')}
                        </span>
                      </div>

                      {/* Section 1: Regiões de Nuvem (Cloud Regions) */}
                      <div className="py-1">
                        <div className={`px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider flex items-center justify-between ${
                          isLight ? 'text-blue-900' : 'text-blue-400'
                        }`}>
                          <span>{tr('Regiões de Nuvem (Regions)', 'Cloud Regions', 'Regiones de Nube (Regions)')}</span>
                          <span className="text-[8px] font-mono bg-blue-500/10 px-1 rounded">7 {tr('nuvens', 'clouds', 'nubes')}</span>
                        </div>
                        <div className="space-y-0.5 mt-0.5">
                          {regions.map((opt) => (
                            <button
                              key={opt.id}
                              id={opt.btnId}
                              type="button"
                              onClick={() => {
                                setSelectedContainerOptionId(opt.id);
                                onAddContainer(opt.type, opt.provider);
                                setIsContainerListDropdownOpen(false);
                              }}
                              className={`w-full text-left px-2.5 py-1.5 flex items-center justify-between text-xs transition-colors group ${
                                isLight ? 'hover:bg-slate-100' : 'hover:bg-white/10'
                              }`}
                            >
                              <div className="flex items-center space-x-2 truncate pr-1">
                                {opt.icon}
                                <div className="truncate">
                                  <div className="font-semibold text-xs truncate leading-tight group-hover:text-blue-500 transition-colors">
                                    {opt.label}
                                  </div>
                                  <div className={`text-[10px] truncate ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                                    {opt.description}
                                  </div>
                                </div>
                              </div>
                              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border shrink-0 ${opt.badgeColor}`}>
                                {opt.badge}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Section 2: Escopos de Nuvem & Contas */}
                      <div className="py-1">
                        <div className={`px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                          isLight ? 'text-slate-600' : 'text-slate-400'
                        }`}>
                          {tr('Escopos de Nuvem & Grupos', 'Cloud Scopes & Groups', 'Alcances de Nube y Grupos')}
                        </div>
                        <div className="space-y-0.5 mt-0.5">
                          {scopes.map((opt) => (
                            <button
                              key={opt.id}
                              id={opt.btnId}
                              type="button"
                              onClick={() => {
                                setSelectedContainerOptionId(opt.id);
                                onAddContainer(opt.type, opt.provider);
                                setIsContainerListDropdownOpen(false);
                              }}
                              className={`w-full text-left px-2.5 py-1.5 flex items-center justify-between text-xs transition-colors group ${
                                isLight ? 'hover:bg-slate-100' : 'hover:bg-white/10'
                              }`}
                            >
                              <div className="flex items-center space-x-2 truncate pr-1">
                                {opt.icon}
                                <div className="truncate">
                                  <div className="font-semibold text-xs truncate leading-tight group-hover:text-blue-500 transition-colors">
                                    {opt.label}
                                  </div>
                                  <div className={`text-[10px] truncate ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                                    {opt.description}
                                  </div>
                                </div>
                              </div>
                              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border shrink-0 ${opt.badgeColor}`}>
                                {opt.badge}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Section 3: Sub-redes */}
                      <div className="py-1">
                        <div className={`px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                          isLight ? 'text-slate-600' : 'text-slate-400'
                        }`}>
                          {tr('Subnets por Nuvem', 'Subnets by Cloud', 'Subnets por Nube')}
                        </div>
                        <div className="space-y-0.5 mt-0.5">
                          {subnets.map((opt) => (
                            <button
                              key={opt.id}
                              id={opt.btnId}
                              type="button"
                              onClick={() => {
                                setSelectedContainerOptionId(opt.id);
                                onAddContainer(opt.type, opt.provider);
                                setIsContainerListDropdownOpen(false);
                              }}
                              className={`w-full text-left px-2.5 py-1.5 flex items-center justify-between text-xs transition-colors group ${
                                isLight ? 'hover:bg-slate-100' : 'hover:bg-white/10'
                              }`}
                            >
                              <div className="flex items-center space-x-2 truncate pr-1">
                                {opt.icon}
                                <div className="truncate">
                                  <div className="font-semibold text-xs truncate leading-tight group-hover:text-blue-500 transition-colors">
                                    {opt.label}
                                  </div>
                                  <div className={`text-[10px] truncate ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                                    {opt.description}
                                  </div>
                                </div>
                              </div>
                              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border shrink-0 ${opt.badgeColor}`}>
                                {opt.badge}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Section 4: Infraestrutura & Aplicações */}
                      <div className="py-1">
                        <div className={`px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                          isLight ? 'text-slate-600' : 'text-slate-400'
                        }`}>
                          {tr('Infraestrutura & Aplicações', 'Infrastructure & Applications', 'Infraestructura y Aplicaciones')}
                        </div>
                        <div className="space-y-0.5 mt-0.5">
                          {infra.map((opt) => (
                            <button
                              key={opt.id}
                              id={opt.btnId}
                              type="button"
                              onClick={() => {
                                setSelectedContainerOptionId(opt.id);
                                onAddContainer(opt.type, opt.provider);
                                setIsContainerListDropdownOpen(false);
                              }}
                              className={`w-full text-left px-2.5 py-1.5 flex items-center justify-between text-xs transition-colors group ${
                                isLight ? 'hover:bg-slate-100' : 'hover:bg-white/10'
                              }`}
                            >
                              <div className="flex items-center space-x-2 truncate pr-1">
                                {opt.icon}
                                <div className="truncate">
                                  <div className="font-semibold text-xs truncate leading-tight group-hover:text-blue-500 transition-colors">
                                    {opt.label}
                                  </div>
                                  <div className={`text-[10px] truncate ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                                    {opt.description}
                                  </div>
                                </div>
                              </div>
                              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border shrink-0 ${opt.badgeColor}`}>
                                {opt.badge}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </>
              );
            })()}
          </div>
        </div>

        {/* Cloud Group Containers Section (AWS, Azure, GCP, OCI) */}
        <div className={`pt-2 mt-1 border-t space-y-1.5 ${isLight ? 'border-slate-200' : 'border-white/10'}`}>
          <div className="flex items-center justify-between px-0.5">
            <span className={`text-[10px] font-bold uppercase tracking-wider block ${
              isLight ? 'text-slate-900' : 'text-slate-400'
            }`}>
              {tr('Grupo por Cloud', 'Group by Cloud', 'Grupo por Nube')}
            </span>
            <span className={`text-[9px] font-semibold px-1.5 py-0.2 rounded ${
              isLight ? 'bg-blue-100 text-blue-800' : 'bg-blue-500/20 text-blue-300'
            }`}>
              {tr('Containers', 'Containers', 'Contenedores')}
            </span>
          </div>

          {/* Individual Cloud Group Buttons: AWS, Azure, GCP, OCI, MGC, Huawei, Alibaba, On-Premise */}
          <div className="grid grid-cols-4 gap-1 pt-0.5">
            {/* AWS */}
            <button
              id="btn-group-aws"
              onClick={() => onGroupByCloud ? onGroupByCloud('aws') : onAddContainer('cloud_group', 'aws')}
              className={`flex flex-col items-center justify-center py-1.5 px-0.5 rounded-md border text-center transition-all group ${
                isLight
                  ? 'bg-white hover:bg-amber-50 border-slate-300 hover:border-amber-500 text-slate-900 shadow-sm'
                  : 'bg-white/5 hover:bg-amber-500/10 border-white/10 hover:border-amber-500/50 text-slate-200'
              }`}
              title={tr('Container AWS (com título e ícone no topo à esquerda)', 'AWS Container (with top-left title & icon)', 'Contenedor AWS (con título e ícono arriba a la izquierda)')}
            >
              <div 
                className="w-4 h-4 mb-0.5 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform"
                dangerouslySetInnerHTML={{ __html: getCloudLogoSvg('aws') }}
              />
              <span className="text-[9px] font-extrabold text-[#FF9900]">AWS</span>
            </button>

            {/* Azure */}
            <button
              id="btn-group-azure"
              onClick={() => onGroupByCloud ? onGroupByCloud('azure') : onAddContainer('cloud_group', 'azure')}
              className={`flex flex-col items-center justify-center py-1.5 px-0.5 rounded-md border text-center transition-all group ${
                isLight
                  ? 'bg-white hover:bg-sky-50 border-slate-300 hover:border-sky-500 text-slate-900 shadow-sm'
                  : 'bg-white/5 hover:bg-sky-500/10 border-white/10 hover:border-sky-500/50 text-slate-200'
              }`}
              title={tr('Container Azure (com título e ícone no topo à esquerda)', 'Azure Container (with top-left title & icon)', 'Contenedor Azure (con título e ícono arriba a la izquierda)')}
            >
              <div 
                className="w-4 h-4 mb-0.5 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform"
                dangerouslySetInnerHTML={{ __html: getCloudLogoSvg('azure') }}
              />
              <span className="text-[9px] font-extrabold text-[#0078D4]">Azure</span>
            </button>

            {/* GCP */}
            <button
              id="btn-group-gcp"
              onClick={() => onGroupByCloud ? onGroupByCloud('gcp') : onAddContainer('cloud_group', 'gcp')}
              className={`flex flex-col items-center justify-center py-1.5 px-0.5 rounded-md border text-center transition-all group ${
                isLight
                  ? 'bg-white hover:bg-blue-50 border-slate-300 hover:border-blue-500 text-slate-900 shadow-sm'
                  : 'bg-white/5 hover:bg-blue-500/10 border-white/10 hover:border-blue-500/50 text-slate-200'
              }`}
              title={tr('Container GCP (com título e ícone no topo à esquerda)', 'GCP Container (with top-left title & icon)', 'Contenedor GCP (con título e ícono arriba a la izquierda)')}
            >
              <div 
                className="w-4 h-4 mb-0.5 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform"
                dangerouslySetInnerHTML={{ __html: getCloudLogoSvg('gcp') }}
              />
              <span className="text-[9px] font-extrabold text-[#4285F4]">GCP</span>
            </button>

            {/* OCI */}
            <button
              id="btn-group-oci"
              onClick={() => onGroupByCloud ? onGroupByCloud('oci') : onAddContainer('cloud_group', 'oci')}
              className={`flex flex-col items-center justify-center py-1.5 px-0.5 rounded-md border text-center transition-all group ${
                isLight
                  ? 'bg-white hover:bg-red-50 border-slate-300 hover:border-red-500 text-slate-900 shadow-sm'
                  : 'bg-white/5 hover:bg-red-500/10 border-white/10 hover:border-red-500/50 text-slate-200'
              }`}
              title={tr('Container OCI (com título e ícone no topo à esquerda)', 'OCI Container (with top-left title & icon)', 'Contenedor OCI (con título e ícono arriba a la izquierda)')}
            >
              <div 
                className="w-4 h-4 mb-0.5 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform"
                dangerouslySetInnerHTML={{ __html: getCloudLogoSvg('oci') }}
              />
              <span className="text-[9px] font-extrabold text-[#C74634]">OCI</span>
            </button>

            {/* MGC */}
            <button
              id="btn-group-magalu"
              onClick={() => onGroupByCloud ? onGroupByCloud('magalu') : onAddContainer('cloud_group', 'magalu')}
              className={`flex flex-col items-center justify-center py-1.5 px-0.5 rounded-md border text-center transition-all group ${
                isLight
                  ? 'bg-white hover:bg-sky-50 border-slate-300 hover:border-[#0086FF] text-slate-900 shadow-sm'
                  : 'bg-white/5 hover:bg-[#0086FF]/15 border-white/10 hover:border-[#0086FF]/60 text-slate-200'
              }`}
              title={tr('Container MGC (com título e ícone no topo à esquerda)', 'MGC Container (with top-left title & icon)', 'Contenedor MGC (con título e ícono arriba a la izquierda)')}
            >
              <div
                className="w-4 h-4 mb-0.5 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform"
                dangerouslySetInnerHTML={{ __html: getCloudLogoSvg('magalu') }}
              />
              <span className="text-[9px] font-extrabold text-[#0086FF]">MGC</span>
            </button>

            {/* Huawei Cloud */}
            <button
              id="btn-group-huawei"
              onClick={() => onGroupByCloud ? onGroupByCloud('huawei') : onAddContainer('cloud_group', 'huawei')}
              className={`flex flex-col items-center justify-center py-1.5 px-0.5 rounded-md border text-center transition-all group ${
                isLight
                  ? 'bg-white hover:bg-rose-50 border-slate-300 hover:border-[#CF0A2C] text-slate-900 shadow-sm'
                  : 'bg-white/5 hover:bg-[#CF0A2C]/15 border-white/10 hover:border-[#CF0A2C]/60 text-slate-200'
              }`}
              title={tr('Container Huawei Cloud (com título e ícone no topo à esquerda)', 'Huawei Cloud Container (with top-left title & icon)', 'Contenedor Huawei Cloud (con título e ícono arriba a la izquierda)')}
            >
              <div
                className="w-4 h-4 mb-0.5 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform"
                dangerouslySetInnerHTML={{ __html: getCloudLogoSvg('huawei') }}
              />
              <span className="text-[9px] font-extrabold text-[#CF0A2C]">Huawei</span>
            </button>

            {/* Alibaba Cloud */}
            <button
              id="btn-group-alibaba"
              onClick={() => onGroupByCloud ? onGroupByCloud('alibaba') : onAddContainer('cloud_group', 'alibaba')}
              className={`flex flex-col items-center justify-center py-1.5 px-0.5 rounded-md border text-center transition-all group ${
                isLight
                  ? 'bg-white hover:bg-orange-50 border-slate-300 hover:border-[#FF6A00] text-slate-900 shadow-sm'
                  : 'bg-white/5 hover:bg-[#FF6A00]/15 border-white/10 hover:border-[#FF6A00]/60 text-slate-200'
              }`}
              title={tr('Container Alibaba Cloud (com título e ícone no topo à esquerda)', 'Alibaba Cloud Container (with top-left title & icon)', 'Contenedor Alibaba Cloud (con título e ícono arriba a la izquierda)')}
            >
              <div
                className="w-4 h-4 mb-0.5 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform"
                dangerouslySetInnerHTML={{ __html: getCloudLogoSvg('alibaba') }}
              />
              <span className="text-[9px] font-extrabold text-[#FF6A00]">Alibaba</span>
            </button>

            {/* On-Premise */}
            <button
              id="btn-group-onprem"
              onClick={() => onGroupByCloud ? onGroupByCloud('onprem') : onAddContainer('cloud_group', 'onprem')}
              className={`flex flex-col items-center justify-center py-1.5 px-0.5 rounded-md border text-center transition-all group ${
                isLight
                  ? 'bg-white hover:bg-slate-100 border-slate-300 hover:border-slate-500 text-slate-900 shadow-sm'
                  : 'bg-white/5 hover:bg-slate-500/10 border-white/10 hover:border-slate-400/50 text-slate-200'
              }`}
              title={tr('Container On-Premises (Datacenter / Infra Local)', 'On-Premises Container (Datacenter / Local Infra)', 'Contenedor On-Premises (Datacenter / Infra Local)')}
            >
              <div 
                className="w-4 h-4 mb-0.5 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform"
                dangerouslySetInnerHTML={{ __html: getCloudLogoSvg('onprem') }}
              />
              <span className="text-[9px] font-extrabold text-slate-500">On-Prem</span>
            </button>
          </div>
        </div>
      </div>

      {/* Cloud Provider Tabs */}
      <div className={`p-3 border-b ${isLight ? 'border-slate-200 bg-slate-50' : 'border-white/10 bg-[#12141A]'}`}>
        <div className={`flex items-center justify-between space-x-0.5 p-1 rounded-md border overflow-x-auto ${
          isLight ? 'bg-slate-200/80 border-slate-300' : 'bg-black/40 border-white/5'
        }`}>
          {[
            { id: 'all', label: tr('Todos', 'All', 'Todos') },
            { id: 'aws', label: 'AWS', color: isLight ? 'text-amber-900' : 'text-amber-400' },
            { id: 'azure', label: 'Azure', color: isLight ? 'text-sky-900' : 'text-sky-400' },
            { id: 'gcp', label: 'GCP', color: isLight ? 'text-emerald-900' : 'text-emerald-400' },
            { id: 'oci', label: 'OCI', color: isLight ? 'text-red-900' : 'text-red-400' },
            { id: 'magalu', label: 'MGC', color: isLight ? 'text-[#0066CC] font-extrabold' : 'text-[#38BDF8] font-extrabold' },
            { id: 'huawei', label: 'Huawei', color: isLight ? 'text-[#CF0A2C] font-extrabold' : 'text-[#F43F5E] font-extrabold' },
            { id: 'alibaba', label: 'Alibaba', color: isLight ? 'text-[#EA580C] font-extrabold' : 'text-[#FF8A3D] font-extrabold' },
            { id: 'ai', label: tr('IA', 'AI', 'IA'), color: isLight ? 'text-purple-900' : 'text-purple-300' },
            { id: 'onprem', label: 'On-Premise', color: isLight ? 'text-slate-900 font-extrabold' : 'text-slate-300 font-extrabold' },
            { id: 'c4', label: 'C4 Model', color: isLight ? 'text-blue-900 font-extrabold' : 'text-blue-400 font-extrabold' },
            { id: 'archimate', label: 'ArchiMate', color: isLight ? 'text-amber-900 font-extrabold' : 'text-amber-400 font-extrabold' },
            { id: 'togaf', label: 'TOGAF', color: isLight ? 'text-teal-900 font-extrabold' : 'text-teal-400 font-extrabold' },
            { id: 'generic', label: tr('Comuns', 'Common', 'Comunes'), color: isLight ? 'text-slate-700' : 'text-slate-400' },
          ].map((tab) => (
            <button
              key={tab.id}
              id={`tab-provider-${tab.id}`}
              onClick={() => setSelectedProvider(tab.id as any)}
              className={`flex-1 py-1 px-1.5 text-[10px] font-bold rounded transition-all text-center whitespace-nowrap ${
                selectedProvider === tab.id
                  ? isLight
                    ? 'bg-white text-slate-950 shadow border border-slate-300'
                    : 'bg-white/10 text-white shadow-sm border border-white/10'
                  : isLight
                  ? 'text-slate-800 hover:text-slate-950 hover:bg-slate-200/80'
                  : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
              }`}
            >
              <span className={tab.color || ''}>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative mt-2.5">
          <Search className={`w-3.5 h-3.5 absolute left-3 top-2.5 ${isLight ? 'text-slate-600' : 'text-slate-400'}`} />
          <input
            ref={searchInputRef}
            id="input-search-icons"
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={tr(
              'Buscar serviços (ex: OpenAI, Claude, Gemini, EC2)...',
              'Search services (e.g. OpenAI, Claude, Gemini, EC2)...',
              'Buscar servicios (ej: OpenAI, Claude, Gemini, EC2)...'
            )}
            className={`w-full border rounded-md pl-8 pr-14 py-1.5 text-xs outline-none transition-colors ${
              isLight
                ? 'bg-white border-slate-300 focus:border-blue-600 text-slate-950 placeholder-slate-500 font-medium'
                : 'bg-black/40 border-white/10 focus:border-blue-500 text-slate-200 placeholder-slate-500'
            }`}
          />
          <div className="absolute right-2 top-2 flex items-center space-x-1 pointer-events-none">
            <kbd className={`text-[10px] font-mono px-1.5 py-0.5 rounded border leading-none ${
              isLight
                ? 'bg-slate-100 text-slate-500 border-slate-300 shadow-xs'
                : 'bg-white/10 text-slate-400 border-white/10'
            }`}>
              Ctrl+K
            </kbd>
          </div>
        </div>
      </div>

      {/* Service Category Quick Filter Pills with Left & Right Navigation Arrows */}
      <div className={`px-1.5 py-1.5 border-b flex items-center space-x-1 ${
        isLight ? 'border-slate-200 bg-slate-50/50' : 'border-white/5 bg-black/20'
      }`}>
        <button
          type="button"
          id="btn-category-scroll-left"
          onClick={() => scrollCategories('left')}
          disabled={!canScrollLeft}
          className={`p-1 rounded-md transition-all shrink-0 ${
            canScrollLeft
              ? isLight
                ? 'hover:bg-slate-200 text-slate-700 hover:text-slate-950 shadow-xs active:scale-95'
                : 'hover:bg-white/10 text-slate-300 hover:text-white active:scale-95'
              : 'opacity-30 cursor-default text-slate-400'
          }`}
          title={tr('Rolar categorias para esquerda', 'Scroll categories left', 'Desplazar categorías a la izquierda')}
          aria-label={tr('Rolar categorias para esquerda', 'Scroll categories left', 'Desplazar categorías a la izquierda')}
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        <div
          ref={categoryScrollRef}
          className="flex-1 flex items-center space-x-1.5 overflow-x-auto no-scrollbar scroll-smooth py-0.5"
        >
          {[
            { id: 'all', label: tr('Todos', 'All', 'Todos') },
            { id: 'ai', label: tr('IA', 'AI', 'IA') },
            { id: 'compute', label: tr('Computação', 'Compute', 'Cómputo') },
            { id: 'storage', label: tr('Armazenamento', 'Storage', 'Almacenamiento') },
            { id: 'database', label: tr('Banco de Dados', 'Database', 'Base de Datos') },
            { id: 'analytics', label: tr('Analytics', 'Analytics', 'Analítica') },
            { id: 'networking', label: tr('Rede', 'Network', 'Red') },
            { id: 'security', label: tr('Segurança', 'Security', 'Seguridad') },
            { id: 'devops', label: 'DevOps' },
            { id: 'container', label: tr('Containers', 'Containers', 'Contenedores') }
          ].map((cat) => (
            <button
              key={cat.id}
              id={`tab-category-${cat.id}`}
              onClick={() => {
                setSelectedCategory(cat.id as any);
                const btn = document.getElementById(`tab-category-${cat.id}`);
                btn?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
              }}
              className={`whitespace-nowrap px-2.5 py-0.5 text-[10px] font-semibold rounded-full border transition-all ${
                selectedCategory === cat.id
                  ? isLight
                    ? 'bg-blue-600 border-blue-600 text-white font-bold shadow-sm'
                    : 'bg-blue-600/30 border-blue-500/50 text-blue-300'
                  : isLight
                  ? 'bg-white border-slate-300 text-slate-800 font-medium hover:text-slate-950 hover:bg-slate-100'
                  : 'bg-white/5 border-white/5 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          id="btn-category-scroll-right"
          onClick={() => scrollCategories('right')}
          disabled={!canScrollRight}
          className={`p-1 rounded-md transition-all shrink-0 ${
            canScrollRight
              ? isLight
                ? 'hover:bg-slate-200 text-slate-700 hover:text-slate-950 shadow-xs active:scale-95'
                : 'hover:bg-white/10 text-slate-300 hover:text-white active:scale-95'
              : 'opacity-30 cursor-default text-slate-400'
          }`}
          title={tr('Rolar categorias para direita', 'Scroll categories right', 'Desplazar categorías a la derecha')}
          aria-label={tr('Rolar categorias para direita', 'Scroll categories right', 'Desplazar categorías a la derecha')}
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Icons Catalog Grid */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3 custom-scrollbar">
        {filteredIcons.length === 0 ? (
          <div className={`text-center py-12 text-xs font-medium ${isLight ? 'text-slate-700' : 'text-slate-500'}`}>
            {tr(
              `Nenhum serviço em nuvem ou modelo encontrado para "${searchTerm}"`,
              `No cloud service or model found for "${searchTerm}"`,
              `No se encontró ningún servicio en la nube o modelo para "${searchTerm}"`
            )}
          </div>
        ) : ((isAiView && groupedAiIcons && groupedAiIcons.length > 0) ||
            (isC4View && groupedC4Icons && groupedC4Icons.length > 0) ||
            (isArchimateView && groupedArchimateIcons && groupedArchimateIcons.length > 0) ||
            (isTogafView && groupedTogafIcons && groupedTogafIcons.length > 0)) ? (
          /* AGRUPAMENTO DEDICADO (IA / C4 MODEL / ARCHIMATE / TOGAF) */
          <div className="space-y-4">
            {(((isAiView ? groupedAiIcons : isC4View ? groupedC4Icons : isArchimateView ? groupedArchimateIcons : groupedTogafIcons)) || []).map((group: any) => {
              const groupColor = group.color || '#8B5CF6';
              return (
                <div key={group.name} className="space-y-1.5">
                  <div className="flex items-center justify-between px-0.5 pt-1">
                    <div className="flex items-center space-x-1.5">
                      <span className="w-1.5 h-3 rounded-full" style={{ backgroundColor: groupColor }} />
                      <span className={`text-[11px] font-bold tracking-tight uppercase ${
                        isLight ? 'text-slate-900' : 'text-slate-200'
                      }`}>
                        {group.name}
                      </span>
                    </div>
                    <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded-full border ${
                      isLight ? 'bg-slate-100 border-slate-300 text-slate-800' : 'bg-white/10 border-white/20 text-slate-300'
                    }`}>
                      {group.icons.length}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {group.icons.map((icon: CloudIconDefinition) => (
                      <div
                        key={icon.key}
                        id={`icon-card-${icon.key}`}
                        onClick={() => onAddNode(icon)}
                        draggable
                        onDragStart={(e) => handleDragStart(e, icon)}
                        onDragEnd={handleDragEnd}
                        className={`group relative border rounded-lg p-2.5 flex flex-col items-center justify-between text-center cursor-pointer transition-all duration-150 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 ${
                          draggingIconKey === icon.key
                            ? 'opacity-40 border-dashed border-blue-500 scale-95 bg-blue-500/10 ring-2 ring-blue-500/30'
                            : isLight
                            ? 'bg-white border-slate-300 hover:border-blue-500 hover:bg-blue-50/40 text-slate-900 shadow-xs'
                            : 'bg-white/5 border-white/5 hover:border-blue-500/50 hover:bg-white/10 text-slate-200'
                        }`}
                      >
                        {/* Provider Badge */}
                        <span
                          className="absolute top-2 right-2 text-[8px] font-bold uppercase px-1.5 py-0.2 rounded opacity-90 group-hover:opacity-100"
                          style={{ backgroundColor: `${icon.brandColor}20`, color: icon.brandColor }}
                        >
                          {icon.provider === 'magalu' ? 'MGC' : icon.provider === 'huawei' ? 'Huawei' : icon.provider === 'alibaba' ? 'Alibaba' : icon.provider}
                        </span>

                        {/* SVG Icon */}
                        <div
                          className="w-10 h-10 my-1 flex items-center justify-center p-1 rounded group-hover:scale-105 transition-transform"
                          dangerouslySetInnerHTML={{ __html: icon.svg }}
                        />

                        {/* Label */}
                        <div className="w-full mt-1">
                          <span className={`block text-xs font-bold truncate ${
                            isLight ? 'text-slate-950 group-hover:text-blue-700' : 'text-slate-200 group-hover:text-white'
                          }`}>
                            {icon.name}
                          </span>
                          <span className={`block text-[10px] truncate mt-0.5 ${
                            isLight ? 'text-slate-700 font-medium' : 'text-slate-500'
                          }`} title={icon.description}>
                            {icon.description}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2">
              {filteredIcons.map((icon) => (
                <div
                  key={icon.key}
                  id={`icon-card-${icon.key}`}
                  onClick={() => onAddNode(icon)}
                  draggable
                  onDragStart={(e) => handleDragStart(e, icon)}
                  onDragEnd={handleDragEnd}
                  className={`group relative border rounded-lg p-2.5 flex flex-col items-center justify-between text-center cursor-pointer transition-all duration-150 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 ${
                    draggingIconKey === icon.key
                      ? 'opacity-40 border-dashed border-blue-500 scale-95 bg-blue-500/10 ring-2 ring-blue-500/30'
                      : isLight
                      ? 'bg-white border-slate-300 hover:border-blue-500 hover:bg-blue-50/50 text-slate-900'
                      : 'bg-white/5 border-white/5 hover:border-blue-500/50 hover:bg-white/10 text-slate-200'
                  }`}
                >
                  {/* Provider Badge */}
                  <span
                    className="absolute top-2 right-2 text-[9px] font-bold uppercase px-1.5 py-0.2 rounded opacity-90 group-hover:opacity-100"
                    style={{ backgroundColor: `${icon.brandColor}20`, color: icon.brandColor }}
                  >
                    {icon.provider === 'generic' && icon.category === 'ai' ? 'AI' : icon.provider === 'magalu' ? 'MGC' : icon.provider === 'huawei' ? 'Huawei' : icon.provider === 'alibaba' ? 'Alibaba' : icon.provider}
                  </span>

                  {/* SVG Icon */}
                  <div
                    className="w-10 h-10 my-1 flex items-center justify-center p-1 rounded group-hover:scale-105 transition-transform"
                    dangerouslySetInnerHTML={{ __html: icon.svg }}
                  />

                  {/* Label */}
                  <div className="w-full mt-1">
                    <span className={`block text-xs font-bold truncate ${
                      isLight ? 'text-slate-950 group-hover:text-blue-700' : 'text-slate-200 group-hover:text-white'
                    }`}>
                      {icon.name}
                    </span>
                    <span className={`block text-[10px] truncate mt-0.5 ${
                      isLight ? 'text-slate-700 font-medium' : 'text-slate-500'
                    }`} title={icon.description}>
                      {icon.description}
                    </span>
                  </div>
                </div>
              ))}
            </div>
        )}
      </div>

      {/* Footer Info */}
      <div className={`p-3 border-t text-[10px] flex items-center justify-between ${
        isLight ? 'bg-slate-100 border-slate-200 text-slate-800 font-medium' : 'bg-black/40 border-white/10 text-slate-500'
      }`}>
        <span>{tr('Clique ou arraste para o canvas', 'Click or drag to canvas', 'Haz clic o arrastra al lienzo')}</span>
        <span className="text-blue-600 font-bold">
          {filteredIcons.length} {tr('Serviços', 'Services', 'Servicios')}
        </span>
      </div>
    </aside>
  );
};
