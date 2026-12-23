import React, { useState, useEffect } from 'react';
import { DiagramState, DiagramNode, DiagramContainer, DiagramLink, CloudProvider, LinkRoutingType } from '../types';
import { inferProtocolForLink } from '../utils/protocolInfer';
import { CLOUD_ICONS, getIconByKey } from '../data/cloudIcons';
import { Trash2, Copy, Sliders, Info, Shield, Server, HardDrive, Cpu, Layers, ArrowRight, RefreshCw, Zap, FolderMinus, FolderPlus, FileSignature, FolderKanban, User, Briefcase, Building2, Calendar, ChevronRight, ChevronLeft, Search, Sparkles, Check, Rows, Columns, Spline, CornerDownRight, Minus, Waypoints, Move, RotateCcw, Activity, Tag, Rocket, Power, Square, ExternalLink } from 'lucide-react';
import { executeCloudResourceControl } from '../services/cloudDeployService';

interface PropertyPanelProps {
  diagram: DiagramState;
  setDiagram: React.Dispatch<React.SetStateAction<DiagramState>>;
  selectedNodeId: string | null;
  selectedContainerId: string | null;
  selectedLinkId: string | null;
  setSelectedNodeId: (id: string | null) => void;
  setSelectedContainerId: (id: string | null) => void;
  setSelectedLinkId: (id: string | null) => void;
  onRecordHistory: () => void;
  theme?: 'dark' | 'light';
  isCollapsed?: boolean;
  onToggleCollapse?: (collapsed: boolean) => void;
  activeConnectionId?: string | null;
  onOpenCloudDeploy?: (tab?: 'accounts' | 'deploy' | 'live') => void;
}

