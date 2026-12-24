import React, { useState } from 'react';
import {
  X,
  BookOpen,
  Search,
  Download,
  Terminal,
  Cloud,
  Sparkles,
  DollarSign,
  FileCode2,
  FileText,
  ShieldCheck,
  GitBranch,
  KeyRound,
  HelpCircle,
  CheckCircle2,
  ChevronRight,
  Zap,
  Network,
  Globe,
  Lock,
  Info
} from 'lucide-react';

import { LATEST_APP_VERSION } from '../data/changelogData';
import { useLanguage } from '../i18n/LanguageContext';

interface DocumentationModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme?: 'dark' | 'light';
  onOpenChangelog?: () => void;
  onOpenFeedback?: () => void;
}

type DocSectionId =
  | 'overview'
  | 'quickstart'
  | 'providers'
  | 'network'
  | 'global-map'
  | 'ai'
  | 'finops'
  | 'terraform'
  | 'proposals'
  | 'security'
  | 'versioning'
  | 'cloud-auth'
  | 'shortcuts'
  | 'faq';

interface DocNavCategory {
  title: string;
  items: {
    id: DocSectionId;
    label: string;
    icon: React.ElementType;
    badge?: string;
  }[];
}

export const DocumentationModal: React.FC<DocumentationModalProps> = ({
  isOpen,
  onClose,
  theme = 'dark',
  onOpenChangelog,
  onOpenFeedback
}) => {
  const { tr } = useLanguage();
  const isLight = theme === 'light';
  const [activeSection, setActiveSection] = useState<DocSectionId>('overview');
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const navCategories: DocNavCategory[] = [
    {
      title: tr('Visão Geral', 'Overview', 'Descripción General'),
      items: [
        { id: 'overview', label: tr('Sobre a Plataforma', 'About the Platform', 'Sobre la Plataforma'), icon: BookOpen },
        { id: 'quickstart', label: tr('Primeiros Passos', 'Quick Start', 'Primeros Pasos'), icon: Zap, badge: tr('Início', 'Start', 'Inicio') }
      ]
    },
    {
      title: tr('Arquitetura & Redes', 'Architecture & Networking', 'Arquitectura y Redes'),
      items: [
        { id: 'providers', label: tr('Provedores & Ícones', 'Providers & Icons', 'Proveedores e Íconos'), icon: Cloud },
        { id: 'network', label: tr('Redes & Conexões', 'Networks & Connections', 'Redes y Conexiones'), icon: Network },
        { id: 'global-map', label: tr('Mapa Global & DR', 'Global Map & DR', 'Mapa Global y DR'), icon: Globe, badge: tr('Novo', 'New', 'Nuevo') }
      ]
    },
    {
      title: tr('Recursos Avançados', 'Advanced Features', 'Funciones Avanzadas'),
      items: [
        { id: 'ai', label: tr('Inteligência Artificial', 'Artificial Intelligence', 'Inteligencia Artificial'), icon: Sparkles, badge: 'Gemini' },
        { id: 'finops', label: tr('FinOps & Custos', 'FinOps & Costs', 'FinOps y Costos'), icon: DollarSign },
        { id: 'terraform', label: 'Terraform IaC', icon: FileCode2 },
        { id: 'proposals', label: tr('Propostas Word (.docx)', 'Word Proposals (.docx)', 'Propuestas Word (.docx)'), icon: FileText, badge: tr('Novo', 'New', 'Nuevo') },
        { id: 'security', label: tr('Linter de Segurança', 'Security Linter', 'Linter de Seguridad'), icon: ShieldCheck },
        { id: 'versioning', label: tr('Abas de Versões', 'Version Tabs', 'Pestañas de Versiones'), icon: GitBranch }
      ]
    },
    {
      title: tr('Acesso & Referência', 'Access & Reference', 'Acceso y Referencia'),
      items: [
        { id: 'cloud-auth', label: tr('Nuvem, Auth & Drive', 'Cloud, Auth & Drive', 'Nube, Auth y Drive'), icon: KeyRound },
        { id: 'shortcuts', label: tr('Atalhos de Teclado', 'Keyboard Shortcuts', 'Atajos de Teclado'), icon: Terminal },
        { id: 'faq', label: tr('Perguntas Frequentes', 'Frequently Asked Questions', 'Preguntas Frecuentes'), icon: HelpCircle }
      ]
    }
  ];

  const handleDownloadDoc = () => {
    const element = document.createElement('a');
    element.setAttribute('href', '/DOCUMENTACAO.md');
    element.setAttribute('download', 'DOCUMENTACAO-MultiCloud-Canvas.md');
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredNavCategories = navCategories
    .map(cat => ({
      ...cat,
      items: normalizedQuery
        ? cat.items.filter(
            item =>
              item.label.toLowerCase().includes(normalizedQuery) ||
              cat.title.toLowerCase().includes(normalizedQuery) ||
              item.id.toLowerCase().includes(normalizedQuery)
          )
        : cat.items
    }))
    .filter(cat => cat.items.length > 0);

  return (
    <div
      id="modal-documentation"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-fadeIn select-none"
    >
      <div
        className={`w-full max-w-5xl h-[90vh] max-h-[820px] rounded-2xl border shadow-2xl flex flex-col overflow-hidden transition-all ${
          isLight
            ? 'bg-white border-slate-200 text-slate-900 shadow-slate-300/50'
            : 'bg-[#0E1118] border-white/10 text-slate-100 shadow-black/70'
        }`}
      >
        {/* Header */}
        <div
          className={`px-6 py-4 border-b flex items-center justify-between shrink-0 ${
            isLight ? 'border-slate-200 bg-slate-50/80' : 'border-white/10 bg-white/[0.02]'
          }`}
        >
          <div className="flex items-center space-x-3.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/20">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2.5">
                <h3 className="font-bold text-base tracking-tight">{tr('Manual do Produto & Documentação', 'Product Manual & Documentation', 'Manual del Producto y Documentación')}</h3>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                  {LATEST_APP_VERSION}
                </span>
              </div>
              <p className={`text-xs mt-0.5 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                {tr('Aprenda a criar diagramas, gerar Terraform, propostas Word e governança FinOps', 'Learn to design diagrams, generate Terraform, Word proposals, and FinOps governance', 'Aprende a crear diagramas, generar Terraform, propuestas Word y gobernanza FinOps')}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              id="btn-download-doc-md"
              type="button"
              onClick={handleDownloadDoc}
              title={tr('Baixar documentação completa em Markdown (.md)', 'Download full documentation in Markdown (.md)', 'Descargar documentación completa en Markdown (.md)')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all ${
                isLight
                  ? 'bg-white hover:bg-slate-100 border-slate-200 text-slate-700 shadow-sm'
                  : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300'
              }`}
            >
              <Download className="w-3.5 h-3.5 text-blue-500" />
              <span className="hidden sm:inline">{tr('Baixar .md', 'Download .md', 'Descargar .md')}</span>
            </button>

            <button
              id="btn-close-doc"
              type="button"
              onClick={onClose}
              className={`p-2 rounded-lg transition-colors ${
                isLight ? 'hover:bg-slate-200 text-slate-500' : 'hover:bg-white/10 text-slate-400'
              }`}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Subheader with Search */}
        <div
          className={`px-6 py-2.5 border-b flex items-center justify-between gap-4 shrink-0 ${
            isLight ? 'border-slate-100 bg-slate-50/40' : 'border-white/5 bg-white/[0.01]'
          }`}
        >
          <div className="relative flex-1 max-w-md">
            <Search className={`w-4 h-4 absolute left-3 top-2.5 ${isLight ? 'text-slate-400' : 'text-slate-500'}`} />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={tr('Pesquisar em tópicos da documentação...', 'Search documentation topics...', 'Buscar en los temas de documentación...')}
              className={`w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border focus:outline-none transition-all ${
                isLight
                  ? 'bg-white border-slate-200 focus:border-blue-500 text-slate-800'
                  : 'bg-white/5 border-white/10 focus:border-blue-500 text-slate-200'
              }`}
            />
          </div>

          <div className="flex items-center space-x-2 text-xs">
            {onOpenChangelog && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenChangelog();
                }}
                className="text-indigo-400 hover:underline font-semibold flex items-center space-x-1"
              >
                <span>{tr('Ver Changelog', 'View Changelog', 'Ver Changelog')}</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {/* Content Layout: Left Nav + Right Article */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left Navigation */}
          <aside
            className={`w-64 border-r overflow-y-auto shrink-0 p-3 space-y-4 ${
              isLight ? 'border-slate-200 bg-slate-50/50' : 'border-white/5 bg-white/[0.01]'
            }`}
          >
            {filteredNavCategories.map(category => (
              <div key={category.title} className="space-y-1">
                <div className="px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {category.title}
                </div>
                {category.items.map(item => {
                  const Icon = item.icon;
                  const isSelected = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      id={`doc-nav-${item.id}`}
                      type="button"
                      onClick={() => setActiveSection(item.id)}
                      className={`w-full text-left px-2.5 py-2 rounded-xl text-xs font-medium transition-all flex items-center justify-between group ${
                        isSelected
                          ? isLight
                            ? 'bg-blue-50 text-blue-900 font-bold border border-blue-200 shadow-sm'
                            : 'bg-blue-600/20 text-blue-300 font-bold border border-blue-500/30 shadow-sm'
                          : isLight
                          ? 'hover:bg-slate-200/60 text-slate-700'
                          : 'hover:bg-white/5 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <div className="flex items-center space-x-2.5">
                        <Icon className={`w-4 h-4 shrink-0 transition-colors ${
                          isSelected ? 'text-blue-500' : 'text-slate-500 group-hover:text-slate-300'
                        }`} />
                        <span>{item.label}</span>
                      </div>
                      {item.badge && (
                        <span className={`text-[9px] px-1.5 py-0.5 rounded font-semibold ${
                          isSelected
                            ? 'bg-blue-500 text-white'
                            : isLight ? 'bg-slate-200 text-slate-600' : 'bg-white/10 text-slate-400'
                        }`}>
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
            {filteredNavCategories.length === 0 && (
              <div className="p-3 text-center text-xs text-slate-400">
                {tr(`Nenhum tópico encontrado para "${searchQuery}".`, `No topics found for "${searchQuery}".`, `No se encontraron temas para "${searchQuery}".`)}
              </div>
            )}
          </aside>

          {/* Right Main Article */}
          <main className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
            {activeSection === 'overview' && (
              <section className="space-y-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{tr('Plataforma Profissional de Arquitetura de Nuvem', 'Professional Cloud Architecture Platform', 'Plataforma Profesional de Arquitectura en la Nube')}</span>
                  </div>
                  <h1 className="text-2xl font-bold tracking-tight">{tr('O que é o MultiCloud Canvas Studio?', 'What is MultiCloud Canvas Studio?', '¿Qué es MultiCloud Canvas Studio?')}</h1>
                  <p className={`text-sm leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                    {tr('O ', '', '')}
                    <strong>MultiCloud Canvas Studio</strong>
                    {tr(
                      ' é um estúdio de engenharia visual desenhado especificamente para arquitetos de soluções, consultores técnicos e equipes de infraestrutura modelarem sistemas em nuvem com rigor técnico, orçamentário e de governança.',
                      ' is a visual engineering studio built specifically for solutions architects, technical consultants, and infrastructure teams to design cloud systems with technical, budget, and governance rigor.',
                      ' es un estudio de ingeniería visual diseñado específicamente para arquitectos de soluciones, consultores técnicos y equipos de infraestructura para modelar sistemas en la nube con rigor técnico, presupuestario y de gobernanza.'
                    )}
                  </p>
                </div>

                {/* Grid of Key Features */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className={`p-4 rounded-xl border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/10'}`}>
                    <div className="flex items-center space-x-2 text-indigo-400 font-bold text-sm mb-1.5">
                      <Cloud className="w-4 h-4" />
                      <span>{tr('Multi-Cloud Genuíno', 'True Multi-Cloud', 'Multi-Cloud Genuino')}</span>
                    </div>
                    <p className={`text-xs leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                      {tr(
                        'Combine serviços de AWS, Azure, Google Cloud, Oracle Cloud (OCI), Magalu Cloud (MGC), Huawei Cloud, Alibaba Cloud e Kubernetes em uma única topologia híbrida ou multi-cloud.',
                        'Combine services from AWS, Azure, Google Cloud, Oracle Cloud (OCI), Magalu Cloud (MGC), Huawei Cloud, Alibaba Cloud, and Kubernetes in a single hybrid or multi-cloud topology.',
                        'Combina servicios de AWS, Azure, Google Cloud, Oracle Cloud (OCI), Magalu Cloud (MGC), Huawei Cloud, Alibaba Cloud y Kubernetes en una única topología híbrida o multi-cloud.'
                      )}
                    </p>
                  </div>

                  <div className={`p-4 rounded-xl border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/10'}`}>
                    <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm mb-1.5">
                      <DollarSign className="w-4 h-4" />
                      <span>{tr('FinOps em Tempo Real', 'Real-Time FinOps', 'FinOps en Tiempo Real')}</span>
                    </div>
                    <p className={`text-xs leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                      {tr(
                        'Veja o custo mensal e anual estimado instantaneamente. Compare o custo da mesma arquitetura entre diferentes provedores e exporte relatórios em PDF e planilhas XLSX/CSV.',
                        'View estimated monthly and annual costs instantly. Compare the same architecture across different providers and export reports in PDF and XLSX/CSV spreadsheets.',
                        'Visualiza el costo mensual y anual estimado al instante. Compara la misma arquitectura entre distintos proveedores y exporta informes en PDF y hojas de cálculo XLSX/CSV.'
                      )}
                    </p>
                  </div>

                  <div className={`p-4 rounded-xl border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/10'}`}>
                    <div className="flex items-center space-x-2 text-purple-400 font-bold text-sm mb-1.5">
                      <FileCode2 className="w-4 h-4" />
                      <span>{tr('Infraestrutura como Código (Terraform)', 'Infrastructure as Code (Terraform)', 'Infraestructura como Código (Terraform)')}</span>
                    </div>
                    <p className={`text-xs leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                      {tr(
                        'O diagrama não é uma imagem estática: compile todos os nós, redes e portas em código HCL Terraform (.tf) pronto para execução em pipelines CI/CD.',
                        'Your diagram is not a static image: compile all nodes, networks, and ports into Terraform HCL (.tf) code ready for CI/CD pipelines.',
                        'Tu diagrama no es una imagen estática: compila todos los nodos, redes y puertos en código HCL Terraform (.tf) listo para pipelines CI/CD.'
                      )}
                    </p>
                  </div>

                  <div className={`p-4 rounded-xl border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/10'}`}>
                    <div className="flex items-center space-x-2 text-blue-400 font-bold text-sm mb-1.5">
                      <FileText className="w-4 h-4" />
                      <span>{tr('Propostas Comerciais em Word (.docx)', 'Word Commercial Proposals (.docx)', 'Propuestas Comerciales en Word (.docx)')}</span>
                    </div>
                    <p className={`text-xs leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                      {tr(
                        'Gere propostas executivas completas com sumário, escopo técnico, tabela de inventário de serviços, estimativa orçamentária e diagrama em alta resolução.',
                        'Generate complete executive proposals with summary, technical scope, service inventory table, budget estimate, and high-resolution architecture diagram.',
                        'Genera propuestas ejecutivas completas con resumen, alcance técnico, tabla de inventario de servicios, estimación presupuestaria y diagrama en alta resolución.'
                      )}
                    </p>
                  </div>
                </div>

                <div className={`p-4 rounded-xl border ${isLight ? 'bg-blue-50/50 border-blue-200' : 'bg-blue-950/20 border-blue-500/20'}`}>
                  <h4 className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                    <Info className="w-4 h-4" />
                    <span>{tr('Para quem este produto foi construído?', 'Who is this product built for?', '¿Para quién fue creado este producto?')}</span>
                  </h4>
                  <ul className={`text-xs space-y-1.5 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                    <li>• <strong>{tr('Arquitetos de Soluções & Cloud Engineers', 'Solutions Architects & Cloud Engineers', 'Arquitectos de Soluciones e Ingenieros Cloud')}</strong> {tr('que precisam desenhar e aprovar arquiteturas rapidamente.', 'who need to design and approve architectures quickly.', 'que necesitan diseñar y aprobar arquitecturas rápidamente.')}</li>
                    <li>• <strong>{tr('Consultorias de Tecnologia & Parceiros Cloud', 'Tech Consultancies & Cloud Partners', 'Consultoras de Tecnología y Partners Cloud')}</strong> {tr('que criam propostas comerciais e estimativas orçamentárias.', 'who create commercial proposals and budget estimates.', 'que crean propuestas comerciales y estimaciones presupuestarias.')}</li>
                    <li>• <strong>{tr('Líderes Técnicos & CTOs', 'Tech Leads & CTOs', 'Líderes Técnicos y CTOs')}</strong> {tr('que necessitam de visibilidade de custos (FinOps) e auditoria de segurança (SPOF/Portas).', 'who need cost visibility (FinOps) and security auditing (SPOF/Ports).', 'que necesitan visibilidad de costos (FinOps) y auditoría de seguridad (SPOF/Puertos).')}</li>
                  </ul>
                </div>
              </section>
            )}

            {activeSection === 'quickstart' && (
              <section className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-xl font-bold tracking-tight">{tr('Primeiros Passos: Criando sua Primeira Arquitetura', 'Quick Start: Building Your First Architecture', 'Primeros Pasos: Creando tu Primera Arquitectura')}</h2>
                  <p className={`text-sm ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                    {tr('Siga o roteiro passo a passo para desenhar uma topologia completa em menos de 5 minutos.', 'Follow this step-by-step guide to design a complete topology in under 5 minutes.', 'Sigue esta guía paso a paso para diseñar una topología completa en menos de 5 minutos.')}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className={`p-4 rounded-xl border space-y-2 ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/10'}`}>
                    <div className="flex items-center space-x-2 text-xs font-bold text-blue-500">
                      <span className="w-5 h-5 rounded-full bg-blue-500 text-white flex items-center justify-center text-[11px]">1</span>
                      <span>{tr('Escolha o Provedor no Catálogo Lateral', 'Choose the Provider in the Side Catalog', 'Elige el Proveedor en el Catálogo Lateral')}</span>
                    </div>
                    <p className={`text-xs leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                      {tr(
                        'Clique no catálogo lateral esquerdo e selecione entre AWS, Azure, GCP, OCI, Magalu Cloud (MGC), Huawei Cloud, Alibaba Cloud ou Kubernetes.',
                        'Open the left side catalog and choose from AWS, Azure, GCP, OCI, Magalu Cloud (MGC), Huawei Cloud, Alibaba Cloud, or Kubernetes.',
                        'Abre el catálogo lateral izquierdo y elige entre AWS, Azure, GCP, OCI, Magalu Cloud (MGC), Huawei Cloud, Alibaba Cloud o Kubernetes.'
                      )}
                    </p>
                  </div>

                  <div className={`p-4 rounded-xl border space-y-2 ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/10'}`}>
                    <div className="flex items-center space-x-2 text-blue-500 font-bold text-xs">
                      <span className="w-5 h-5 rounded-full bg-blue-500 text-white flex items-center justify-center text-[11px]">2</span>
                      <span>{tr('Arraste Contêineres de Rede (VPC / Subredes)', 'Add Network Containers (VPC / Subnets)', 'Agrega Contenedores de Red (VPC / Subredes)')}</span>
                    </div>
                    <p className={`text-xs leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                      {tr(
                        'No menu superior do canvas, adicione uma VPC ou Subrede Pública / Privada. Redimensione a caixa para delimitar a zona de isolamento da sua rede.',
                        'From the canvas toolbar, add a VPC or Public / Private Subnet. Resize the box to define your network isolation boundary.',
                        'Desde la barra superior del lienzo, agrega una VPC o Subred Pública / Privada. Redimensiona el cuadro para delimitar la zona de aislamiento de tu red.'
                      )}
                    </p>
                  </div>

                  <div className={`p-4 rounded-xl border space-y-2 ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/10'}`}>
                    <div className="flex items-center space-x-2 text-blue-500 font-bold text-xs">
                      <span className="w-5 h-5 rounded-full bg-blue-500 text-white flex items-center justify-center text-[11px]">3</span>
                      <span>{tr('Adicione Serviços e Faça as Conexões', 'Add Services and Draw Connections', 'Agrega Servicios y Crea Conexiones')}</span>
                    </div>
                    <p className={`text-xs leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                      {tr(
                        'Arraste instâncias (EC2, VMs, Compute), bancos de dados (RDS, Cloud SQL, Autonomous DB) ou Load Balancers. Passe o mouse sobre as âncoras circulares dos nós e arraste uma linha até o nó de destino. O estúdio detectará a porta e o protocolo recomendados automaticamente.',
                        'Drag compute instances (EC2, VMs, Compute), databases (RDS, Cloud SQL, Autonomous DB), or Load Balancers. Hover over node circular anchors and drag a line to the target node. The studio automatically infers the recommended port and protocol.',
                        'Arrastra instancias (EC2, VMs, Compute), bases de datos (RDS, Cloud SQL, Autonomous DB) o Load Balancers. Pasa el cursor por los puntos de anclaje circulares y arrastra una línea hasta el nodo destino. El estudio detectará automáticamente el puerto y protocolo recomendados.'
                      )}
                    </p>
                  </div>

                  <div className={`p-4 rounded-xl border space-y-2 ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/10'}`}>
                    <div className="flex items-center space-x-2 text-blue-500 font-bold text-xs">
                      <span className="w-5 h-5 rounded-full bg-blue-500 text-white flex items-center justify-center text-[11px]">4</span>
                      <span>{tr('Audite com IA e Exporte em Word, Planilha ou Terraform', 'Audit with AI and Export to Word, Spreadsheet, or Terraform', 'Audita con IA y Exporta a Word, Hoja de Cálculo o Terraform')}</span>
                    </div>
                    <p className={`text-xs leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                      {tr(
                        'Execute o Linter de Segurança ou a Auditoria com IA para encontrar falhas e, em seguida, exporte a proposta formal em Word (.docx), planilha (.xlsx/.csv) ou código Terraform (.tf).',
                        'Run the Security Linter or AI Audit to uncover risks, then export your formal Word proposal (.docx), spreadsheet (.xlsx/.csv), or Terraform code (.tf).',
                        'Ejecuta el Linter de Seguridad o la Auditoría con IA para detectar riesgos y luego exporta tu propuesta formal en Word (.docx), hoja de cálculo (.xlsx/.csv) o código Terraform (.tf).'
                      )}
                    </p>
                  </div>
                </div>
              </section>
            )}

            {activeSection === 'providers' && (
              <section className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-xl font-bold tracking-tight">{tr('Provedores & Ícones Oficiais', 'Providers & Official Icons', 'Proveedores e Íconos Oficiales')}</h2>
                  <p className={`text-sm ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                    {tr('Centenas de ícones vetorizados e padronizados de acordo com as diretrizes oficiais de cada cloud:', 'Hundreds of vectorized icons standardized to each cloud provider’s official guidelines:', 'Cientos de íconos vectorizados y estandarizados según las directrices oficiales de cada nube:')}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className={`p-4 rounded-xl border border-amber-500/30 ${isLight ? 'bg-amber-50/40' : 'bg-amber-950/20'}`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-sm text-amber-500">Amazon Web Services (AWS)</span>
                      <span className="text-[10px] font-mono bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded">#FF9900</span>
                    </div>
                    <p className={`text-xs ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                      EC2, Lambda, S3, RDS, DynamoDB, VPC, ECS, EKS, CloudFront, Route53, SQS, SNS, WAF, Secrets Manager.
                    </p>
                  </div>

                  <div className={`p-4 rounded-xl border border-blue-500/30 ${isLight ? 'bg-blue-50/40' : 'bg-blue-950/20'}`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-sm text-blue-500">Microsoft Azure</span>
                      <span className="text-[10px] font-mono bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded">#0078D4</span>
                    </div>
                    <p className={`text-xs ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                      Virtual Machines, App Service, Azure Functions, AKS, Blob Storage, Azure SQL, Cosmos DB, VNet, App Gateway.
                    </p>
                  </div>

                  <div className={`p-4 rounded-xl border border-emerald-500/30 ${isLight ? 'bg-emerald-50/40' : 'bg-emerald-950/20'}`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-sm text-emerald-500">Google Cloud Platform (GCP)</span>
                      <span className="text-[10px] font-mono bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded">#4285F4</span>
                    </div>
                    <p className={`text-xs ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                      Compute Engine, Cloud Run, Cloud Functions, GKE, Cloud Storage, Cloud SQL, BigQuery, VPC, Cloud Armor, Pub/Sub.
                    </p>
                  </div>

                  <div className={`p-4 rounded-xl border border-red-500/30 ${isLight ? 'bg-red-50/40' : 'bg-red-950/20'}`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-sm text-red-500">Oracle Cloud (OCI)</span>
                      <span className="text-[10px] font-mono bg-red-500/20 text-red-400 px-2 py-0.5 rounded">#C74634</span>
                    </div>
                    <p className={`text-xs ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                      Compute Shapes, FastConnect, Autonomous Database, Exadata, OCI Kubernetes (OKE), MySQL HeatWave, Vault, VCN.
                    </p>
                  </div>

                  <div className={`p-4 rounded-xl border border-sky-500/30 ${isLight ? 'bg-sky-50/40' : 'bg-sky-950/20'}`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-sm text-sky-500">Magalu Cloud (MGC)</span>
                      <span className="text-[10px] font-mono bg-sky-500/20 text-sky-400 px-2 py-0.5 rounded">#0086FF</span>
                    </div>
                    <p className={`text-xs ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                      Virtual Machines, MKS Kubernetes, Object Storage, Block Storage, DBaaS, VPC, Load Balancer, Container Registry.
                    </p>
                  </div>

                  <div className={`p-4 rounded-xl border border-rose-500/30 ${isLight ? 'bg-rose-50/40' : 'bg-rose-950/20'}`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-sm text-rose-500">Huawei Cloud & Alibaba Cloud</span>
                      <span className="text-[10px] font-mono bg-rose-500/20 text-rose-400 px-2 py-0.5 rounded">Global</span>
                    </div>
                    <p className={`text-xs ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                      ECS, CCE/ACK, OBS/OSS, RDS, GaussDB/PolarDB, VPC, ELB/SLB, FunctionGraph/FC, WAF, IAM/RAM.
                    </p>
                  </div>
                </div>
              </section>
            )}

            {activeSection === 'network' && (
              <section className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-xl font-bold tracking-tight">{tr('Redes & Conexões Inteligentes', 'Smart Networks & Connections', 'Redes y Conexiones Inteligentes')}</h2>
                  <p className={`text-sm ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                    {tr('Organize o tráfego com blocos CIDR e conexões que compreendem protocolos reais de infraestrutura:', 'Organize traffic with CIDR blocks and connections that understand real infrastructure protocols:', 'Organiza el tráfico con bloques CIDR y conexiones que comprenden protocolos reales de infraestructura:')}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className={`p-4 rounded-xl border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/10'}`}>
                    <h4 className="font-bold text-xs text-indigo-400 uppercase tracking-wider mb-1">{tr('Contêineres de Rede (Enclosures)', 'Network Containers (Enclosures)', 'Contenedores de Red (Enclosures)')}</h4>
                    <p className={`text-xs leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                      {tr(
                        'Crie delimitações de rede com cálculo e exibição de bloco CIDR (ex: 10.0.0.0/16 para VPC e 10.0.1.0/24 para sub-redes). Arrastar o contêiner move todos os nós contidos nele conjuntamente.',
                        'Create network boundaries with CIDR block display (e.g., 10.0.0.0/16 for VPC and 10.0.1.0/24 for subnets). Dragging a container moves all enclosed nodes together.',
                        'Crea delimitaciones de red con visualización de bloque CIDR (ej.: 10.0.0.0/16 para VPC y 10.0.1.0/24 para subredes). Arrastrar un contenedor mueve juntos todos los nodos incluidos.'
                      )}
                    </p>
                  </div>

                  <div className={`p-4 rounded-xl border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/10'}`}>
                    <h4 className="font-bold text-xs text-indigo-400 uppercase tracking-wider mb-1">{tr('Inferência Automática de Portas', 'Automatic Port Inference', 'Inferencia Automática de Puertos')}</h4>
                    <p className={`text-xs leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                      {tr('Ao interligar dois componentes, o sistema detecta os papéis dos nós e sugere o protocolo correto:', 'When connecting two components, the studio detects node roles and suggests the right protocol:', 'Al conectar dos componentes, el estudio detecta el rol de cada nodo y sugiere el protocolo correcto:')}
                    </p>
                    <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono">
                      <div className="p-2 rounded bg-black/20 border border-white/5">HTTPS: 443</div>
                      <div className="p-2 rounded bg-black/20 border border-white/5">gRPC: 50051</div>
                      <div className="p-2 rounded bg-black/20 border border-white/5">PostgreSQL: 5432</div>
                      <div className="p-2 rounded bg-black/20 border border-white/5">Redis: 6379</div>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {activeSection === 'global-map' && (
              <section className="space-y-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-500/15 text-sky-400 border border-sky-500/30">
                    <Globe className="w-3.5 h-3.5" />
                    <span>{tr('Topologia Geográfica & Continuidade de Negócios', 'Geographic Topology & Business Continuity', 'Topología Geográfica y Continuidad de Negocio')}</span>
                  </div>
                  <h2 className="text-xl font-bold tracking-tight">{tr('Visão de Mapa Global & Disaster Recovery (DR)', 'Global Map & Disaster Recovery (DR) View', 'Vista de Mapa Global y Disaster Recovery (DR)')}</h2>
                  <p className={`text-sm ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                    {tr(
                      'Planeje e apresente arquiteturas distribuídas globalmente e planos de contingência multi-região sobre um mapa-múndi vetorial interativo:',
                      'Plan and present globally distributed architectures and multi-region contingency plans on an interactive vector world map:',
                      'Planifica y presenta arquitecturas distribuidas globalmente y planes de contingencia multirregión sobre un mapamundi vectorial interactivo:'
                    )}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className={`p-4 rounded-xl border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/10'}`}>
                    <h4 className="font-bold text-xs text-sky-400 uppercase tracking-wider mb-1">
                      {tr('Cobertura das 7 Nuvens & Presets', '7-Cloud Coverage & Camera Presets', 'Cobertura de 7 Nubes y Presets')}
                    </h4>
                    <p className={`text-xs leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                      {tr(
                        'Mapeia regiões de AWS, Azure, GCP, OCI, Magalu Cloud (br-se1/br-ne1), Huawei Cloud e Alibaba Cloud com enquadramento rápido para Mundo, Brasil, Américas, Europa e APAC.',
                        'Maps regions across AWS, Azure, GCP, OCI, Magalu Cloud (br-se1/br-ne1), Huawei Cloud, and Alibaba Cloud with instant camera presets for World, Brazil, Americas, Europe, and APAC.',
                        'Mapea regiones de AWS, Azure, GCP, OCI, Magalu Cloud (br-se1/br-ne1), Huawei Cloud y Alibaba Cloud con encuadres rápidos para Mundo, Brasil, Américas, Europa y APAC.'
                      )}
                    </p>
                  </div>

                  <div className={`p-4 rounded-xl border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/10'}`}>
                    <h4 className="font-bold text-xs text-emerald-400 uppercase tracking-wider mb-1">
                      {tr('Latência (RTT), RTO/RPO & Failover', 'Latency (RTT), RTO/RPO & Failover', 'Latencia (RTT), RTO/RPO y Failover')}
                    </h4>
                    <p className={`text-xs leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                      {tr(
                        'Calcula distância (km) e latência estimada (ms) entre regiões, simula estratégias Active-Active, Warm Standby, Pilot Light e Active-Passive, e testa falhas regionais em tempo real.',
                        'Calculates geodesic distance (km) and estimated RTT (ms) across regions, simulates Active-Active, Warm Standby, Pilot Light, and Active-Passive strategies, and tests regional failover live.',
                        'Calcula distancia (km) y latencia estimada (ms) entre regiones, simula estrategias Active-Active, Warm Standby, Pilot Light y Active-Passive, y prueba fallos regionales en vivo.'
                      )}
                    </p>
                  </div>
                </div>
              </section>
            )}

            {activeSection === 'ai' && (
              <section className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-xs font-bold text-indigo-400 uppercase tracking-wider">
                    <Sparkles className="w-4 h-4" />
                    <span>Google Gemini SDK</span>
                  </div>
                  <h2 className="text-xl font-bold tracking-tight">{tr('Inteligência Artificial Integrada', 'Built-in Artificial Intelligence', 'Inteligencia Artificial Integrada')}</h2>
                  <p className={`text-sm ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                    {tr('Use modelos avançados de IA para gerar, editar ou auditar diagramas de arquitetura com precisão:', 'Use advanced AI models to generate, modify, or audit architecture diagrams with precision:', 'Usa modelos avanzados de IA para generar, modificar o auditar diagramas de arquitectura con precisión:')}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className={`p-4 rounded-xl border ${isLight ? 'bg-indigo-50/50 border-indigo-200' : 'bg-indigo-950/20 border-indigo-500/30'}`}>
                    <h4 className="font-bold text-xs text-indigo-400 mb-1">{tr('1. Geração e Edição por Prompt em Linguagem Natural', '1. Natural Language Prompt Generation & Editing', '1. Generación y Edición mediante Prompts en Lenguaje Natural')}</h4>
                    <p className={`text-xs leading-relaxed ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      {tr(
                        'Clique em Gerar com IA para criar uma arquitetura completa do zero, ou use a barra Alterar com IA no canvas para solicitar ajustes em linguagem natural (ex: adicionar WAF, failover multi-região ou migrar provedor).',
                        'Click Generate with AI to build a complete architecture from scratch, or use the Edit with AI bar on the canvas to request changes in natural language (e.g., add WAF, multi-region failover, or switch cloud provider).',
                        'Haz clic en Generar con IA para crear una arquitectura desde cero, o usa la barra Modificar con IA en el lienzo para pedir cambios en lenguaje natural (ej.: agregar WAF, failover multirregión o cambiar proveedor).'
                      )}
                    </p>
                  </div>

                  <div className={`p-4 rounded-xl border ${isLight ? 'bg-indigo-50/50 border-indigo-200' : 'bg-indigo-950/20 border-indigo-500/30'}`}>
                    <h4 className="font-bold text-xs text-indigo-400 mb-1">{tr('2. Auditoria e Scoring Arquitetural', '2. Architectural Audit & Scoring', '2. Auditoría y Puntuación Arquitectónica')}</h4>
                    <p className={`text-xs leading-relaxed ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      {tr(
                        'A IA analisa seu diagrama segundo os pilares do Well-Architected Framework, gerando notas numéricas (0-100) para:',
                        'AI analyzes your diagram against Well-Architected Framework pillars, generating numerical scores (0–100) for:',
                        'La IA analiza tu diagrama según los pilares del Well-Architected Framework, generando puntuaciones numéricas (0–100) para:'
                      )}
                    </p>
                    <ul className={`mt-2 text-xs space-y-1 list-disc list-inside ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                      <li><strong>{tr('Alta Disponibilidade (HA)', 'High Availability (HA)', 'Alta Disponibilidad (HA)')}</strong>: {tr('Redundância multi-zona, balanceadores e autoscaling.', 'Multi-zone redundancy, load balancers, and autoscaling.', 'Redundancia multizona, balanceadores y autoescalado.')}</li>
                      <li><strong>{tr('Segurança', 'Security', 'Seguridad')}</strong>: {tr('Isolamento em subredes privadas e firewalls.', 'Private subnet isolation and firewalls.', 'Aislamiento en subredes privadas y firewalls.')}</li>
                      <li><strong>{tr('Eficiência de Custos (FinOps)', 'Cost Efficiency (FinOps)', 'Eficiencia de Costos (FinOps)')}</strong>: {tr('Uso de instâncias adequadas e serviços serverless.', 'Right-sized instances and serverless services.', 'Uso de instancias adecuadas y servicios serverless.')}</li>
                    </ul>
                  </div>
                </div>
              </section>
            )}

            {activeSection === 'finops' && (
              <section className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-xl font-bold tracking-tight">{tr('FinOps & Calculadora de Custos Multi-Cloud', 'FinOps & Multi-Cloud Cost Calculator', 'FinOps y Calculadora de Costos Multi-Cloud')}</h2>
                  <p className={`text-sm ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                    {tr('Governança financeira de nuvem integrada diretamente ao processo de desenho:', 'Cloud financial governance integrated directly into your architecture design workflow:', 'Gobernanza financiera de nube integrada directamente en el proceso de diseño:')}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className={`p-3.5 rounded-xl border text-center ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/10'}`}>
                      <div className="text-xs text-slate-400 font-medium">{tr('Custo Mensal Estimado', 'Estimated Monthly Cost', 'Costo Mensual Estimado')}</div>
                      <div className="text-lg font-bold text-emerald-500 font-mono mt-1">$ USD / R$ BRL</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{tr('Calculado em tempo real', 'Calculated in real time', 'Calculado en tiempo real')}</div>
                    </div>
                    <div className={`p-3.5 rounded-xl border text-center ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/10'}`}>
                      <div className="text-xs text-slate-400 font-medium">{tr('Comparativo de Nuvens', 'Cloud Comparison', 'Comparativa de Nubes')}</div>
                      <div className="text-lg font-bold text-blue-500 font-mono mt-1">AWS vs Azure vs GCP</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{tr('Estimativa cruzada', 'Cross-cloud estimate', 'Estimación cruzada')}</div>
                    </div>
                    <div className={`p-3.5 rounded-xl border text-center ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/10'}`}>
                      <div className="text-xs text-slate-400 font-medium">{tr('Exportações', 'Exports', 'Exportaciones')}</div>
                      <div className="text-lg font-bold text-purple-500 font-mono mt-1">XLSX, CSV & PDF</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{tr('Relatórios formais', 'Formal reports', 'Informes formales')}</div>
                    </div>
                  </div>

                  <p className={`text-xs leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                    {tr(
                      'Clique no botão Custos na barra de ferramentas superior para abrir a tabela detalhada por serviço, categoria de gasto, descontos Reserved/Spot e recomendações de economia.',
                      'Click the Costs button in the top toolbar to open the detailed breakdown by service, spending category, Reserved/Spot discounts, and savings recommendations.',
                      'Haz clic en el botón Costos en la barra superior para abrir el desglose detallado por servicio, categoría de gasto, descuentos Reserved/Spot y recomendaciones de ahorro.'
                    )}
                  </p>
                </div>
              </section>
            )}

            {activeSection === 'terraform' && (
              <section className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-xl font-bold tracking-tight">{tr('Gerador de Infraestrutura como Código (Terraform)', 'Infrastructure as Code Generator (Terraform)', 'Generador de Infraestructura como Código (Terraform)')}</h2>
                  <p className={`text-sm ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                    {tr('Transforme topologias visuais em código HCL compilável com um clique:', 'Turn visual topologies into compilable HCL code with one click:', 'Transforma topologías visuales en código HCL compilable con un solo clic:')}
                  </p>
                </div>

                <div className={`p-4 rounded-xl border space-y-3 font-mono text-xs ${isLight ? 'bg-slate-900 text-slate-100' : 'bg-black/50 text-slate-200 border-white/10'}`}>
                  <div className="text-slate-400 text-[11px] font-sans">{tr('Exemplo de saída automática gerada pelo estúdio:', 'Example automatic output generated by the studio:', 'Ejemplo de salida automática generada por el estudio:')}</div>
                  <pre className="overflow-x-auto p-2 bg-black/40 rounded border border-white/5 text-[11px]">
{`terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = "us-east-1"
}

resource "aws_vpc" "main" {
  cidr_block = "10.0.0.0/16"
  tags = { Name = "Production-VPC" }
}`}
                  </pre>
                </div>

                <div className="text-xs text-slate-400">
                  {tr('Compatível com ', 'Compatible with ', 'Compatible con ')}
                  <strong>AWS</strong> (<code>aws_*</code>), <strong>Azure</strong> (<code>azurerm_*</code>), <strong>GCP</strong> (<code>google_*</code>), <strong>OCI</strong> (<code>oci_*</code>), <strong>MGC</strong> (<code>mgc_*</code>), <strong>Huawei Cloud</strong> (<code>huaweicloud_*</code>) {tr('e', 'and', 'y')} <strong>Alibaba Cloud</strong> (<code>alicloud_*</code>).
                </div>
              </section>
            )}

            {activeSection === 'proposals' && (
              <section className="space-y-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center space-x-1.5 px-2 py-0.5 rounded text-[11px] font-bold bg-purple-500/20 text-purple-400 border border-purple-500/30">
                    <FileText className="w-3.5 h-3.5" />
                    <span>{tr('Recurso de Pré-Vendas & Consultoria', 'Pre-Sales & Consulting Feature', 'Función de Preventa y Consultoría')}</span>
                  </div>
                  <h2 className="text-xl font-bold tracking-tight">{tr('Propostas Técnicas e Comerciais em Word (.docx)', 'Technical & Commercial Word Proposals (.docx)', 'Propuestas Técnicas y Comerciales en Word (.docx)')}</h2>
                  <p className={`text-sm ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                    {tr('Crie documentos corporativos editáveis e visualmente impecáveis para apresentar a diretores ou clientes:', 'Create editable, executive-ready corporate documents to present to leadership or clients:', 'Crea documentos corporativos editables y visualmente impecables para presentar a directivos o clientes:')}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className={`p-4 rounded-xl border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/10'}`}>
                    <h4 className="font-bold text-xs text-blue-400 mb-1">{tr('1. Proposta de Nova Implementação', '1. New Implementation Proposal', '1. Propuesta de Nueva Implementación')}</h4>
                    <p className={`text-xs ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                      {tr(
                        'Voltada para novos projetos em nuvem, modernização de microsserviços e PoCs. Inclui sumário de arquitetura, tabela de inventário de recursos, SLA e cronograma em semanas.',
                        'Designed for greenfield cloud projects, microservices modernization, and PoCs. Includes architecture summary, resource inventory table, SLA, and weekly timeline.',
                        'Orientada a nuevos proyectos en la nube, modernización de microservicios y PoCs. Incluye resumen de arquitectura, tabla de inventario de recursos, SLA y cronograma en semanas.'
                      )}
                    </p>
                  </div>

                  <div className={`p-4 rounded-xl border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/10'}`}>
                    <h4 className="font-bold text-xs text-purple-400 mb-1">{tr('2. Proposta de Migração para a Nuvem', '2. Cloud Migration Proposal', '2. Propuesta de Migración a la Nube')}</h4>
                    <p className={`text-xs ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                      {tr(
                        'Estruturada segundo as estratégias de migração 7 Rs da AWS/Gartner (Rehost, Replatform, Refactor, Repurchase, etc.), plano de cutover e mitigação de riscos.',
                        'Structured around AWS/Gartner 7 Rs migration strategies (Rehost, Replatform, Refactor, Repurchase, etc.), cutover plan, and risk mitigation.',
                        'Estructurada según las estrategias de migración 7 Rs de AWS/Gartner (Rehost, Replatform, Refactor, Repurchase, etc.), plan de cutover y mitigación de riesgos.'
                      )}
                    </p>
                  </div>
                </div>

                <div className={`p-4 rounded-xl border flex items-start space-x-3 ${isLight ? 'bg-emerald-50/60 border-emerald-200' : 'bg-emerald-950/20 border-emerald-500/20'}`}>
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div className="text-xs space-y-1">
                    <strong className="text-emerald-500">{tr('Snapshot Visual Embutido:', 'Embedded Visual Snapshot:', 'Captura Visual Integrada:')}</strong>
                    <p className={isLight ? 'text-slate-700' : 'text-slate-300'}>
                      {tr(
                        'O print do canvas em alta definição é renderizado e incorporado nativamente dentro do arquivo .docx, dispensando edições manuais posteriores.',
                        'A high-definition canvas capture is rendered and natively embedded inside the .docx file, eliminating manual post-editing.',
                        'La captura de alta definición del lienzo se renderiza e incrusta nativamente en el archivo .docx, evitando ediciones manuales posteriores.'
                      )}
                    </p>
                  </div>
                </div>
              </section>
            )}

            {activeSection === 'security' && (
              <section className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-xl font-bold tracking-tight">{tr('Linter de Segurança & Boas Práticas', 'Security Linter & Best Practices', 'Linter de Seguridad y Buenas Prácticas')}</h2>
                  <p className={`text-sm ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                    {tr('Verificação automatizada e contínua de vulnerabilidades da arquitetura:', 'Automated, continuous verification of architectural vulnerabilities:', 'Verificación automatizada y continua de vulnerabilidades de la arquitectura:')}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="p-3 rounded-xl border border-red-500/30 bg-red-500/10 flex items-start space-x-2.5 text-xs">
                    <Lock className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-red-400">{tr('Detecção de Ponto Único de Falha (SPOF):', 'Single Point of Failure (SPOF) Detection:', 'Detección de Punto Único de Fallo (SPOF):')}</strong>
                      <p className="text-slate-300 mt-0.5">{tr('Identifica bancos de dados ou servidores essenciais sem nós redundantes ou zonas de backup.', 'Identifies critical databases or servers lacking redundant nodes or backup zones.', 'Identifica bases de datos o servidores esenciales sin nodos redundantes ni zonas de respaldo.')}</p>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl border border-amber-500/30 bg-amber-500/10 flex items-start space-x-2.5 text-xs">
                    <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-amber-400">{tr('Portas Administrativas Abertas na Internet:', 'Publicly Exposed Administrative Ports:', 'Puertos Administrativos Expuestos a Internet:')}</strong>
                      <p className="text-slate-300 mt-0.5">{tr('Avisa se portas sensíveis como SSH (22), RDP (3389) ou bancos de dados estiverem expostas publicamente.', 'Warns if sensitive ports such as SSH (22), RDP (3389), or database ports are publicly exposed.', 'Alerta si puertos sensibles como SSH (22), RDP (3389) o bases de datos están expuestos públicamente.')}</p>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl border border-blue-500/30 bg-blue-500/10 flex items-start space-x-2.5 text-xs">
                    <Network className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-blue-400">{tr('Verificação de Multi-AZ & Zonas de Disponibilidade:', 'Multi-AZ & Availability Zones Verification:', 'Verificación de Multi-AZ y Zonas de Disponibilidad:')}</strong>
                      <p className="text-slate-300 mt-0.5">{tr('Garante conformidade com as diretrizes do Well-Architected Framework para produção.', 'Ensures compliance with Well-Architected Framework production guidelines.', 'Garantiza cumplimiento con las directrices del Well-Architected Framework para producción.')}</p>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {activeSection === 'versioning' && (
              <section className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-xl font-bold tracking-tight">{tr('Sistema de Versionamento de Arquiteturas', 'Architecture Versioning System', 'Sistema de Versionado de Arquitecturas')}</h2>
                  <p className={`text-sm ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                    {tr('Controle de versões e ramificações diretamente no rodapé do estúdio (VersionTabsBar):', 'Version and branch control right in the studio footer (VersionTabsBar):', 'Control de versiones y ramificaciones directamente en el pie del estudio (VersionTabsBar):')}
                  </p>
                </div>

                <div className="space-y-3 text-xs">
                  <div className={`p-4 rounded-xl border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/10'}`}>
                    <h4 className="font-bold text-indigo-400 mb-1">{tr('Criação de Versões Sucessivas', 'Creating Sequential Versions', 'Creación de Versiones Sucesivas')}</h4>
                    <p className={isLight ? 'text-slate-600' : 'text-slate-300'}>
                      {tr(
                        'Mantenha a v1.0 (Atual) intacta enquanto projeta a v1.1 (Planejada) ou v2.0 (Fase Futura).',
                        'Keep v1.0 (Current) intact while designing v1.1 (Planned) or v2.0 (Future Phase).',
                        'Mantén la v1.0 (Actual) intacta mientras diseñas la v1.1 (Planeada) o v2.0 (Fase Futura).'
                      )}
                    </p>
                  </div>

                  <div className={`p-4 rounded-xl border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/10'}`}>
                    <h4 className="font-bold text-indigo-400 mb-1">{tr('Duplicação Rápida de Cenários (A/B)', 'Fast Scenario Duplication (A/B)', 'Duplicación Rápida de Escenarios (A/B)')}</h4>
                    <p className={isLight ? 'text-slate-600' : 'text-slate-300'}>
                      {tr(
                        'Clique no botão de duplicar versão para comparar hipóteses técnicas (ex: "Cenário Serverless com Lambda" vs "Cenário com Kubernetes EKS") sem perder o trabalho original.',
                        'Click duplicate version to compare technical hypotheses (e.g., "Serverless Lambda Scenario" vs "Kubernetes EKS Scenario") without losing your original work.',
                        'Haz clic en duplicar versión para comparar hipótesis técnicas (ej.: "Escenario Serverless con Lambda" vs "Escenario con Kubernetes EKS") sin perder tu trabajo original.'
                      )}
                    </p>
                  </div>
                </div>
              </section>
            )}

            {activeSection === 'cloud-auth' && (
              <section className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-xl font-bold tracking-tight">{tr('Nuvem, Autenticação & Google Workspace', 'Cloud, Authentication & Google Workspace', 'Nube, Autenticación y Google Workspace')}</h2>
                  <p className={`text-sm ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                    {tr('Armazenamento seguro e integrações corporativas:', 'Secure storage and enterprise integrations:', 'Almacenamiento seguro e integraciones corporativas:')}
                  </p>
                </div>

                <div className="space-y-3 text-xs">
                  <div className={`p-4 rounded-xl border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/10'}`}>
                    <div className="font-bold text-blue-400 mb-1">Cloud Firestore & Firebase Auth</div>
                    <p className={isLight ? 'text-slate-600' : 'text-slate-300'}>
                      {tr(
                        'Seus projetos são persistidos em tempo real na nuvem do Google Firestore. Acesso isolado por ID criptográfico do usuário (UID) com regras estritas de firestore.rules.',
                        'Your projects are persisted in real time on Google Cloud Firestore. Access is isolated by user cryptographic ID (UID) with strict firestore.rules.',
                        'Tus proyectos se guardan en tiempo real en Google Cloud Firestore. El acceso está aislado por ID criptográfico de usuario (UID) con reglas estrictas de firestore.rules.'
                      )}
                    </p>
                  </div>

                  <div className={`p-4 rounded-xl border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/10'}`}>
                    <div className="font-bold text-emerald-400 mb-1">Google Drive & Gmail</div>
                    <p className={isLight ? 'text-slate-600' : 'text-slate-300'}>
                      {tr(
                        'Salve e abra diagramas diretamente na sua conta do Google Drive via OAuth seguro, ou dispare um e-mail com o sumário técnico pelo Gmail.',
                        'Save and open diagrams directly in your Google Drive account via secure OAuth, or send an email with the technical summary via Gmail.',
                        'Guarda y abre diagramas directamente en tu cuenta de Google Drive mediante OAuth seguro, o envía un correo con el resumen técnico por Gmail.'
                      )}
                    </p>
                  </div>

                  <div className={`p-4 rounded-xl border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/10'}`}>
                    <div className="font-bold text-amber-400 mb-1">{tr('Modo Convidado (Offline)', 'Guest Mode (Offline)', 'Modo Invitado (Sin conexión)')}</div>
                    <p className={isLight ? 'text-slate-600' : 'text-slate-300'}>
                      {tr(
                        'Caso prefira desenhar sem criar uma conta, utilize o Modo Convidado. O diagrama é armazenado localmente no seu navegador via localStorage.',
                        'If you prefer to design without creating an account, use Guest Mode. Your diagram is stored locally in your browser via localStorage.',
                        'Si prefieres diseñar sin crear una cuenta, utiliza el Modo Invitado. El diagrama se guarda localmente en tu navegador mediante localStorage.'
                      )}
                    </p>
                  </div>
                </div>
              </section>
            )}

            {activeSection === 'shortcuts' && (
              <section className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-xl font-bold tracking-tight">{tr('Atalhos de Teclado (Cheat Sheet)', 'Keyboard Shortcuts (Cheat Sheet)', 'Atajos de Teclado (Guía Rápida)')}</h2>
                  <p className={`text-sm ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                    {tr('Acelere sua produtividade utilizando os atalhos nativos:', 'Boost your productivity using native shortcuts:', 'Acelera tu productividad utilizando los atajos nativos:')}
                  </p>
                </div>

                <div className={`rounded-xl border overflow-hidden ${isLight ? 'border-slate-200 bg-white' : 'border-white/10 bg-white/[0.01]'}`}>
                  <table className="w-full text-xs text-left">
                    <thead className={`border-b font-semibold ${isLight ? 'bg-slate-100 text-slate-700' : 'bg-white/5 text-slate-300'}`}>
                      <tr>
                        <th className="p-3">{tr('Atalho', 'Shortcut', 'Atajo')}</th>
                        <th className="p-3">{tr('Ação', 'Action', 'Acción')}</th>
                        <th className="p-3">{tr('Descrição', 'Description', 'Descripción')}</th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y ${isLight ? 'divide-slate-200 text-slate-700' : 'divide-white/5 text-slate-300'}`}>
                      <tr>
                        <td className="p-3 font-mono font-bold text-blue-500">Ctrl + Z / ⌘ + Z</td>
                        <td className="p-3 font-semibold">{tr('Desfazer (Undo)', 'Undo', 'Deshacer')}</td>
                        <td className="p-3 text-slate-400">{tr('Reverte a última ação no canvas', 'Reverts the last canvas action', 'Revierte la última acción en el lienzo')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-mono font-bold text-blue-500">Ctrl + Y / ⌘ + Y</td>
                        <td className="p-3 font-semibold">{tr('Refazer (Redo)', 'Redo', 'Rehacer')}</td>
                        <td className="p-3 text-slate-400">{tr('Reaplica a ação desfeita', 'Reapplies the undone action', 'Reaplica la acción deshecha')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-mono font-bold text-blue-500">Delete / Backspace</td>
                        <td className="p-3 font-semibold">{tr('Excluir Selecionados', 'Delete Selected', 'Eliminar Seleccionados')}</td>
                        <td className="p-3 text-slate-400">{tr('Remove nós, conexões ou contêineres ativos', 'Removes selected nodes, links, or containers', 'Elimina nodos, conexiones o contenedores activos')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-mono font-bold text-blue-500">{tr('Espaço + Arrastar', 'Space + Drag', 'Espacio + Arrastrar')}</td>
                        <td className="p-3 font-semibold">{tr('Pan (Navegar)', 'Pan (Navigate)', 'Pan (Navegar)')}</td>
                        <td className="p-3 text-slate-400">{tr('Move livremente a visualização do canvas', 'Freely pans the canvas viewport', 'Mueve libremente la vista del lienzo')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-mono font-bold text-blue-500">{tr('Roda do Mouse', 'Mouse Wheel', 'Rueda del Ratón')}</td>
                        <td className="p-3 font-semibold">Zoom In / Out</td>
                        <td className="p-3 text-slate-400">{tr('Aumenta ou reduz o campo de visão (25% - 200%)', 'Zooms viewport in or out (25% - 200%)', 'Acerca o aleja el campo de visión (25% - 200%)')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-mono font-bold text-blue-500">F</td>
                        <td className="p-3 font-semibold">{tr('Ajustar à Tela (Fit)', 'Fit to Screen', 'Ajustar a la Pantalla')}</td>
                        <td className="p-3 text-slate-400">{tr('Enquadra todos os elementos no centro da tela', 'Frames all elements in the center of the screen', 'Encuadra todos los elementos en el centro de la pantalla')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-mono font-bold text-blue-500">Ctrl + S</td>
                        <td className="p-3 font-semibold">{tr('Salvar na Nuvem', 'Save to Cloud', 'Guardar en la Nube')}</td>
                        <td className="p-3 text-slate-400">{tr('Força salvamento imediato no Firestore', 'Forces immediate save to Firestore', 'Fuerza el guardado inmediato en Firestore')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-mono font-bold text-blue-500">Esc</td>
                        <td className="p-3 font-semibold">{tr('Cancelar / Fechar', 'Cancel / Close', 'Cancelar / Cerrar')}</td>
                        <td className="p-3 text-slate-400">{tr('Desmarca seleções e fecha caixas de diálogo', 'Clears selections and closes dialogs', 'Limpia selecciones y cierra cuadros de diálogo')}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {activeSection === 'faq' && (
              <section className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-xl font-bold tracking-tight">{tr('Perguntas Frequentes (FAQ)', 'Frequently Asked Questions (FAQ)', 'Preguntas Frecuentes (FAQ)')}</h2>
                  <p className={`text-sm ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                    {tr('Dúvidas comuns sobre o uso da plataforma:', 'Common questions about using the platform:', 'Dudas comunes sobre el uso de la plataforma:')}
                  </p>
                </div>

                <div className="space-y-3 text-xs">
                  <div className={`p-4 rounded-xl border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/10'}`}>
                    <h4 className="font-bold text-blue-400 mb-1">{tr('Meus dados e diagramas são compartilhados com outros usuários?', 'Are my data and diagrams shared with other users?', '¿Se comparten mis datos y diagramas con otros usuarios?')}</h4>
                    <p className={`leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                      {tr(
                        'Não. O MultiCloud Canvas Studio utiliza regras de segurança restritas no Cloud Firestore (firestore.rules). Cada usuário só possui autorização de leitura e escrita sobre os projetos vinculados ao seu próprio UID autenticado.',
                        'No. MultiCloud Canvas Studio enforces strict Cloud Firestore security rules (firestore.rules). Each user only has read and write access to projects linked to their own authenticated UID.',
                        'No. MultiCloud Canvas Studio utiliza reglas de seguridad estrictas en Cloud Firestore (firestore.rules). Cada usuario solo tiene permiso de lectura y escritura sobre los proyectos vinculados a su propio UID autenticado.'
                      )}
                    </p>
                  </div>

                  <div className={`p-4 rounded-xl border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/10'}`}>
                    <h4 className="font-bold text-blue-400 mb-1">{tr('Posso usar o código Terraform diretamente em produção?', 'Can I use the generated Terraform code in production?', '¿Puedo usar el código Terraform directamente en producción?')}</h4>
                    <p className={`leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                      {tr(
                        'Sim! O código gerado é padrão HashiCorp HCL válido. Ele declara os provedores, VPCs, subredes e recursos essenciais. Você pode versioná-lo em seu repositório Git e estender com variáveis de ambiente conforme necessário.',
                        'Yes! The generated code is valid HashiCorp HCL. It declares providers, VPCs, subnets, and core resources. You can version it in your Git repository and extend it with environment variables as needed.',
                        '¡Sí! El código generado sigue el estándar HashiCorp HCL válido. Declara proveedores, VPCs, subredes y recursos esenciales. Puedes versionarlo en tu repositorio Git y ampliarlo con variables de entorno según sea necesario.'
                      )}
                    </p>
                  </div>

                  <div className={`p-4 rounded-xl border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/10'}`}>
                    <h4 className="font-bold text-blue-400 mb-1">{tr('Como enviar sugestões ou reportar problemas?', 'How can I send suggestions or report issues?', '¿Cómo enviar sugerencias o reportar problemas?')}</h4>
                    <p className={`leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                      {tr(
                        'Você pode usar o botão Feedback disponível tanto no rodapé do estúdio quanto no menu de usuário. Os relatórios são enviados diretamente para a equipe de desenvolvimento (edsinfobr@gmail.com).',
                        'You can use the Feedback button available in the studio footer and user menu. Reports are sent directly to the development team (edsinfobr@gmail.com).',
                        'Puedes usar el botón Feedback disponible en el pie del estudio y en el menú de usuario. Los informes se envían directamente al equipo de desarrollo (edsinfobr@gmail.com).'
                      )}
                    </p>
                  </div>
                </div>
              </section>
            )}

            {/* Bottom sequential navigation */}
            <div className={`pt-6 border-t flex items-center justify-between text-xs ${
              isLight ? 'border-slate-200 text-slate-600' : 'border-white/10 text-slate-400'
            }`}>
              <div className="flex items-center space-x-1.5">
                <BookOpen className="w-4 h-4 text-blue-500" />
                <span>{tr('Documentação oficial do MultiCloud Canvas Studio', 'Official MultiCloud Canvas Studio Documentation', 'Documentación oficial de MultiCloud Canvas Studio')}</span>
              </div>

              {onOpenFeedback && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenFeedback();
                  }}
                  className="text-pink-500 hover:underline font-semibold"
                >
                  {tr('Ficou com alguma dúvida? Envie um feedback', 'Still have questions? Send feedback', '¿Tienes alguna duda? Envía un comentario')}
                </button>
              )}
            </div>
          </main>
        </div>

        {/* Footer */}
        <div
          className={`px-6 py-3 border-t flex items-center justify-between text-xs shrink-0 ${
            isLight ? 'border-slate-200 bg-slate-50 text-slate-600' : 'border-white/10 bg-white/[0.02] text-slate-400'
          }`}
        >
          <div className="flex items-center space-x-2">
            <Info className="w-4 h-4 text-blue-500" />
            <span>
              {tr('Arquivo fonte completo: ', 'Full source file: ', 'Archivo fuente completo: ')}
              <strong>/DOCUMENTACAO.md</strong>
              {tr(' na raiz do projeto', ' at project root', ' en la raíz del proyecto')}
            </span>
          </div>

          <button
            id="btn-close-doc-footer"
            type="button"
            onClick={onClose}
            className={`px-4 py-1.5 rounded-lg border font-semibold text-xs transition-all ${
              isLight
                ? 'bg-slate-200 hover:bg-slate-300 border-slate-300 text-slate-800'
                : 'bg-white/10 hover:bg-white/20 border-white/10 text-white'
            }`}
          >
            {tr('Fechar', 'Close', 'Cerrar')}
          </button>
        </div>
      </div>
    </div>
  );
};
