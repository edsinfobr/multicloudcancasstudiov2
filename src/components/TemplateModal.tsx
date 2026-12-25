import React, { useState, useMemo } from 'react';
import { 
  X, 
  LayoutTemplate, 
  ArrowRight, 
  Sparkles, 
  Search, 
  Cpu, 
  Cloud, 
  Layers, 
  Bot, 
  CheckCircle2 
} from 'lucide-react';
import { DiagramState } from '../types';
import {
  STARTER_TEMPLATES,
  isEnterpriseArchitectureTemplate,
  isMultiCloudArchitectureTemplate
} from '../data/templates';
import { normalizeTemplateLayout } from '../utils/templateLayout';
import { useLanguage } from '../i18n/LanguageContext';

interface TemplateModalProps {
  setDiagram: React.Dispatch<React.SetStateAction<DiagramState>>;
  onClose: () => void;
  onRecordHistory: () => void;
  theme?: 'dark' | 'light';
}

type CategoryTab = 'all' | 'enterprise' | 'ai' | 'aws' | 'azure' | 'gcp' | 'oci' | 'magalu' | 'huawei' | 'alibaba' | 'multicloud';

export const TemplateModal: React.FC<TemplateModalProps> = ({
  setDiagram,
  onClose,
  onRecordHistory,
  theme
}) => {
  const isLight = theme === 'light';
  const { tr } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<CategoryTab>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const handleSelectTemplate = (template: DiagramState) => {
    onRecordHistory();
    const normalized = normalizeTemplateLayout(template);
    setDiagram((prev) => ({
      ...normalized,
      id: prev?.id || `diag_${Date.now()}`,
      version: prev?.version || 'v1.0',
      updatedAt: new Date().toISOString()
    }));
    onClose();
  };

  const isAiTemplate = (t: DiagramState): boolean => {
    return (
      t.id.startsWith('template_ai_') ||
      t.nodes.some((n) => n.category === 'ai' || n.iconKey.startsWith('ai_'))
    );
  };

  const isEnterpriseTemplate = (t: DiagramState): boolean => {
    return isEnterpriseArchitectureTemplate(t);
  };

  const filteredTemplates = useMemo(() => {
    return STARTER_TEMPLATES.filter((tmpl) => {
      // Category filter
      if (activeCategory === 'enterprise') {
        if (!isEnterpriseTemplate(tmpl)) return false;
      } else if (activeCategory === 'ai') {
        if (!isAiTemplate(tmpl) || isEnterpriseTemplate(tmpl)) return false;
      } else if (activeCategory === 'aws') {
        if (tmpl.primaryProvider !== 'aws' || isEnterpriseTemplate(tmpl)) return false;
      } else if (activeCategory === 'azure') {
        if (tmpl.primaryProvider !== 'azure' || isEnterpriseTemplate(tmpl)) return false;
      } else if (activeCategory === 'gcp') {
        if (tmpl.primaryProvider !== 'gcp' || isEnterpriseTemplate(tmpl)) return false;
      } else if (activeCategory === 'oci') {
        if (tmpl.primaryProvider !== 'oci' || isEnterpriseTemplate(tmpl)) return false;
      } else if (activeCategory === 'magalu') {
        if (tmpl.primaryProvider !== 'magalu' || isEnterpriseTemplate(tmpl)) return false;
      } else if (activeCategory === 'huawei') {
        if (tmpl.primaryProvider !== 'huawei' || isEnterpriseTemplate(tmpl)) return false;
      } else if (activeCategory === 'alibaba') {
        if (tmpl.primaryProvider !== 'alibaba' || isEnterpriseTemplate(tmpl)) return false;
      } else if (activeCategory === 'multicloud') {
        if (!isMultiCloudArchitectureTemplate(tmpl)) return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesTitle = tmpl.title.toLowerCase().includes(query);
        const matchesDesc = tmpl.description.toLowerCase().includes(query);
        const matchesProvider =
          (tmpl.primaryProvider === 'aws' && (query === 'aws' || query.includes('amazon'))) ||
          (tmpl.primaryProvider === 'azure' && (query === 'azure' || query.includes('microsoft'))) ||
          (tmpl.primaryProvider === 'gcp' && (query === 'gcp' || query.includes('google'))) ||
          (tmpl.primaryProvider === 'oci' && (query === 'oci' || query.includes('oracle'))) ||
          (tmpl.primaryProvider === 'magalu' && (query === 'mgc' || query.includes('magalu'))) ||
          (tmpl.primaryProvider === 'huawei' && query.includes('huawei')) ||
          (tmpl.primaryProvider === 'alibaba' && (query.includes('alibaba') || query.includes('aliyun')));
        const matchesNodes = tmpl.nodes.some((n) => n.name.toLowerCase().includes(query) || n.iconKey.toLowerCase().includes(query));
        return matchesTitle || matchesDesc || matchesProvider || matchesNodes;
      }

      return true;
    });
  }, [activeCategory, searchQuery]);

  const awsTemplatesCount = useMemo(() => {
    return STARTER_TEMPLATES.filter((t) => t.primaryProvider === 'aws' && !isEnterpriseTemplate(t)).length;
  }, []);

  const azureTemplatesCount = useMemo(() => {
    return STARTER_TEMPLATES.filter((t) => t.primaryProvider === 'azure' && !isEnterpriseTemplate(t)).length;
  }, []);

  const gcpTemplatesCount = useMemo(() => {
    return STARTER_TEMPLATES.filter((t) => t.primaryProvider === 'gcp' && !isEnterpriseTemplate(t)).length;
  }, []);

  const ociTemplatesCount = useMemo(() => {
    return STARTER_TEMPLATES.filter((t) => t.primaryProvider === 'oci' && !isEnterpriseTemplate(t)).length;
  }, []);

  const mgcTemplatesCount = useMemo(() => {
    return STARTER_TEMPLATES.filter((t) => t.primaryProvider === 'magalu' && !isEnterpriseTemplate(t)).length;
  }, []);

  const huaweiTemplatesCount = useMemo(() => {
    return STARTER_TEMPLATES.filter((t) => t.primaryProvider === 'huawei' && !isEnterpriseTemplate(t)).length;
  }, []);

  const alibabaTemplatesCount = useMemo(() => {
    return STARTER_TEMPLATES.filter((t) => t.primaryProvider === 'alibaba' && !isEnterpriseTemplate(t)).length;
  }, []);

  const multicloudTemplatesCount = useMemo(() => {
    return STARTER_TEMPLATES.filter(isMultiCloudArchitectureTemplate).length;
  }, []);

  const aiTemplatesCount = useMemo(() => {
    return STARTER_TEMPLATES.filter((t) => isAiTemplate(t) && !isEnterpriseTemplate(t)).length;
  }, []);

  const enterpriseTemplatesCount = useMemo(() => {
    return STARTER_TEMPLATES.filter(isEnterpriseTemplate).length;
  }, []);

  const getAiBadge = (tmplId: string) => {
    if (tmplId.includes('bedrock')) {
      return {
        label: 'AWS Bedrock & RAG',
        color: 'bg-amber-500/15 text-amber-400 border-amber-500/30'
      };
    }
    if (tmplId.includes('azure_openai')) {
      return {
        label: 'Azure OpenAI & Vector RAG',
        color: 'bg-sky-500/15 text-sky-400 border-sky-500/30'
      };
    }
    if (tmplId.includes('oci_generative_ai')) {
      return {
        label: 'OCI GenAI & Autonomous 23ai',
        color: 'bg-red-500/15 text-red-400 border-red-500/30'
      };
    }
    if (tmplId.includes('openai')) {
      return {
        label: 'OpenAI GPT-4o & Assistants',
        color: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
      };
    }
    if (tmplId.includes('claude')) {
      return {
        label: 'Anthropic Claude 3.5 & 3.7',
        color: 'bg-amber-500/15 text-amber-400 border-amber-500/30'
      };
    }
    if (tmplId.includes('gemini')) {
      return {
        label: 'Google Gemini 2.0 & Vertex AI',
        color: 'bg-blue-500/15 text-blue-400 border-blue-500/30'
      };
    }
    if (tmplId.includes('meta')) {
      return {
        label: 'Meta Llama 3.3 (70B & 405B)',
        color: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30'
      };
    }
    if (tmplId.includes('multimodel')) {
      return {
        label: 'OpenAI + Claude + Gemini + Meta',
        color: 'bg-purple-500/15 text-purple-400 border-purple-500/30'
      };
    }
    return null;
  };

  return (
    <div className={`fixed inset-0 backdrop-blur-md z-50 flex items-center justify-center p-4 ${
      isLight ? 'bg-slate-900/60' : 'bg-black/80'
    } animate-fade-in`}>
      <div className={`border rounded-2xl w-full max-w-5xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden transition-colors ${
        isLight ? 'bg-white border-slate-200 text-slate-900' : 'bg-[#12141A] border-white/10 text-slate-200'
      }`}>
        {/* Modal Header */}
        <div className={`px-6 py-4 border-b flex items-center justify-between ${
          isLight ? 'border-slate-200 bg-slate-50' : 'border-white/10 bg-black/30'
        }`}>
          <div className="flex items-center space-x-3">
            <div className={`p-2.5 rounded-xl ${
              isLight ? 'bg-gradient-to-tr from-blue-600 to-indigo-600 text-white' : 'bg-gradient-to-tr from-blue-500 to-indigo-500 text-white'
            } shadow-md`}>
              <LayoutTemplate className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className={`text-base font-bold ${isLight ? 'text-slate-950' : 'text-slate-100'}`}>
                  {tr('Catálogo de Templates Arquiteturais', 'Architectural Template Catalog', 'Catálogo de Plantillas de Arquitectura')}
                </h2>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-400 border border-blue-500/30 flex items-center space-x-1">
                  <Sparkles className="w-3 h-3" />
                  <span>{tr('GenAI & Cloud', 'GenAI & Cloud', 'GenAI y Cloud')}</span>
                </span>
              </div>
              <p className={`text-xs mt-0.5 ${isLight ? 'text-slate-600 font-medium' : 'text-slate-400'}`}>
                {tr(
                  'Selecione modelos completos para OpenAI, Claude, Gemini, Meta Llama, AWS, Azure, GCP, OCI, MGC, Huawei Cloud, Alibaba Cloud e Multi-Cloud',
                  'Select ready-to-use templates for OpenAI, Claude, Gemini, Meta Llama, AWS, Azure, GCP, OCI, MGC, Huawei Cloud, Alibaba Cloud, and Multi-Cloud',
                  'Selecciona plantillas completas para OpenAI, Claude, Gemini, Meta Llama, AWS, Azure, GCP, OCI, MGC, Huawei Cloud, Alibaba Cloud y Multi-Cloud'
                )}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className={`p-1.5 rounded-lg transition-colors ${
              isLight ? 'hover:bg-slate-200 text-slate-600 hover:text-slate-900' : 'hover:bg-white/10 text-slate-400 hover:text-slate-200'
            }`}
            title={tr('Fechar (Esc)', 'Close (Esc)', 'Cerrar (Esc)')}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filters & Search Toolbar */}
        <div className={`px-6 py-3 border-b flex flex-wrap items-center justify-between gap-3 ${
          isLight ? 'border-slate-200 bg-slate-50/60' : 'border-white/5 bg-[#0f1118]'
        }`}>
          {/* Category Tabs — Ordered: Todos | AWS | Azure | GCP | OCI | MGC | Huawei | Alibaba | Multi-Cloud | IA | Enterprise */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              id="filter-tab-all"
              onClick={() => setActiveCategory('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                activeCategory === 'all'
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20'
                  : isLight
                  ? 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
                  : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
              }`}
            >
              {tr('Todos', 'All', 'Todos')} ({STARTER_TEMPLATES.length})
            </button>

            <button
              id="filter-tab-aws"
              onClick={() => setActiveCategory('aws')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                activeCategory === 'aws'
                  ? 'bg-amber-600 text-white border-amber-600 shadow-md shadow-amber-500/20'
                  : isLight
                  ? 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
                  : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
              }`}
            >
              <span>AWS</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                activeCategory === 'aws' ? 'bg-white/20 text-white' : 'bg-amber-500/20 text-amber-400'
              }`}>
                {awsTemplatesCount}
              </span>
            </button>

            <button
              id="filter-tab-azure"
              onClick={() => setActiveCategory('azure')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                activeCategory === 'azure'
                  ? 'bg-sky-600 text-white border-sky-600 shadow-md shadow-sky-500/20'
                  : isLight
                  ? 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
                  : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
              }`}
            >
              <span>Azure</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                activeCategory === 'azure' ? 'bg-white/20 text-white' : 'bg-sky-500/20 text-sky-400'
              }`}>
                {azureTemplatesCount}
              </span>
            </button>

            <button
              id="filter-tab-gcp"
              onClick={() => setActiveCategory('gcp')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                activeCategory === 'gcp'
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-500/20'
                  : isLight
                  ? 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
                  : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
              }`}
            >
              <span>Google Cloud</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                activeCategory === 'gcp' ? 'bg-white/20 text-white' : 'bg-emerald-500/20 text-emerald-400'
              }`}>
                {gcpTemplatesCount}
              </span>
            </button>

            <button
              id="filter-tab-oci"
              onClick={() => setActiveCategory('oci')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                activeCategory === 'oci'
                  ? 'bg-red-600 text-white border-red-600 shadow-md shadow-red-500/20'
                  : isLight
                  ? 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
                  : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
              }`}
            >
              <span>OCI</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                activeCategory === 'oci' ? 'bg-white/20 text-white' : 'bg-red-500/20 text-red-400'
              }`}>
                {ociTemplatesCount}
              </span>
            </button>

            <button
              id="filter-tab-mgc"
              onClick={() => setActiveCategory('magalu')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                activeCategory === 'magalu'
                  ? 'bg-[#0086FF] text-white border-[#0086FF] shadow-md shadow-[#0086FF]/25'
                  : isLight
                  ? 'bg-white hover:bg-sky-50 text-slate-800 border-slate-200 hover:border-[#0086FF]/50'
                  : 'bg-white/5 hover:bg-[#0086FF]/15 text-slate-200 border-white/10 hover:border-[#0086FF]/50'
              }`}
            >
              <img src="/assets/aistudio/image_2c6cea36.png" alt="MGC" className="w-3.5 h-3.5 object-contain rounded-[3px]" />
              <span>MGC</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                activeCategory === 'magalu' ? 'bg-white/20 text-white' : 'bg-[#0086FF]/20 text-[#38BDF8]'
              }`}>
                {mgcTemplatesCount}
              </span>
            </button>

            <button
              id="filter-tab-huawei"
              onClick={() => setActiveCategory('huawei')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                activeCategory === 'huawei'
                  ? 'bg-[#CF0A2C] text-white border-[#CF0A2C] shadow-md shadow-[#CF0A2C]/25'
                  : isLight
                  ? 'bg-white hover:bg-rose-50 text-slate-800 border-slate-200 hover:border-[#CF0A2C]/50'
                  : 'bg-white/5 hover:bg-[#CF0A2C]/15 text-slate-200 border-white/10 hover:border-[#CF0A2C]/50'
              }`}
            >
              <span>Huawei Cloud</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                activeCategory === 'huawei' ? 'bg-white/20 text-white' : 'bg-[#CF0A2C]/20 text-rose-400'
              }`}>
                {huaweiTemplatesCount}
              </span>
            </button>

            <button
              id="filter-tab-alibaba"
              onClick={() => setActiveCategory('alibaba')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                activeCategory === 'alibaba'
                  ? 'bg-[#FF6A00] text-white border-[#FF6A00] shadow-md shadow-[#FF6A00]/25'
                  : isLight
                  ? 'bg-white hover:bg-orange-50 text-slate-800 border-slate-200 hover:border-[#FF6A00]/50'
                  : 'bg-white/5 hover:bg-[#FF6A00]/15 text-slate-200 border-white/10 hover:border-[#FF6A00]/50'
              }`}
            >
              <span>Alibaba Cloud</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                activeCategory === 'alibaba' ? 'bg-white/20 text-white' : 'bg-[#FF6A00]/20 text-orange-400'
              }`}>
                {alibabaTemplatesCount}
              </span>
            </button>

            <button
              id="filter-tab-multicloud"
              onClick={() => setActiveCategory('multicloud')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                activeCategory === 'multicloud'
                  ? 'bg-purple-600 text-white border-purple-600 shadow-md shadow-purple-500/20'
                  : isLight
                  ? 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
                  : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
              }`}
            >
              <span>Multi-Cloud</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                activeCategory === 'multicloud' ? 'bg-white/20 text-white' : 'bg-purple-500/20 text-purple-400'
              }`}>
                {multicloudTemplatesCount}
              </span>
            </button>

            <button
              id="filter-tab-ai"
              onClick={() => setActiveCategory('ai')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                activeCategory === 'ai'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-transparent shadow-md shadow-blue-500/20'
                  : isLight
                  ? 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
                  : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
              }`}
            >
              <Bot className="w-3.5 h-3.5 text-emerald-400" />
              <span>{tr('Soluções de IA', 'AI Solutions', 'Soluciones de IA')}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                activeCategory === 'ai' ? 'bg-white/20 text-white' : 'bg-blue-500/20 text-blue-400'
              }`}>
                {aiTemplatesCount}
              </span>
            </button>

            <button
              id="filter-tab-enterprise"
              onClick={() => setActiveCategory('enterprise')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                activeCategory === 'enterprise'
                  ? 'bg-gradient-to-r from-teal-600 via-indigo-600 to-amber-600 text-white border-transparent shadow-md shadow-indigo-500/25'
                  : isLight
                  ? 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300'
                  : 'bg-white/5 hover:bg-white/10 text-slate-200 border-white/10'
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-amber-300" />
              <span>{tr('Enterprise (TOGAF, ArchiMate & C4)', 'Enterprise (TOGAF, ArchiMate & C4)', 'Enterprise (TOGAF, ArchiMate y C4)')}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                activeCategory === 'enterprise' ? 'bg-white/20 text-white' : 'bg-indigo-500/20 text-indigo-300'
              }`}>
                {enterpriseTemplatesCount}
              </span>
            </button>
          </div>

          {/* Quick Search Input */}
          <div className="relative min-w-[220px]">
            <Search className={`w-3.5 h-3.5 absolute left-3 top-2.5 ${isLight ? 'text-slate-400' : 'text-slate-500'}`} />
            <input
              id="input-search-templates"
              type="text"
              placeholder={tr('Buscar por IA, modelo, serviço...', 'Search by AI, model, service...', 'Buscar por IA, modelo, servicio...')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-8 pr-3 py-1.5 text-xs rounded-xl border outline-none transition-all ${
                isLight
                  ? 'bg-white border-slate-300 text-slate-900 focus:border-blue-500'
                  : 'bg-black/30 border-white/10 text-slate-100 focus:border-blue-500'
              }`}
            />
          </div>
        </div>

        {/* Gallery Content */}
        <div className="p-6 overflow-y-auto custom-scrollbar flex-1 min-h-0">
          {filteredTemplates.length === 0 ? (
            <div className="py-12 flex flex-col items-center justify-center text-center">
              <Bot className="w-12 h-12 text-slate-500/50 mb-3" />
              <p className="text-sm font-bold">{tr('Nenhum template encontrado', 'No templates found', 'No se encontraron plantillas')}</p>
              <p className="text-xs text-slate-500 mt-1">
                {tr(
                  'Tente ajustar a busca ou alternar a categoria acima.',
                  'Try adjusting your search or switching the category above.',
                  'Intenta ajustar tu búsqueda o cambiar la categoría arriba.'
                )}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 auto-rows-max items-stretch">
              {filteredTemplates.map((tmpl) => {
                const aiBadge = getAiBadge(tmpl.id);
                const isAi = isAiTemplate(tmpl);

                return (
                  <div
                    key={tmpl.id}
                    id={`btn-load-template-${tmpl.id}`}
                    onClick={() => handleSelectTemplate(tmpl)}
                    className={`border rounded-2xl p-5 cursor-pointer transition-all hover:shadow-xl group flex flex-col justify-between relative min-w-0 h-full text-left ${
                      isAi
                        ? isLight
                          ? 'bg-gradient-to-br from-slate-50 to-blue-50/40 hover:from-white hover:to-blue-50 border-blue-200 hover:border-blue-500 shadow-sm'
                          : 'bg-gradient-to-br from-[#121520] to-[#161a29] hover:from-[#171b2a] hover:to-[#1e2338] border-white/10 hover:border-blue-500/60 shadow-lg'
                        : isLight
                        ? 'bg-slate-50 hover:bg-slate-100 border-slate-200 hover:border-blue-500'
                        : 'bg-black/40 hover:bg-white/5 border-white/10 hover:border-blue-500/80'
                    }`}
                  >
                    <div className="min-w-0">
                      {/* Header Badges */}
                      <div className="flex items-center justify-between mb-2.5 gap-2">
                        <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                          <span
                            className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full border inline-flex items-center space-x-1 ${
                              tmpl.primaryProvider === 'aws'
                                ? 'bg-amber-500/15 text-amber-500 border-amber-500/30'
                                : tmpl.primaryProvider === 'azure'
                                ? 'bg-sky-500/15 text-sky-500 border-sky-500/30'
                                : tmpl.primaryProvider === 'gcp'
                                ? 'bg-emerald-500/15 text-emerald-500 border-emerald-500/30'
                                : tmpl.primaryProvider === 'oci'
                                ? 'bg-red-500/15 text-red-500 border-red-500/30'
                                : tmpl.primaryProvider === 'magalu'
                                ? 'bg-[#0086FF]/15 text-[#0086FF] border-[#0086FF]/35'
                                : tmpl.primaryProvider === 'huawei'
                                ? 'bg-[#CF0A2C]/15 text-[#CF0A2C] border-[#CF0A2C]/35'
                                : tmpl.primaryProvider === 'alibaba'
                                ? 'bg-[#FF6A00]/15 text-[#FF6A00] border-[#FF6A00]/35'
                                : 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30'
                            }`}
                          >
                            {tmpl.primaryProvider === 'magalu' && (
                              <img src="/assets/aistudio/image_2c6cea36.png" alt="MGC" className="w-3 h-3 object-contain" />
                            )}
                            <span>
                              {tmpl.primaryProvider === 'magalu'
                                ? 'MGC'
                                : tmpl.primaryProvider === 'huawei'
                                ? 'Huawei Cloud'
                                : tmpl.primaryProvider === 'alibaba'
                                ? 'Alibaba Cloud'
                                : tmpl.primaryProvider}
                            </span>
                          </span>

                          {aiBadge && (
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border flex items-center space-x-1 ${aiBadge.color}`}>
                              <Sparkles className="w-2.5 h-2.5 shrink-0" />
                              <span>{aiBadge.label}</span>
                            </span>
                          )}
                        </div>

                        <span className="text-[10px] font-mono text-slate-500 shrink-0">
                          {tmpl.nodes.length} {tr('nós', 'nodes', 'nodos')} • {tmpl.containers.length}{' '}
                          {tr('containers', 'containers', 'contenedores')}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className={`text-sm font-bold group-hover:text-blue-500 transition-colors leading-snug break-words ${
                        isLight ? 'text-slate-950' : 'text-slate-100'
                      }`}>
                        {tmpl.title}
                      </h3>

                      {/* Description */}
                      <p className={`text-xs mt-1.5 leading-relaxed line-clamp-3 break-words ${
                        isLight ? 'text-slate-600 font-medium' : 'text-slate-400'
                      }`}>
                        {tmpl.description}
                      </p>

                      {/* Key components preview tags */}
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {tmpl.nodes.slice(0, 4).map((node) => (
                          <span
                            key={node.id}
                            className={`text-[9px] font-semibold px-2 py-0.5 rounded-md border truncate max-w-[140px] ${
                              isLight
                                ? 'bg-white border-slate-200 text-slate-700'
                                : 'bg-white/5 border-white/10 text-slate-300'
                            }`}
                          >
                            {node.name}
                          </span>
                        ))}
                        {tmpl.nodes.length > 4 && (
                          <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-md ${
                            isLight ? 'text-slate-500' : 'text-slate-400'
                          }`}>
                            +{tmpl.nodes.length - 4} {tr('mais', 'more', 'más')}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Footer Action */}
                    <div className={`mt-4 pt-3 border-t flex items-center justify-between text-xs font-bold ${
                      isLight ? 'border-slate-200 text-blue-600 group-hover:text-blue-700' : 'border-white/10 text-blue-400 group-hover:text-blue-300'
                    }`}>
                      <span>{tr('Carregar Arquitetura no Canvas', 'Load Architecture onto Canvas', 'Cargar Arquitectura en el Lienzo')}</span>
                      <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