export const PropertyPanel: React.FC<PropertyPanelProps> = ({
  diagram,
  setDiagram,
  selectedNodeId,
  selectedContainerId,
  selectedLinkId,
  setSelectedNodeId,
  setSelectedContainerId,
  setSelectedLinkId,
  onRecordHistory,
  theme = 'dark',
  isCollapsed: controlledIsCollapsed,
  onToggleCollapse,
  activeConnectionId,
  onOpenCloudDeploy
}) => {
  const isLight = theme === 'light';
  const [internalCollapsed, setInternalCollapsed] = useState(false);
  const isCollapsed = controlledIsCollapsed !== undefined ? controlledIsCollapsed : internalCollapsed;
  const setIsCollapsed = (collapsed: boolean) => {
    setInternalCollapsed(collapsed);
    onToggleCollapse?.(collapsed);
  };
  const [isIconSelectorOpen, setIsIconSelectorOpen] = useState(false);
  const [iconSearchTerm, setIconSearchTerm] = useState('');
  const [iconProviderFilter, setIconProviderFilter] = useState<CloudProvider | 'all'>('all');
  const [liveControlBusy, setLiveControlBusy] = useState(false);
  const [liveControlMsg, setLiveControlMsg] = useState<string | null>(null);

  const selectedNode = diagram.nodes.find((n) => n.id === selectedNodeId);
  const selectedContainer = diagram.containers.find((c) => c.id === selectedContainerId);
  const selectedLink = diagram.links.find((l) => l.id === selectedLinkId);

  useEffect(() => {
    if (selectedNode) {
      setIconProviderFilter(selectedNode.provider);
    }
  }, [selectedNodeId, selectedNode?.provider]);

  const currentIconDef = selectedNode
    ? getIconByKey(selectedNode.iconKey) ||
      CLOUD_ICONS.find((i) => i.key === selectedNode.iconKey) ||
      CLOUD_ICONS.find((i) => i.key === 'generic_server')
    : null;

  const filteredIcons = selectedNode
    ? CLOUD_ICONS.filter((icon) => {
        const matchesProvider =
          iconProviderFilter === 'all' ? true : icon.provider === iconProviderFilter;
        const term = iconSearchTerm.toLowerCase().trim();
        const matchesSearch =
          !term ||
          icon.name.toLowerCase().includes(term) ||
          icon.key.toLowerCase().includes(term) ||
          icon.category.toLowerCase().includes(term) ||
          icon.description.toLowerCase().includes(term);
        return matchesProvider && matchesSearch;
      })
    : [];

  if (isCollapsed) {
    return (
      <aside
        id="property-inspector-collapsed"
        className={`w-12 border-l flex flex-col items-center py-4 select-none transition-all duration-200 z-20 ${
          isLight ? 'bg-white border-slate-200 text-slate-900' : 'bg-[#12141A] border-white/10 text-slate-300'
        }`}
      >
        <button
          onClick={() => setIsCollapsed(false)}
          className={`p-2 rounded-xl transition-all shadow-md border ${
            isLight
              ? 'bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-300'
              : 'bg-blue-600/20 hover:bg-blue-600/40 text-blue-400 border-blue-500/30'
          }`}
          title="Expandir detalhes do recurso (clique para abrir para a esquerda)"
        >
          <ChevronLeft className="w-5 h-5 text-blue-500" />
        </button>

        <div className="flex-1 flex flex-col items-center justify-center space-y-6">
          <Sliders className={`w-4 h-4 ${isLight ? 'text-slate-700' : 'text-slate-400'}`} />
          <span
            className={`text-[10px] font-bold uppercase tracking-widest whitespace-nowrap ${
              isLight ? 'text-slate-900' : 'text-slate-400'
            }`}
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            Detalhes dos Recursos
          </span>
        </div>
      </aside>
    );
  }

  if (!selectedNode && !selectedContainer && !selectedLink) {
    const metadata = diagram.metadata || {
      project: diagram.title || '',
      author: '',
      role: '',
      date: new Date().toLocaleDateString('pt-BR'),
      showOnCanvas: false
    };

    const updateMetadata = (key: string, value: any) => {
      onRecordHistory();
      setDiagram((prev) => ({
        ...prev,
        title: key === 'project' && value ? value : prev.title,
        metadata: {
          ...prev.metadata,
          [key]: value
        }
      }));
    };

    return (
      <aside className={`w-80 border-l p-4 text-xs flex flex-col h-full overflow-y-auto select-none space-y-4 transition-colors ${
        isLight ? 'bg-[#F8FCFD] border-[#ADE8F4] text-[#03045E]' : 'bg-[#020B24] border-[#023E8A]/40 text-slate-100'
      }`}>
        <div className={`flex items-center justify-between pb-3 border-b ${isLight ? 'border-[#ADE8F4]/80' : 'border-[#023E8A]/30'}`}>
          <div className="flex items-center space-x-2">
            <div className={`p-2 rounded-lg border ${
              isLight ? 'bg-blue-50 text-blue-700 border-blue-300' : 'bg-blue-600/20 text-blue-400 border-blue-500/30'
            }`}>
              <FileSignature className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className={`font-bold text-sm ${isLight ? 'text-slate-950' : 'text-slate-100'}`}>Carimbo do Diagrama</h3>
              <p className={`text-[10px] ${isLight ? 'text-slate-700 font-medium' : 'text-slate-400'}`}>Dados de identificação da arquitetura</p>
            </div>
          </div>

          <button
            onClick={() => setIsCollapsed(true)}
            className={`p-1.5 rounded-lg border transition-all ${
              isLight
                ? 'hover:bg-slate-100 text-slate-800 border-slate-300'
                : 'hover:bg-white/10 text-slate-300 border-white/10'
            }`}
            title="Recolher detalhes do recurso para a direita"
          >
            <ChevronRight className="w-4 h-4 text-blue-500" />
          </button>
        </div>

        <div className="space-y-3.5">
          {/* Projeto */}
          <div>
            <label className={`block text-[11px] font-bold mb-1 flex items-center space-x-1.5 ${isLight ? 'text-slate-950' : 'text-slate-400'}`}>
              <FolderKanban className="w-3.5 h-3.5 text-blue-600" />
              <span>Projeto</span>
            </label>
            <input
              type="text"
              value={metadata.project ?? diagram.title ?? ''}
              onChange={(e) => updateMetadata('project', e.target.value)}
              placeholder="Nome do Projeto..."
              className={`w-full border focus:border-blue-600 rounded-lg px-3 py-1.5 text-xs font-semibold outline-none transition-colors ${
                isLight ? 'bg-slate-100 border-slate-300 text-slate-950 placeholder-slate-500' : 'bg-black/40 border-white/10 text-slate-100'
              }`}
            />
          </div>

          {/* Autor */}
          <div>
            <label className={`block text-[11px] font-bold mb-1 flex items-center space-x-1.5 ${isLight ? 'text-slate-950' : 'text-slate-400'}`}>
              <User className="w-3.5 h-3.5 text-emerald-600" />
              <span>Autor</span>
            </label>
            <input
              type="text"
              value={metadata.author ?? ''}
              onChange={(e) => updateMetadata('author', e.target.value)}
              placeholder="Nome do Autor..."
              className={`w-full border focus:border-blue-600 rounded-lg px-3 py-1.5 text-xs font-semibold outline-none transition-colors ${
                isLight ? 'bg-slate-100 border-slate-300 text-slate-950 placeholder-slate-500' : 'bg-black/40 border-white/10 text-slate-100'
              }`}
            />
          </div>

          {/* Cargo */}
          <div>
            <label className={`block text-[11px] font-bold mb-1 flex items-center space-x-1.5 ${isLight ? 'text-slate-950' : 'text-slate-400'}`}>
              <Briefcase className="w-3.5 h-3.5 text-amber-600" />
              <span>Cargo / Posição</span>
            </label>
            <input
              type="text"
              value={metadata.role ?? ''}
              onChange={(e) => updateMetadata('role', e.target.value)}
              placeholder="Ex: Arquiteto de Soluções"
              className={`w-full border focus:border-blue-600 rounded-lg px-3 py-1.5 text-xs font-semibold outline-none transition-colors ${
                isLight ? 'bg-slate-100 border-slate-300 text-slate-950 placeholder-slate-500' : 'bg-black/40 border-white/10 text-slate-100'
              }`}
            />
          </div>

          {/* Empresa / Organização */}
          <div>
            <label className={`block text-[11px] font-bold mb-1 flex items-center space-x-1.5 ${isLight ? 'text-slate-950' : 'text-slate-400'}`}>
              <Building2 className="w-3.5 h-3.5 text-purple-600" />
              <span>Empresa / Organização</span>
            </label>
            <input
              type="text"
              value={metadata.company ?? ''}
              onChange={(e) => updateMetadata('company', e.target.value)}
              placeholder="Ex: EdsInfoBR Consultoria"
              className={`w-full border focus:border-blue-600 rounded-lg px-3 py-1.5 text-xs font-semibold outline-none transition-colors ${
                isLight ? 'bg-slate-100 border-slate-300 text-slate-950 placeholder-slate-500' : 'bg-black/40 border-white/10 text-slate-100'
              }`}
            />
          </div>

          {/* Data */}
          <div>
            <label className={`block text-[11px] font-bold mb-1 flex items-center space-x-1.5 ${isLight ? 'text-slate-950' : 'text-slate-400'}`}>
              <Calendar className="w-3.5 h-3.5 text-blue-600" />
              <span>Data</span>
            </label>
            <input
              type="text"
              value={metadata.date ?? new Date().toLocaleDateString('pt-BR')}
              onChange={(e) => updateMetadata('date', e.target.value)}
              placeholder="Ex: 28/07/2026"
              className={`w-full border focus:border-blue-600 rounded-lg px-3 py-1.5 text-xs font-semibold outline-none transition-colors ${
                isLight ? 'bg-slate-100 border-slate-300 text-slate-950 placeholder-slate-500' : 'bg-black/40 border-white/10 text-slate-100'
              }`}
            />
          </div>

          {/* Toggle Display on Canvas */}
          <div className={`pt-2 border-t flex items-center justify-between ${isLight ? 'border-slate-200' : 'border-white/10'}`}>
            <span className={`text-xs font-bold ${isLight ? 'text-slate-950' : 'text-slate-300'}`}>Exibir Carimbo no Canvas</span>
            <button
              type="button"
              onClick={() => updateMetadata('showOnCanvas', metadata.showOnCanvas === true ? false : true)}
              className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                metadata.showOnCanvas === true ? 'bg-blue-600' : isLight ? 'bg-slate-300' : 'bg-slate-700'
              }`}
            >
              <span
                className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                  metadata.showOnCanvas === true ? 'translate-x-4.5' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>
        </div>

        <div className={`pt-4 border-t text-center text-[11px] leading-relaxed ${
          isLight ? 'border-slate-200 text-slate-700 font-medium' : 'border-white/10 text-slate-500'
        }`}>
          <Info className={`w-4 h-4 mx-auto mb-1 ${isLight ? 'text-slate-700' : 'text-slate-600'}`} />
          <span>Selecione qualquer nó, VPC ou conexão no canvas para inspecionar e alterar suas propriedades.</span>
        </div>
      </aside>
    );
  }

  // Handle Node Property Updates
  const updateNode = (updater: (node: DiagramNode) => DiagramNode) => {
    if (!selectedNodeId) return;
    onRecordHistory();
    setDiagram((prev) => ({
      ...prev,
      nodes: prev.nodes.map((n) => (n.id === selectedNodeId ? updater(n) : n))
    }));
  };

  // Handle Container Property Updates
  const updateContainer = (updater: (container: DiagramContainer) => DiagramContainer) => {
    if (!selectedContainerId) return;
    onRecordHistory();
    setDiagram((prev) => ({
      ...prev,
      containers: prev.containers.map((c) => (c.id === selectedContainerId ? updater(c) : c))
    }));
  };

  // Handle Link Property Updates
  const updateLink = (updater: (link: DiagramLink) => DiagramLink) => {
    if (!selectedLinkId) return;
    onRecordHistory();
    setDiagram((prev) => ({
      ...prev,
      links: prev.links.map((l) => (l.id === selectedLinkId ? updater(l) : l))
    }));
  };

  const applyLineTypeToAll = (lineType: LinkRoutingType) => {
    onRecordHistory();
    setDiagram((prev) => ({
      ...prev,
      links: prev.links.map((l) => ({ ...l, lineType }))
    }));
  };

  const handleDuplicate = () => {
    if (!selectedNodeId && !selectedContainerId) return;
    onRecordHistory();
    const timestamp = Date.now();
    if (selectedNodeId) {
      const node = diagram.nodes.find((n) => n.id === selectedNodeId);
      if (node) {
        const newNode: DiagramNode = {
          ...node,
          id: `node_${timestamp}`,
          name: `${node.name} (Cópia)`,
          x: node.x + 30,
          y: node.y + 30,
          specs: { ...node.specs }
        };
        setDiagram((prev) => ({
          ...prev,
          nodes: [...prev.nodes, newNode]
        }));
        setSelectedNodeId(newNode.id);
      }
    } else if (selectedContainerId) {
      const container = diagram.containers.find((c) => c.id === selectedContainerId);
      if (container) {
        const newContainer: DiagramContainer = {
          ...container,
          id: `c_${timestamp}`,
          name: `${container.name} (Cópia)`,
          x: container.x + 30,
          y: container.y + 30
        };
        setDiagram((prev) => ({
          ...prev,
          containers: [...prev.containers, newContainer]
        }));
        setSelectedContainerId(newContainer.id);
      }
    }
  };

  const handleDelete = () => {
    onRecordHistory();
    if (selectedNodeId) {
      setDiagram((prev) => ({
        ...prev,
        nodes: prev.nodes.filter((n) => n.id !== selectedNodeId),
        links: prev.links.filter((l) => l.from !== selectedNodeId && l.to !== selectedNodeId)
      }));
      setSelectedNodeId(null);
    } else if (selectedContainerId) {
      setDiagram((prev) => ({
        ...prev,
        nodes: prev.nodes.map((n) =>
          n.containerId === selectedContainerId ? { ...n, containerId: undefined } : n
        ),
        containers: prev.containers.filter((c) => c.id !== selectedContainerId)
      }));
      setSelectedContainerId(null);
    } else if (selectedLinkId) {
      setDiagram((prev) => ({
        ...prev,
        links: prev.links.filter((l) => l.id !== selectedLinkId)
      }));
      setSelectedLinkId(null);
    }
  };

  return (
    <aside id="property-inspector-panel" className={`w-80 border-l flex flex-col h-full z-20 shadow-xl select-none transition-colors ${
      isLight ? 'bg-[#F8FCFD] border-[#ADE8F4] text-[#03045E]' : 'bg-[#020B24] border-[#023E8A]/40 text-slate-100'
    }`}>
      {/* Inspector Header */}
      <div className={`p-3.5 border-b flex items-center justify-between ${
        isLight ? 'border-[#ADE8F4]/80 bg-[#ADE8F4]/15' : 'border-[#023E8A]/30 bg-[#03045E]/30'
      }`}>
        <div className="flex items-center space-x-2">
          <Sliders className="w-4 h-4 text-blue-600" />
          <span className={`font-bold text-xs uppercase tracking-wider ${isLight ? 'text-slate-950' : 'text-slate-300'}`}>
            {selectedNode ? 'Resource Inspector' : selectedContainer ? 'Container Inspector' : 'Link Inspector'}
          </span>
        </div>

        <div className="flex items-center space-x-1">
          {(selectedNode || selectedContainer) && (
            <button
              onClick={handleDuplicate}
              title="Duplicar Item (Ctrl+D)"
              className="p-1.5 hover:bg-blue-500/20 text-blue-600 rounded-md transition-colors flex items-center space-x-1"
            >
              <Copy className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            onClick={handleDelete}
            title="Excluir Item (Delete)"
            className="p-1.5 hover:bg-red-500/20 text-red-600 rounded-md transition-colors flex items-center space-x-1"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setIsCollapsed(true)}
            title="Recolher detalhes do recurso para a direita"
            className={`p-1.5 rounded-md transition-colors ml-1 ${
              isLight ? 'hover:bg-slate-200 text-slate-800' : 'hover:bg-white/10 text-slate-300'
            }`}
          >
            <ChevronRight className="w-4 h-4 text-blue-500" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {/* ================= NODE INSPECTOR ================= */}
        {selectedNode && (
          <>
            {/* Resource Name */}
            <div>
              <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-slate-950' : 'text-slate-400'}`}>
                Resource Name
              </label>
              <input
                type="text"
                value={selectedNode.name}
                onChange={(e) => updateNode((n) => ({ ...n, name: e.target.value }))}
                className={`w-full border rounded-md px-3 py-1.5 text-xs font-semibold outline-none ${
                  isLight ? 'bg-slate-100 border-slate-300 text-slate-950 focus:border-blue-600' : 'bg-black/40 border-white/10 text-slate-100 focus:border-blue-500'
                }`}
              />
            </div>

            {/* Quick Actions / Clone Button for Node */}
            <div className={`p-2.5 rounded-xl border space-y-2 ${
              isLight ? 'bg-slate-50 border-slate-200' : 'bg-black/30 border-white/10'
            }`}>
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-bold uppercase tracking-wider ${isLight ? 'text-slate-700' : 'text-slate-400'}`}>
                  Ações Rápidas
                </span>
                <span className="text-[9px] text-slate-400 font-mono">Offset: +30px</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  id="btn-clone-node"
                  onClick={handleDuplicate}
                  className={`px-3 py-2 rounded-lg text-xs font-bold border transition-all flex items-center justify-center space-x-1.5 shadow-sm ${
                    isLight
                      ? 'bg-blue-600 hover:bg-blue-700 text-white border-blue-600'
                      : 'bg-blue-600 hover:bg-blue-500 text-white border-blue-500'
                  }`}
                  title="Clonar Nó - Cria uma cópia idêntica do nó selecionado posicionada ligeiramente deslocada"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Clonar Nó</span>
                </button>

                <button
                  type="button"
                  id="btn-delete-node"
                  onClick={handleDelete}
                  className={`px-3 py-2 rounded-lg text-xs font-bold border transition-all flex items-center justify-center space-x-1.5 shadow-sm ${
                    isLight
                      ? 'bg-red-50 hover:bg-red-100 text-red-700 border-red-200'
                      : 'bg-red-500/10 hover:bg-red-500/20 text-red-400 border-red-500/30'
                  }`}
                  title="Excluir Nó"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Excluir</span>
                </button>

                {diagram.nodes.length > 1 && (
                  <div className="col-span-2 pt-2 border-t flex items-center justify-between gap-2 border-white/10">
                    <button
                      type="button"
                      id="btn-prop-align-h"
                      onClick={() => {
                        onRecordHistory();
                        const avgY = Math.round(diagram.nodes.reduce((s, n) => s + n.y, 0) / diagram.nodes.length / 20) * 20;
                        updateNode((n) => ({ ...n, y: avgY }));
                      }}
                      className={`flex-1 px-2 py-1.5 rounded-lg text-xs font-semibold border transition-all flex items-center justify-center space-x-1.5 shadow-sm ${
                        isLight
                          ? 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
                          : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
                      }`}
                      title="Alinhar este nó ao eixo horizontal médio dos outros componentes"
                    >
                      <Rows className="w-3.5 h-3.5 text-blue-400" />
                      <span>Alinhar Horiz.</span>
                    </button>

                    <button
                      type="button"
                      id="btn-prop-align-v"
                      onClick={() => {
                        onRecordHistory();
                        const avgX = Math.round(diagram.nodes.reduce((s, n) => s + n.x, 0) / diagram.nodes.length / 20) * 20;
                        updateNode((n) => ({ ...n, x: avgX }));
                      }}
                      className={`flex-1 px-2 py-1.5 rounded-lg text-xs font-semibold border transition-all flex items-center justify-center space-x-1.5 shadow-sm ${
                        isLight
                          ? 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
                          : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
                      }`}
                      title="Alinhar este nó ao eixo vertical médio dos outros componentes"
                    >
                      <Columns className="w-3.5 h-3.5 text-blue-400" />
                      <span>Alinhar Vert.</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Provider & Category Badges */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-slate-950' : 'text-slate-400'}`}>
                  Cloud Provider
                </label>
                <select
                  value={selectedNode.provider}
                  onChange={(e) => updateNode((n) => ({ ...n, provider: e.target.value as CloudProvider }))}
                  className={`w-full border rounded-md px-2.5 py-1.5 text-xs outline-none uppercase font-bold ${
                    isLight ? 'bg-slate-100 border-slate-300 text-slate-950 focus:border-blue-600' : 'bg-black/40 border-white/10 text-slate-100 focus:border-blue-500'
                  }`}
                >
                  <option value="aws">AWS</option>
                  <option value="azure">Azure</option>
                  <option value="gcp">GCP</option>
                  <option value="oci">OCI</option>
                  <option value="magalu">MGC</option>
                  <option value="huawei">Huawei Cloud</option>
                  <option value="alibaba">Alibaba Cloud</option>
                  <option value="generic">Generic</option>
                </select>
              </div>

              <div>
                <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-slate-950' : 'text-slate-400'}`}>
                  Category
                </label>
                <input
                  type="text"
                  disabled
                  value={selectedNode.category}
                  className={`w-full border rounded-md px-2.5 py-1.5 text-xs outline-none uppercase font-bold ${
                    isLight ? 'bg-slate-200/80 border-slate-300 text-slate-800' : 'bg-black/20 border-white/5 text-slate-500'
                  }`}
                />
              </div>
            </div>

            {/* Icon Selector / Architecture Symbol Swap */}
            <div>
              <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1 flex items-center justify-between ${isLight ? 'text-slate-950' : 'text-slate-400'}`}>
                <div className="flex items-center space-x-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>Icon Selector</span>
                </div>
                <span className="text-[9px] text-blue-500 font-mono font-bold uppercase">
                  {selectedNode.provider === 'magalu' ? 'MGC' : selectedNode.provider === 'huawei' ? 'Huawei' : selectedNode.provider === 'alibaba' ? 'Alibaba' : selectedNode.provider} Icons
                </span>
              </label>

              {/* Current Selected Icon Box with Swap trigger button */}
              <div className={`flex items-center justify-between p-2 rounded-xl border transition-all ${
                isLight ? 'bg-slate-50 border-slate-300 hover:border-blue-400' : 'bg-black/40 border-white/10 hover:border-blue-500/50'
              }`}>
                <div className="flex items-center space-x-2.5 overflow-hidden">
                  <div 
                    className="w-8 h-8 rounded-lg p-1 flex-shrink-0 flex items-center justify-center border bg-slate-900/10"
                    style={{ borderColor: `${currentIconDef?.brandColor || '#3b82f6'}40` }}
                    dangerouslySetInnerHTML={{ __html: currentIconDef?.svg || '' }}
                  />
                  <div className="flex flex-col min-w-0">
                    <span className={`text-xs font-bold truncate ${isLight ? 'text-slate-900' : 'text-slate-100'}`}>
                      {currentIconDef?.name || selectedNode.iconKey}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-400 truncate">
                      {currentIconDef?.category || selectedNode.category} • {currentIconDef?.key}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  id="btn-open-icon-selector"
                  onClick={() => setIsIconSelectorOpen(!isIconSelectorOpen)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border flex items-center space-x-1.5 transition-all shadow-sm flex-shrink-0 ml-2 ${
                    isIconSelectorOpen
                      ? 'bg-blue-600 border-blue-500 text-white'
                      : isLight
                      ? 'bg-blue-50 hover:bg-blue-100 border-blue-200 text-blue-800'
                      : 'bg-blue-500/10 hover:bg-blue-500/20 border-blue-500/30 text-blue-300'
                  }`}
                  title="Trocar ícone por outro do mesmo provedor ou do catálogo"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isIconSelectorOpen ? 'animate-spin-once' : ''}`} />
                  <span>{isIconSelectorOpen ? 'Fechar' : 'Alterar'}</span>
                </button>
              </div>

              {/* Expandable Icon Selector Grid */}
              {isIconSelectorOpen && (
                <div className={`mt-2 p-2.5 rounded-xl border text-xs space-y-2 shadow-inner transition-all ${
                  isLight ? 'bg-slate-100/90 border-slate-300' : 'bg-black/60 border-white/10'
                }`}>
                  {/* Search & Provider Filter Bar */}
                  <div className="flex items-center space-x-1.5">
                    <div className="relative flex-1">
                      <Search className="w-3.5 h-3.5 absolute left-2 top-2 text-slate-400" />
                      <input
                        id="input-search-node-icon"
                        type="text"
                        value={iconSearchTerm}
                        onChange={(e) => setIconSearchTerm(e.target.value)}
                        placeholder="Buscar ícone (ex: ec2, s3, database)..."
                        className={`w-full pl-7 pr-2 py-1 rounded-lg border text-[11px] outline-none transition-colors ${
                          isLight ? 'bg-white border-slate-300 text-slate-900 focus:border-blue-500' : 'bg-[#12141A] border-white/10 text-slate-100 focus:border-blue-500'
                        }`}
                      />
                    </div>

                    <select
                      value={iconProviderFilter}
                      onChange={(e) => setIconProviderFilter(e.target.value as CloudProvider | 'all')}
                      className={`border rounded-lg px-2 py-1 text-[11px] font-bold outline-none uppercase ${
                        isLight ? 'bg-white border-slate-300 text-slate-800' : 'bg-[#12141A] border-white/10 text-slate-200'
                      }`}
                      title="Filtrar ícones por provedor"
                    >
                      <option value={selectedNode.provider}>{selectedNode.provider === 'magalu' ? 'MGC' : selectedNode.provider === 'huawei' ? 'HUAWEI' : selectedNode.provider === 'alibaba' ? 'ALIBABA' : selectedNode.provider.toUpperCase()}</option>
                      <option value="all">TODOS</option>
                      <option value="aws">AWS</option>
                      <option value="azure">AZURE</option>
                      <option value="gcp">GCP</option>
                      <option value="oci">OCI</option>
                      <option value="magalu">MGC</option>
                      <option value="huawei">HUAWEI</option>
                      <option value="alibaba">ALIBABA</option>
                      <option value="generic">GENERIC</option>
                    </select>
                  </div>

                  {/* Helper count notice */}
                  <div className="flex items-center justify-between text-[10px] text-slate-400 px-0.5">
                    <span>Ícones ({filteredIcons.length} disponíveis)</span>
                    {iconProviderFilter !== 'all' && (
                      <button
                        type="button"
                        onClick={() => setIconProviderFilter('all')}
                        className="text-blue-500 hover:underline text-[10px] font-semibold"
                      >
                        Ver todos
                      </button>
                    )}
                  </div>

                  {/* Grid of Approved Icons */}
                  <div className="grid grid-cols-3 gap-1.5 max-h-56 overflow-y-auto custom-scrollbar p-0.5">
                    {filteredIcons.map((icon) => {
                      const isSelectedIcon = icon.key === selectedNode.iconKey;
                      return (
                        <button
                          key={icon.key}
                          type="button"
                          onClick={() => {
                            updateNode((n) => ({
                              ...n,
                              iconKey: icon.key,
                              category: icon.category,
                              resourceType: icon.defaultResourceType || n.resourceType
                            }));
                          }}
                          title={`${icon.name} (${icon.provider === 'magalu' ? 'MGC' : icon.provider === 'huawei' ? 'Huawei Cloud' : icon.provider === 'alibaba' ? 'Alibaba Cloud' : icon.provider.toUpperCase()}) - ${icon.description}`}
                          className={`p-2 rounded-xl border flex flex-col items-center justify-center text-center transition-all group relative ${
                            isSelectedIcon
                              ? 'ring-2 ring-blue-500 border-blue-500 ' + (isLight ? 'bg-blue-50/80' : 'bg-blue-500/20')
                              : isLight
                              ? 'bg-white hover:bg-slate-50 border-slate-200 hover:border-blue-400 hover:shadow-sm'
                              : 'bg-[#12141A] hover:bg-white/5 border-white/5 hover:border-blue-500/50'
                          }`}
                        >
                          <div
                            className="w-7 h-7 flex items-center justify-center mb-1 group-hover:scale-110 transition-transform"
                            dangerouslySetInnerHTML={{ __html: icon.svg }}
                          />
                          <span className={`text-[10px] font-bold line-clamp-1 w-full leading-tight ${
                            isSelectedIcon ? 'text-blue-600 font-extrabold' : isLight ? 'text-slate-800' : 'text-slate-200'
                          }`}>
                            {icon.name.replace(/^(AWS|Azure|GCP|OCI)\s+/, '')}
                          </span>
                          <span
                            className="text-[8px] font-mono font-bold uppercase mt-0.5 px-1 rounded"
                            style={{
                              backgroundColor: `${icon.brandColor || '#3b82f6'}15`,
                              color: icon.brandColor || '#3b82f6'
                            }}
                          >
                            {icon.category}
                          </span>

                          {isSelectedIcon && (
                            <div className="absolute -top-1 -right-1 bg-blue-600 text-white w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold shadow">
                              ✓
                            </div>
                          )}
                        </button>
                      );
                    })}

                    {filteredIcons.length === 0 && (
                      <div className="col-span-3 py-6 text-center text-slate-400 text-xs">
                        Nenhum ícone encontrado para a busca "{iconSearchTerm}".
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Instance Sizing / Machine Type */}
            <div>
              <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-slate-950' : 'text-slate-400'}`}>
                Instance Type / Tier
              </label>
              <input
                type="text"
                value={selectedNode.specs.instanceType || ''}
                placeholder="e.g. t3.medium, Standard_D2s_v3, e2-standard-2"
                onChange={(e) => updateNode((n) => ({ ...n, specs: { ...n.specs, instanceType: e.target.value } }))}
                className={`w-full border rounded-md px-3 py-1.5 text-xs font-mono font-semibold outline-none ${
                  isLight ? 'bg-slate-100 border-slate-300 text-slate-950 focus:border-blue-600' : 'bg-black/40 border-white/10 text-slate-100 focus:border-blue-500'
                }`}
              />
            </div>

            {/* Count & Storage */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-slate-950' : 'text-slate-400'}`}>
                  Instance Count
                </label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={selectedNode.specs.count || 1}
                  onChange={(e) => updateNode((n) => ({ ...n, specs: { ...n.specs, count: parseInt(e.target.value) || 1 } }))}
                  className={`w-full border rounded-md px-3 py-1.5 text-xs font-semibold outline-none ${
                    isLight ? 'bg-slate-100 border-slate-300 text-slate-950 focus:border-blue-600' : 'bg-black/40 border-white/10 text-slate-100 focus:border-blue-500'
                  }`}
                />
              </div>

              <div>
                <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-slate-950' : 'text-slate-400'}`}>
                  Storage (GB)
                </label>
                <input
                  type="number"
                  min="0"
                  step="10"
                  value={selectedNode.specs.storageGb || 0}
                  onChange={(e) => updateNode((n) => ({ ...n, specs: { ...n.specs, storageGb: parseInt(e.target.value) || 0 } }))}
                  className={`w-full border rounded-md px-3 py-1.5 text-xs font-semibold outline-none ${
                    isLight ? 'bg-slate-100 border-slate-300 text-slate-950 focus:border-blue-600' : 'bg-black/40 border-white/10 text-slate-100 focus:border-blue-500'
                  }`}
                />
              </div>
            </div>

            {/* Region */}
            <div>
              <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-slate-950' : 'text-slate-400'}`}>
                Deployment Region
              </label>
              <input
                type="text"
                value={selectedNode.specs.region || ''}
                placeholder="e.g. us-east-1, eastus, us-central1, us-ashburn-1"
                onChange={(e) => updateNode((n) => ({ ...n, specs: { ...n.specs, region: e.target.value } }))}
                className={`w-full border rounded-md px-3 py-1.5 text-xs font-semibold outline-none ${
                  isLight ? 'bg-slate-100 border-slate-300 text-slate-950 focus:border-blue-600' : 'bg-black/40 border-white/10 text-slate-100 focus:border-blue-500'
                }`}
              />
            </div>

            {/* Terraform Resource Type */}
            <div>
              <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-slate-950' : 'text-slate-400'}`}>
                Terraform Resource Type
              </label>
              <input
                type="text"
                value={selectedNode.resourceType}
                onChange={(e) => updateNode((n) => ({ ...n, resourceType: e.target.value }))}
                className={`w-full border rounded-md px-3 py-1.5 text-xs font-mono outline-none ${
                  isLight ? 'bg-slate-100 border-slate-300 text-emerald-900 font-bold' : 'bg-black/40 border-white/10 text-emerald-400'
                }`}
              />
            </div>

            {/* Controle de Infraestrutura Live */}
            {['aws', 'gcp', 'azure', 'oci'].includes(selectedNode.provider) && (
              <div
                className={`p-3 rounded-xl border space-y-2.5 ${
                  isLight ? 'bg-slate-50 border-slate-200' : 'bg-black/30 border-white/10'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 ${isLight ? 'text-slate-800' : 'text-slate-300'}`}>
                    <Activity className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Infraestrutura Live</span>
                  </span>
                  <span
                    className={`font-mono text-[10px] font-bold uppercase ${
                      selectedNode.liveState?.status === 'running'
                        ? 'text-emerald-500'
                        : selectedNode.liveState?.status === 'stopped'
                        ? 'text-amber-500'
                        : selectedNode.liveState?.status === 'error'
                        ? 'text-rose-500'
                        : 'text-slate-400'
                    }`}
                  >
                    {selectedNode.liveState?.status || 'não provisionado'}
                  </span>
                </div>

                {selectedNode.liveState?.cloudResourceId ? (
                  <div className="space-y-1.5 font-mono text-[11px] tabular-nums">
                    <div className="truncate">
                      <span className="text-slate-400">ID: </span>
                      <span>{selectedNode.liveState.cloudResourceId}</span>
                    </div>
                    {(selectedNode.liveState.publicIp || selectedNode.liveState.endpoint) && (
                      <div className="truncate">
                        <span className="text-slate-400">Endpoint: </span>
                        <span>{selectedNode.liveState.publicIp || selectedNode.liveState.endpoint}</span>
                      </div>
                    )}

                    {(selectedNode.liveState.connectionId || activeConnectionId) && (
                      <div className="grid grid-cols-3 gap-1.5 pt-1 font-sans">
                        <button
                          type="button"
                          disabled={liveControlBusy}
                          onClick={async () => {
                            const connId = selectedNode.liveState?.connectionId || activeConnectionId;
                            if (!connId || !selectedNode.liveState?.cloudResourceId) return;
                            setLiveControlBusy(true);
                            setLiveControlMsg(null);
                            try {
                              const res = await executeCloudResourceControl({
                                connectionId: connId,
                                resourceId: selectedNode.liveState.cloudResourceId,
                                resourceType: selectedNode.resourceType,
                                action: 'start',
                              });
                              updateNode((n) => ({
                                ...n,
                                liveState: { ...n.liveState!, status: 'running', lastSyncedAt: new Date().toISOString() },
                              }));
                              setLiveControlMsg(res.message);
                            } catch (err: any) {
                              setLiveControlMsg(err?.message || 'Erro ao iniciar');
                            } finally {
                              setLiveControlBusy(false);
                            }
                          }}
                          className="flex items-center justify-center gap-1 rounded bg-emerald-600 hover:bg-emerald-500 px-2 py-1 text-[10px] font-bold text-white whitespace-nowrap"
                        >
                          <Power className="w-3 h-3" />
                          <span>Iniciar</span>
                        </button>
                        <button
                          type="button"
                          disabled={liveControlBusy}
                          onClick={async () => {
                            const connId = selectedNode.liveState?.connectionId || activeConnectionId;
                            if (!connId || !selectedNode.liveState?.cloudResourceId) return;
                            setLiveControlBusy(true);
                            setLiveControlMsg(null);
                            try {
                              const res = await executeCloudResourceControl({
                                connectionId: connId,
                                resourceId: selectedNode.liveState.cloudResourceId,
                                resourceType: selectedNode.resourceType,
                                action: 'stop',
                              });
                              updateNode((n) => ({
                                ...n,
                                liveState: { ...n.liveState!, status: 'stopped', lastSyncedAt: new Date().toISOString() },
                              }));
                              setLiveControlMsg(res.message);
                            } catch (err: any) {
                              setLiveControlMsg(err?.message || 'Erro ao parar');
                            } finally {
                              setLiveControlBusy(false);
                            }
                          }}
                          className="flex items-center justify-center gap-1 rounded bg-amber-600 hover:bg-amber-500 px-2 py-1 text-[10px] font-bold text-white whitespace-nowrap"
                        >
                          <Square className="w-3 h-3" />
                          <span>Parar</span>
                        </button>
                        <button
                          type="button"
                          disabled={liveControlBusy}
                          onClick={async () => {
                            const connId = selectedNode.liveState?.connectionId || activeConnectionId;
                            if (!connId || !selectedNode.liveState?.cloudResourceId) return;
                            setLiveControlBusy(true);
                            setLiveControlMsg(null);
                            try {
                              const res = await executeCloudResourceControl({
                                connectionId: connId,
                                resourceId: selectedNode.liveState.cloudResourceId,
                                resourceType: selectedNode.resourceType,
                                action: 'reboot',
                              });
                              setLiveControlMsg(res.message);
                            } catch (err: any) {
                              setLiveControlMsg(err?.message || 'Erro ao reiniciar');
                            } finally {
                              setLiveControlBusy(false);
                            }
                          }}
                          className="flex items-center justify-center gap-1 rounded border border-blue-500/40 bg-blue-500/15 px-2 py-1 text-[10px] font-bold text-blue-500 hover:bg-blue-500/25 whitespace-nowrap"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Reboot</span>
                        </button>
                      </div>
                    )}

                    {selectedNode.liveState.consoleUrl && (
                      <a
                        href={selectedNode.liveState.consoleUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-sans font-semibold text-blue-500 hover:underline pt-0.5"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>Abrir no Console {selectedNode.provider.toUpperCase()}</span>
                      </a>
                    )}
                    {liveControlMsg && (
                      <div className="font-sans text-[10px] text-emerald-500 pt-0.5">
                        {liveControlMsg}
                      </div>
                    )}
                  </div>
                ) : (
                  <p className={`text-[11px] leading-snug ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                    Conecte sua conta e faça o deploy via Terraform para controlar este recurso direto do Canvas.
                  </p>
                )}

                {onOpenCloudDeploy && (
                  <button
                    type="button"
                    onClick={() => onOpenCloudDeploy(selectedNode.liveState?.cloudResourceId ? 'live' : 'deploy')}
                    className="w-full flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-xs font-bold text-white whitespace-nowrap"
                  >
                    <Rocket className="w-3.5 h-3.5" />
                    <span>Abrir Console Cloud Deploy</span>
                  </button>
                )}
              </div>
            )}
          </>
        )}

        {/* ================= CONTAINER INSPECTOR ================= */}
        {selectedContainer && (
          <>
            <div>
              <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-slate-950' : 'text-slate-400'}`}>
                Nome da Rede / Container
              </label>
              <input
                type="text"
                value={selectedContainer.name}
                onChange={(e) => updateContainer((c) => ({ ...c, name: e.target.value }))}
                className={`w-full border rounded-md px-3 py-1.5 text-xs font-semibold outline-none ${
                  isLight ? 'bg-slate-100 border-slate-300 text-slate-950 focus:border-blue-600' : 'bg-black/40 border-white/10 text-slate-100 focus:border-blue-500'
                }`}
              />
            </div>

            <div>
              <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-slate-950' : 'text-slate-400'}`}>
                Tipo de Container / Escopo
              </label>
              <select
                value={selectedContainer.type}
                onChange={(e) => updateContainer((c) => ({ ...c, type: e.target.value as any }))}
                className={`w-full border rounded-md px-2.5 py-1.5 text-xs outline-none font-bold ${
                  isLight ? 'bg-slate-100 border-slate-300 text-slate-950 focus:border-blue-600' : 'bg-black/40 border-white/10 text-slate-100 focus:border-blue-500'
                }`}
              >
                <option value="cloud_group">Grupo por Cloud (AWS, Azure, GCP, OCI)</option>
                <option value="region">Região de Nuvem (AWS, Azure, GCP ou OCI Region)</option>
                <option value="ai_stack">Stack de IA (LLMs, Agentes e Bancos Vetoriais)</option>
                <option value="vpc">Rede Principal (VPC / VNet / VCN)</option>
                <option value="subnet">Sub-rede (Subnet)</option>
                <option value="compartment">Compartimento (OCI Compartment)</option>
                <option value="on_premise">On-Premise (Datacenter / Rede Local)</option>
                <option value="cluster">Cluster (K8s / ECS / EKS / AKS / GKE)</option>
                <option value="app">Aplicação (App Boundary)</option>
                <option value="generic">Genérico (Container Genérico)</option>
                <option value="asg">Auto Scaling Group (AWS ASG)</option>
                <option value="aws_account">Conta AWS (AWS Account Boundary)</option>
                <option value="azure_subscription">Assinatura Azure (Azure Subscription)</option>
                <option value="resource_group">Grupo de Recursos (Azure Resource Group)</option>
                <option value="custom">Container Personalizado</option>
              </select>
            </div>

            <div>
              <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-slate-950' : 'text-slate-400'}`}>
                Provedor Cloud da Subnet / Container
              </label>
              <select
                value={selectedContainer.provider}
                onChange={(e) => {
                  const newProvider = e.target.value as CloudProvider;
                  const provColor = newProvider === 'aws' ? '#FF9900' : newProvider === 'azure' ? '#0078D4' : newProvider === 'gcp' ? '#4285F4' : newProvider === 'oci' ? '#F80000' : newProvider === 'magalu' ? '#0086FF' : newProvider === 'huawei' ? '#CF0A2C' : newProvider === 'alibaba' ? '#FF6A00' : '#8B5CF6';
                  updateContainer((c) => ({
                    ...c,
                    provider: newProvider,
                    color: c.color ? provColor : undefined,
                    name: (c.type === 'subnet' && ['AWS Subnet', 'Azure Subnet', 'GCP Subnet', 'OCI Subnet', 'Magalu Subnet', 'MGC Subnet', 'Huawei Subnet', 'Alibaba VSwitch', 'Subnet'].includes(c.name))
                      ? (newProvider === 'aws' ? 'AWS Subnet' : newProvider === 'azure' ? 'Azure Subnet' : newProvider === 'gcp' ? 'GCP Subnet' : newProvider === 'oci' ? 'OCI Subnet' : newProvider === 'magalu' ? 'MGC Subnet' : newProvider === 'huawei' ? 'Huawei Subnet' : newProvider === 'alibaba' ? 'Alibaba VSwitch' : 'Subnet')
                      : (c.type === 'region' && c.name.includes('Region'))
                      ? (newProvider === 'aws' ? 'AWS Region (us-east-1)' : newProvider === 'azure' ? 'Azure Region (East US)' : newProvider === 'gcp' ? 'GCP Region (us-central1)' : newProvider === 'oci' ? 'OCI Region (us-ashburn-1)' : newProvider === 'magalu' ? 'MGC Region (br-se1)' : newProvider === 'huawei' ? 'Huawei Region (sa-brazil-1)' : newProvider === 'alibaba' ? 'Alibaba Region (ap-southeast-1)' : 'Cloud Region')
                      : c.name
                  }));
                }}
                className={`w-full border rounded-md px-2.5 py-1.5 text-xs outline-none font-bold ${
                  isLight ? 'bg-slate-100 border-slate-300 text-slate-950 focus:border-blue-600' : 'bg-black/40 border-white/10 text-slate-100 focus:border-blue-500'
                }`}
              >
                <option value="aws">Amazon Web Services (AWS)</option>
                <option value="azure">Microsoft Azure</option>
                <option value="gcp">Google Cloud Platform (GCP)</option>
                <option value="oci">Oracle Cloud Infrastructure (OCI)</option>
                <option value="magalu">MGC</option>
                <option value="huawei">Huawei Cloud</option>
                <option value="alibaba">Alibaba Cloud</option>
                <option value="generic">Genérico / Multi-Cloud</option>
              </select>
            </div>

            {/* IP Range (Bloco CIDR) field for VPC, Subnet, Compartment, On-Premise, etc. */}
            {(selectedContainer.type === 'vpc' || selectedContainer.type === 'subnet' || selectedContainer.type === 'compartment' || selectedContainer.type === 'on_premise' || selectedContainer.cidrBlock !== undefined) && (
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className={`block text-[10px] font-bold uppercase tracking-wider ${isLight ? 'text-slate-950' : 'text-slate-400'}`}>
                    Range IP (Bloco CIDR)
                  </label>
                  <span className={`text-[10px] font-mono font-semibold ${isLight ? 'text-blue-700' : 'text-sky-400'}`}>
                    {selectedContainer.type === 'vpc' ? 'Ex: 10.0.0.0/16' : 'Ex: 10.0.1.0/24'}
                  </span>
                </div>
                <input
                  id="input-container-cidr"
                  type="text"
                  value={selectedContainer.cidrBlock || ''}
                  onChange={(e) => updateContainer((c) => ({ ...c, cidrBlock: e.target.value }))}
                  placeholder={selectedContainer.type === 'vpc' ? '10.0.0.0/16' : '10.0.1.0/24'}
                  className={`w-full border rounded-md px-3 py-1.5 text-xs font-mono font-bold outline-none transition-colors ${
                    isLight
                      ? 'bg-slate-100 border-slate-300 text-slate-950 focus:border-blue-600 focus:bg-white placeholder:text-slate-400'
                      : 'bg-black/40 border-white/10 text-emerald-400 focus:border-blue-500 placeholder:text-slate-500'
                  }`}
                />

                {/* Quick CIDR suggestions / presets */}
                <div className="flex flex-wrap gap-1 mt-1.5">
                  {(selectedContainer.type === 'vpc'
                    ? ['10.0.0.0/16', '172.16.0.0/16', '192.168.0.0/16', '10.1.0.0/16']
                    : ['10.0.1.0/24', '10.0.2.0/24', '10.0.3.0/24', '10.0.4.0/24', '10.0.5.0/24']
                  ).map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => updateContainer((c) => ({ ...c, cidrBlock: preset }))}
                      className={`text-[10px] font-mono px-2 py-0.5 rounded border transition-colors ${
                        selectedContainer.cidrBlock === preset
                          ? 'bg-blue-600 text-white border-blue-700 font-bold'
                          : isLight
                          ? 'bg-slate-200/70 border-slate-300 text-slate-800 hover:bg-slate-300'
                          : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>

                {/* Subnet Public/Private toggle */}
                {selectedContainer.type === 'subnet' && (
                  <div className={`mt-2 flex items-center justify-between p-2 rounded-lg border ${
                    isLight ? 'bg-blue-50/70 border-blue-200 text-slate-900' : 'bg-blue-950/20 border-blue-500/20 text-slate-200'
                  }`}>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold">Sub-rede Pública</span>
                      <span className="text-[10px] text-slate-500">Mapear IP público no provisionamento</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={!!selectedContainer.isPublicSubnet}
                      onChange={(e) => updateContainer((c) => ({ ...c, isPublicSubnet: e.target.checked }))}
                      className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Container / Subnet Theme Colors */}
            <div>
              <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-slate-950' : 'text-slate-400'}`}>
                Cor da Rede / Sub-rede
              </label>
              <div className="grid grid-cols-4 gap-1.5 mb-2">
                {[
                  { name: 'VPC Azul', hex: '#3B82F6', tag: 'VPC' },
                  { name: 'Pública', hex: '#10B981', tag: 'Pub' },
                  { name: 'Privada', hex: '#F59E0B', tag: 'Priv' },
                  { name: 'Isolada', hex: '#EF4444', tag: 'Iso' },
                  { name: 'Azure', hex: '#0EA5E9', tag: 'Az' },
                  { name: 'Roxo', hex: '#8B5CF6', tag: 'OCI' },
                  { name: 'On-Prem', hex: '#64748B', tag: 'OnP' },
                  { name: 'Pink', hex: '#EC4899', tag: 'App' }
                ].map((preset) => (
                  <button
                    key={preset.hex}
                    type="button"
                    onClick={() => updateContainer((c) => ({ ...c, color: preset.hex }))}
                    className={`flex flex-col items-center justify-center p-1.5 rounded-lg border transition-all ${
                      (selectedContainer.color || '#3B82F6') === preset.hex
                        ? isLight
                          ? 'border-slate-800 bg-slate-200 shadow-md'
                          : 'border-white bg-white/10 shadow-md'
                        : isLight
                        ? 'border-slate-200 bg-slate-100 hover:bg-slate-200/80'
                        : 'border-white/5 bg-black/30 hover:bg-white/5'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-white/30 mb-0.5"
                      style={{ backgroundColor: preset.hex }}
                    />
                    <span className={`text-[9px] font-bold ${isLight ? 'text-slate-900' : 'text-slate-300'}`}>{preset.tag}</span>
                  </button>
                ))}
              </div>

              {/* Color picker custom */}
              <div className={`flex items-center space-x-2 p-1.5 rounded-md border ${
                isLight ? 'bg-slate-100 border-slate-300' : 'bg-black/30 border-white/10'
              }`}>
                <input
                  type="color"
                  value={selectedContainer.color || '#3B82F6'}
                  onChange={(e) => updateContainer((c) => ({ ...c, color: e.target.value }))}
                  className="w-7 h-7 bg-transparent cursor-pointer rounded overflow-hidden"
                />
                <span className={`text-xs font-mono uppercase ${isLight ? 'text-slate-950 font-bold' : 'text-slate-300'}`}>
                  {selectedContainer.color || '#3B82F6'}
                </span>
                <span className={`text-[10px] ml-auto font-medium ${isLight ? 'text-slate-700' : 'text-slate-500'}`}>Cor Personalizada</span>
              </div>
            </div>

            {/* Border Style */}
            <div>
              <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-slate-950' : 'text-slate-400'}`}>
                Estilo do Contorno
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { id: 'dashed', label: 'Tracejada', icon: '╌ ╌ ╌' },
                  { id: 'solid', label: 'Sólida', icon: '──────' },
                  { id: 'dotted', label: 'Pontilhada', icon: '• • • •' }
                ].map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => updateContainer((c) => ({ ...c, borderStyle: st.id as any }))}
                    className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-md border text-xs font-semibold transition-all ${
                      (selectedContainer.borderStyle || 'dashed') === st.id
                        ? isLight
                          ? 'bg-blue-600 border-blue-600 text-white font-bold shadow-sm'
                          : 'bg-blue-600/30 border-blue-500 text-blue-300 shadow-sm'
                        : isLight
                        ? 'bg-slate-100 border-slate-300 text-slate-800 hover:text-slate-950 hover:bg-slate-200'
                        : 'bg-black/30 border-white/10 text-slate-400 hover:text-slate-200 hover:bg-white/5'
                    }`}
                  >
                    <span className="text-[10px] font-mono opacity-80 mb-0.5">{st.icon}</span>
                    <span className="text-[11px]">{st.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-slate-950' : 'text-slate-400'}`}>
                  Largura (px)
                </label>
                <input
                  type="number"
                  step="20"
                  value={selectedContainer.width}
                  onChange={(e) => updateContainer((c) => ({ ...c, width: parseInt(e.target.value) || 200 }))}
                  className={`w-full border rounded-md px-3 py-1.5 text-xs font-semibold outline-none ${
                    isLight ? 'bg-slate-100 border-slate-300 text-slate-950 focus:border-blue-600' : 'bg-black/40 border-white/10 text-slate-100 focus:border-blue-500'
                  }`}
                />
              </div>

              <div>
                <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-slate-950' : 'text-slate-400'}`}>
                  Altura (px)
                </label>
                <input
                  type="number"
                  step="20"
                  value={selectedContainer.height}
                  onChange={(e) => updateContainer((c) => ({ ...c, height: parseInt(e.target.value) || 150 }))}
                  className={`w-full border rounded-md px-3 py-1.5 text-xs font-semibold outline-none ${
                    isLight ? 'bg-slate-100 border-slate-300 text-slate-950 focus:border-blue-600' : 'bg-black/40 border-white/10 text-slate-100 focus:border-blue-500'
                  }`}
                />
              </div>
            </div>

            <div className={`pt-3 border-t ${isLight ? 'border-slate-200' : 'border-white/10'}`}>
              <button
                type="button"
                onClick={() => {
                  onRecordHistory();
                  setDiagram((prev) => ({
                    ...prev,
                    nodes: prev.nodes.map((n) =>
                      n.containerId === selectedContainer.id ? { ...n, containerId: undefined } : n
                    ),
                    containers: prev.containers.filter((c) => c.id !== selectedContainer.id)
                  }));
                  setSelectedContainerId(null);
                }}
                className={`w-full py-2 rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5 transition-all shadow-sm border ${
                  isLight
                    ? 'bg-amber-100 hover:bg-amber-200 text-amber-950 border-amber-400'
                    : 'bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border-amber-500/30'
                }`}
              >
                <FolderMinus className="w-3.5 h-3.5 text-amber-600" />
                <span>Desagrupar Container</span>
              </button>
            </div>
          </>
        )}

        {/* ================= LINK INSPECTOR ================= */}
        {selectedLink && (() => {
          const fromNode = diagram.nodes.find((n) => n.id === selectedLink.from);
          const toNode = diagram.nodes.find((n) => n.id === selectedLink.to);
          const inferred = inferProtocolForLink(fromNode, toNode);

          const applyPreset = (preset: { label: string; protocol: any; style: any; color: string }) => {
            updateLink((l) => ({
              ...l,
              label: preset.label,
              protocol: preset.protocol,
              style: preset.style,
              color: preset.color
            }));
          };

          return (
            <>
              {/* Connection Endpoints Header */}
              <div className={`border rounded-xl p-3 text-xs space-y-2 ${
                isLight ? 'bg-slate-100 border-slate-300' : 'bg-black/40 border-white/10'
              }`}>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
                  <span className={isLight ? 'text-slate-950 font-bold' : 'text-slate-400'}>Conexão Ativa</span>
                  <span className="text-blue-600 font-mono font-bold">{selectedLink.protocol || 'TCP'}</span>
                </div>

                <div className={`flex items-center justify-between space-x-2 ${isLight ? 'text-slate-900' : 'text-slate-200'}`}>
                  <div className={`flex-1 min-w-0 p-1.5 rounded-lg border truncate text-center ${
                    isLight ? 'bg-white border-slate-200' : 'bg-white/5 border-white/5'
                  }`}>
                    <span className="font-bold text-[11px] block truncate">{fromNode?.name || 'Origem'}</span>
                    <span className={`text-[9px] uppercase font-semibold ${isLight ? 'text-slate-700' : 'text-slate-400'}`}>{fromNode?.category || 'componente'}</span>
                  </div>

                  <ArrowRight className="w-4 h-4 text-blue-600 flex-shrink-0" />

                  <div className={`flex-1 min-w-0 p-1.5 rounded-lg border truncate text-center ${
                    isLight ? 'bg-white border-slate-200' : 'bg-white/5 border-white/5'
                  }`}>
                    <span className="font-bold text-[11px] block truncate">{toNode?.name || 'Destino'}</span>
                    <span className={`text-[9px] uppercase font-semibold ${isLight ? 'text-slate-700' : 'text-slate-400'}`}>{toNode?.category || 'componente'}</span>
                  </div>
                </div>

                {/* Auto Re-infer protocol button */}
                <button
                  type="button"
                  onClick={() => applyPreset(inferred)}
                  className={`w-full flex items-center justify-center space-x-1.5 py-1.5 px-2 border rounded-lg text-[11px] font-bold transition-all ${
                    isLight
                      ? 'bg-blue-50 hover:bg-blue-100 border-blue-300 text-blue-900'
                      : 'bg-blue-600/20 hover:bg-blue-600/40 border-blue-500/40 text-blue-300'
                  }`}
                >
                  <RefreshCw className="w-3 h-3 text-blue-600" />
                  <span>Sugerir Protocolo Recomendado</span>
                </button>
              </div>

              <div>
                <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-slate-950' : 'text-slate-400'}`}>
                  Rótulo do Protocolo / Porta
                </label>
                <input
                  type="text"
                  value={selectedLink.label || ''}
                  placeholder="ex: HTTPS / 443, Consulta SQL, gRPC"
                  onChange={(e) => updateLink((l) => ({ ...l, label: e.target.value }))}
                  className={`w-full border rounded-md px-3 py-1.5 text-xs font-semibold outline-none ${
                    isLight ? 'bg-slate-100 border-slate-300 text-slate-950 focus:border-blue-600' : 'bg-black/40 border-white/10 text-slate-100 focus:border-blue-500'
                  }`}
                />

                {/* Protocol Quick Presets Grid */}
                <label className={`block text-[10px] font-bold uppercase tracking-wider mt-3 mb-1 ${isLight ? 'text-slate-950' : 'text-slate-400'}`}>
                  Selecione o Protocolo
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { label: 'HTTPS / 443', protocol: 'HTTPS', style: 'solid', color: '#0EA5E9', desc: 'Web Seguro' },
                    { label: 'HTTP / 8080', protocol: 'HTTP', style: 'solid', color: '#10B981', desc: 'Backend Proxy' },
                    { label: 'gRPC / 50051', protocol: 'gRPC', style: 'solid', color: '#10B981', desc: 'Microserviços' },
                    { label: 'SQL / 5432', protocol: 'SQL', style: 'solid', color: '#2563EB', desc: 'PostgreSQL / SQL' },
                    { label: 'SQL / 3306', protocol: 'SQL', style: 'solid', color: '#2563EB', desc: 'MySQL / Aurora' },
                    { label: 'Redis / 6379', protocol: 'TCP', style: 'solid', color: '#DC2626', desc: 'Cache Memória' },
                    { label: 'Kafka / 9092', protocol: 'TCP', style: 'dashed', color: '#EC4899', desc: 'Event Stream' },
                    { label: 'AMQP / 5672', protocol: 'TCP', style: 'dashed', color: '#EC4899', desc: 'Fila Mensagens' },
                    { label: 'NFS / 2049', protocol: 'TCP', style: 'solid', color: '#0284C7', desc: 'Storage EFS' },
                    { label: 'Peering / IPsec', protocol: 'Peering', style: 'dashed', color: '#8B5CF6', desc: 'Rede / VPN' }
                  ].map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => applyPreset(p as any)}
                      className={`flex flex-col items-start p-2 rounded-lg border transition-all text-left ${
                        selectedLink.label === p.label
                          ? isLight
                            ? 'bg-blue-100 border-blue-500 text-blue-900 shadow-md ring-1 ring-blue-400 font-bold'
                            : 'bg-blue-600/30 border-blue-500 text-blue-200 shadow-md ring-1 ring-blue-500/50'
                          : isLight
                          ? 'bg-slate-100 border-slate-200 hover:border-slate-400 text-slate-800 hover:bg-slate-200/70 font-semibold'
                          : 'bg-black/30 border-white/5 hover:border-white/20 text-slate-300 hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className={`font-mono text-[10px] font-bold ${isLight ? 'text-slate-950' : 'text-white'}`}>{p.label}</span>
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
                      </div>
                      <span className={`text-[9px] mt-0.5 ${isLight ? 'text-slate-700 font-medium' : 'text-slate-400'}`}>{p.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Routing / Line Type (Curved, Orthogonal, Straight, Arc) */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className={`block text-[10px] font-bold uppercase tracking-wider ${isLight ? 'text-slate-950' : 'text-slate-400'}`}>
                    Tipo de Traçado / Roteamento
                  </label>
                  <button
                    type="button"
                    onClick={() => applyLineTypeToAll(selectedLink.lineType || 'curved')}
                    className="text-[10px] font-semibold text-blue-500 hover:text-blue-400 hover:underline"
                    title="Aplicar este tipo de traçado a todas as conexões do diagrama"
                  >
                    Aplicar a todas
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { id: 'curved', label: 'Curva Suave', desc: 'Bézier fluida', icon: Spline },
                    { id: 'orthogonal', label: 'Ortogonal (90°)', desc: 'Ângulos retos', icon: CornerDownRight },
                    { id: 'straight', label: 'Reta Direta', desc: 'Ponto a ponto', icon: Minus },
                    { id: 'arc', label: 'Arco Suave', desc: 'Curvatura arqueada', icon: Waypoints }
                  ].map((rt) => {
                    const Icon = rt.icon;
                    const isSelected = (selectedLink.lineType || 'curved') === rt.id;
                    return (
                      <button
                        key={rt.id}
                        type="button"
                        onClick={() => updateLink((l) => ({ ...l, lineType: rt.id as any }))}
                        className={`flex items-start p-2 rounded-lg border text-left transition-all ${
                          isSelected
                            ? isLight
                              ? 'bg-blue-50 border-blue-600 text-blue-900 shadow-sm ring-1 ring-blue-500 font-bold'
                              : 'bg-blue-600/25 border-blue-500 text-blue-200 shadow-sm ring-1 ring-blue-500/50'
                            : isLight
                            ? 'bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200 hover:text-slate-950'
                            : 'bg-black/30 border-white/10 text-slate-400 hover:text-slate-200 hover:bg-white/5'
                        }`}
                      >
                        <Icon className={`w-4 h-4 mr-2 mt-0.5 flex-shrink-0 ${isSelected ? (isLight ? 'text-blue-600' : 'text-blue-400') : 'text-slate-400'}`} />
                        <div className="min-w-0">
                          <span className="block text-xs font-bold leading-tight">{rt.label}</span>
                          <span className={`block text-[9px] mt-0.5 ${isSelected ? (isLight ? 'text-blue-700' : 'text-blue-300') : 'text-slate-400'}`}>{rt.desc}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Line Style (Solid, Dashed, Dotted) */}
              <div>
                <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-slate-950' : 'text-slate-400'}`}>
                  Estilo da Linha
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { id: 'solid', label: 'Sólida', icon: '──────' },
                    { id: 'dashed', label: 'Tracejada', icon: ' ╌ ╌ ╌ ' },
                    { id: 'dotted', label: 'Pontilhada', icon: ' • • • • ' }
                  ].map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => updateLink((l) => ({ ...l, style: st.id as any }))}
                      className={`flex flex-col items-center justify-center py-2 px-1 rounded-md border text-xs font-semibold transition-all ${
                        (selectedLink.style || 'solid') === st.id
                          ? isLight
                            ? 'bg-blue-600 border-blue-600 text-white font-bold shadow-sm'
                            : 'bg-blue-600/30 border-blue-500 text-blue-300 shadow-sm'
                          : isLight
                          ? 'bg-slate-100 border-slate-300 text-slate-800 hover:text-slate-950 hover:bg-slate-200'
                          : 'bg-black/30 border-white/10 text-slate-400 hover:text-slate-200 hover:bg-white/5'
                      }`}
                    >
                      <span className="text-[10px] font-mono mb-0.5 opacity-80">{st.icon}</span>
                      <span className="text-[11px]">{st.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Arrow Head Direction */}
              <div>
                <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-slate-950' : 'text-slate-400'}`}>
                  Direção das Setas
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { id: 'end', label: 'Seta no Fim ( ──► )' },
                    { id: 'both', label: 'Ambas Pontas ( ◄──► )' },
                    { id: 'start', label: 'Seta no Início ( ◄── )' },
                    { id: 'none', label: 'Sem Setas ( ────── )' }
                  ].map((arrow) => (
                    <button
                      key={arrow.id}
                      type="button"
                      onClick={() => updateLink((l) => ({ ...l, arrowHead: arrow.id as any }))}
                      className={`py-1.5 px-2 rounded-md border text-center text-xs font-bold transition-all ${
                        (selectedLink.arrowHead || 'end') === arrow.id
                          ? isLight
                            ? 'bg-amber-100 border-amber-400 text-amber-950 font-bold'
                            : 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                          : isLight
                          ? 'bg-slate-100 border-slate-300 text-slate-800 hover:text-slate-950 hover:bg-slate-200'
                          : 'bg-black/30 border-white/10 text-slate-400 hover:text-slate-200 hover:bg-white/5'
                      }`}
                    >
                      {arrow.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Stroke Thickness */}
              <div>
                <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-slate-950' : 'text-slate-400'}`}>
                  Espessura da Linha
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { width: 1, label: 'Fina (1px)' },
                    { width: 2, label: 'Normal (2px)' },
                    { width: 4, label: 'Grossa (4px)' }
                  ].map((th) => (
                    <button
                      key={th.width}
                      type="button"
                      onClick={() => updateLink((l) => ({ ...l, strokeWidth: th.width }))}
                      className={`py-1.5 px-2 rounded-md border text-center text-xs font-bold transition-all ${
                        (selectedLink.strokeWidth || 2) === th.width
                          ? isLight
                            ? 'bg-blue-600 border-blue-600 text-white font-bold'
                            : 'bg-blue-600/30 border-blue-500 text-blue-300'
                          : isLight
                          ? 'bg-slate-100 border-slate-300 text-slate-800 hover:text-slate-950 hover:bg-slate-200'
                          : 'bg-black/30 border-white/10 text-slate-400 hover:text-slate-200 hover:bg-white/5'
                      }`}
                    >
                      {th.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Line Color Selector */}
              <div>
                <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1 ${isLight ? 'text-slate-950' : 'text-slate-400'}`}>
                  Cor da Conexão
                </label>
                <div className="flex items-center space-x-1.5">
                  {[
                    { name: 'Sky', hex: '#38BDF8' },
                    { name: 'Emerald', hex: '#34D399' },
                    { name: 'Amber', hex: '#FBBF24' },
                    { name: 'Rose', hex: '#F87171' },
                    { name: 'Purple', hex: '#A78BFA' },
                    { name: 'Gray', hex: '#9CA3AF' }
                  ].map((c) => (
                    <button
                      key={c.hex}
                      type="button"
                      onClick={() => updateLink((l) => ({ ...l, color: c.hex }))}
                      className={`w-6 h-6 rounded-full border-2 transition-transform hover:scale-110 ${
                        (selectedLink.color || '#38BDF8') === c.hex
                          ? isLight ? 'border-slate-800 scale-110 shadow-md' : 'border-white scale-110 shadow-md'
                          : 'border-transparent'
                      }`}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                    />
                  ))}
                  <input
                    type="color"
                    value={selectedLink.color || '#38BDF8'}
                    onChange={(e) => updateLink((l) => ({ ...l, color: e.target.value }))}
                    className="w-7 h-7 bg-transparent cursor-pointer rounded overflow-hidden"
                    title="Cor personalizada"
                  />
                </div>
              </div>

              {/* Draw.io Flow Animation (Dan Rezende style) & Connection Labels */}
              <div className={`p-3 rounded-xl border space-y-2.5 ${
                isLight ? 'bg-emerald-50/70 border-emerald-200' : 'bg-emerald-500/10 border-emerald-500/20'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1.5">
                    <Activity className={`w-3.5 h-3.5 ${selectedLink.animated || diagram.animateConnections ? 'animate-pulse text-emerald-500' : 'text-slate-400'}`} />
                    <span className={`text-[11px] font-bold ${isLight ? 'text-emerald-950' : 'text-emerald-200'}`}>
                      Animação de Fluxo (Estilo Draw.io)
                    </span>
                  </div>
                  {(selectedLink.animated || diagram.animateConnections) && (
                    <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      Ativa
                    </span>
                  )}
                </div>

                <div className="space-y-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      const willAnimate = !selectedLink.animated;
                      onRecordHistory();
                      setDiagram((prev) => ({
                        ...prev,
                        showConnectionLabels: willAnimate ? false : prev.showConnectionLabels,
                        links: prev.links.map((l) =>
                          l.id === selectedLink.id ? { ...l, animated: willAnimate } : l
                        )
                      }));
                    }}
                    className={`w-full flex items-center justify-between p-2 rounded-lg border text-xs font-bold transition-all ${
                      selectedLink.animated
                        ? isLight
                          ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm'
                          : 'bg-emerald-600/30 text-emerald-200 border-emerald-500 shadow-sm'
                        : isLight
                        ? 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
                        : 'bg-black/30 border-white/10 text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    <span>Animar Esta Conexão</span>
                    <span className="text-[10px] font-mono">{selectedLink.animated ? 'ON' : 'OFF'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const willAnimate = !diagram.animateConnections;
                      onRecordHistory();
                      setDiagram((prev) => ({
                        ...prev,
                        animateConnections: willAnimate,
                        showConnectionLabels: willAnimate ? false : prev.showConnectionLabels
                      }));
                    }}
                    className={`w-full flex items-center justify-between p-2 rounded-lg border text-xs font-bold transition-all ${
                      diagram.animateConnections
                        ? isLight
                          ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm'
                          : 'bg-emerald-600/30 text-emerald-200 border-emerald-500 shadow-sm'
                        : isLight
                        ? 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
                        : 'bg-black/30 border-white/10 text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    <span>Animar Todas as Conexões</span>
                    <span className="text-[10px] font-mono">{diagram.animateConnections ? 'ON' : 'OFF'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onRecordHistory();
                      setDiagram((prev) => ({
                        ...prev,
                        showConnectionLabels: prev.showConnectionLabels === false ? true : false
                      }));
                    }}
                    className={`w-full flex items-center justify-between p-1.5 rounded-lg border text-xs font-medium transition-all ${
                      diagram.showConnectionLabels !== false
                        ? isLight
                          ? 'bg-blue-50 border-blue-200 text-blue-900 font-semibold'
                          : 'bg-blue-600/20 border-blue-500/30 text-blue-200 font-semibold'
                        : isLight
                        ? 'bg-slate-100 border-slate-300 text-slate-500 line-through'
                        : 'bg-white/5 border-white/10 text-slate-500 line-through'
                    }`}
                    title="Exibir ou ocultar rótulos das conexões do diagrama"
                  >
                    <div className="flex items-center space-x-1.5">
                      <Tag className="w-3.5 h-3.5" />
                      <span>Exibir Rótulos das Conexões</span>
                    </div>
                    <span className="text-[10px] font-mono">
                      {diagram.showConnectionLabels !== false ? 'Exibindo' : 'Oculto'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Manual Link Repositioning / Waypoint Controls */}
              <div className={`p-3 rounded-lg border space-y-2.5 ${
                isLight ? 'bg-amber-50/70 border-amber-200' : 'bg-amber-500/10 border-amber-500/20'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1.5">
                    <Move className="w-3.5 h-3.5 text-amber-500" />
                    <span className={`text-[11px] font-bold ${isLight ? 'text-amber-950' : 'text-amber-200'}`}>
                      Ajuste Manual do Traçado
                    </span>
                  </div>
                  {selectedLink.controlPoint && (
                    <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded font-bold ${
                      isLight ? 'bg-amber-200/80 text-amber-900' : 'bg-amber-500/30 text-amber-300'
                    }`}>
                      Manual Ativo
                    </span>
                  )}
                </div>

                {selectedLink.controlPoint ? (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className={isLight ? 'text-slate-600' : 'text-slate-400'}>Ponto de Curvatura:</span>
                      <span className={`font-mono font-bold ${isLight ? 'text-slate-800' : 'text-slate-200'}`}>
                        X: {Math.round(selectedLink.controlPoint.x)}, Y: {Math.round(selectedLink.controlPoint.y)}
                      </span>
                    </div>

                    {/* Micro-Adjustment buttons */}
                    <div>
                      <span className={`block text-[10px] font-semibold mb-1 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                        Micro-Ajuste (20px):
                      </span>
                      <div className="grid grid-cols-4 gap-1">
                        <button
                          type="button"
                          onClick={() => updateLink((l) => ({
                            ...l,
                            controlPoint: { x: (l.controlPoint?.x || 0) - 20, y: l.controlPoint?.y || 0 }
                          }))}
                          className={`py-1 rounded border text-center font-bold text-xs transition-all ${
                            isLight ? 'bg-white border-slate-300 hover:bg-slate-100 text-slate-800' : 'bg-black/30 border-white/10 hover:bg-white/10 text-slate-200'
                          }`}
                          title="Mover ponto para a esquerda"
                        >
                          ← Esq
                        </button>
                        <button
                          type="button"
                          onClick={() => updateLink((l) => ({
                            ...l,
                            controlPoint: { x: (l.controlPoint?.x || 0) + 20, y: l.controlPoint?.y || 0 }
                          }))}
                          className={`py-1 rounded border text-center font-bold text-xs transition-all ${
                            isLight ? 'bg-white border-slate-300 hover:bg-slate-100 text-slate-800' : 'bg-black/30 border-white/10 hover:bg-white/10 text-slate-200'
                          }`}
                          title="Mover ponto para a direita"
                        >
                          Dir →
                        </button>
                        <button
                          type="button"
                          onClick={() => updateLink((l) => ({
                            ...l,
                            controlPoint: { x: l.controlPoint?.x || 0, y: (l.controlPoint?.y || 0) - 20 }
                          }))}
                          className={`py-1 rounded border text-center font-bold text-xs transition-all ${
                            isLight ? 'bg-white border-slate-300 hover:bg-slate-100 text-slate-800' : 'bg-black/30 border-white/10 hover:bg-white/10 text-slate-200'
                          }`}
                          title="Mover ponto para cima"
                        >
                          ↑ Cima
                        </button>
                        <button
                          type="button"
                          onClick={() => updateLink((l) => ({
                            ...l,
                            controlPoint: { x: l.controlPoint?.x || 0, y: (l.controlPoint?.y || 0) + 20 }
                          }))}
                          className={`py-1 rounded border text-center font-bold text-xs transition-all ${
                            isLight ? 'bg-white border-slate-300 hover:bg-slate-100 text-slate-800' : 'bg-black/30 border-white/10 hover:bg-white/10 text-slate-200'
                          }`}
                          title="Mover ponto para baixo"
                        >
                          ↓ Baixo
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => updateLink((l) => ({ ...l, controlPoint: undefined }))}
                      className={`w-full py-1.5 px-2 rounded-md border text-center text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${
                        isLight
                          ? 'bg-white border-amber-300 text-amber-900 hover:bg-amber-100'
                          : 'bg-amber-500/20 border-amber-500/40 text-amber-200 hover:bg-amber-500/30'
                      }`}
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-amber-500" />
                      <span>Redefinir para Traçado Automático</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <p className={`text-[10px] leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                      Traçado automático ativo. Para ajustar manualmente, clique e arraste a <strong>alça amarela</strong> no meio da linha diretamente na tela do diagrama.
                    </p>
                  </div>
                )}
              </div>
            </>
          );
        })()}
      </div>
    </aside>
  );
};
