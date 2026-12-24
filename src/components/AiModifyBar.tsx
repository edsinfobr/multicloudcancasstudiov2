import React, { useMemo, useRef, useState } from 'react';
import {
  Wand2,
  Send,
  X,
  Undo2,
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Plus,
  Pencil,
  Trash2,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { DiagramState } from '../types';
import { normalizeTemplateLayout } from '../utils/templateLayout';
import { useLanguage } from '../i18n/LanguageContext';

export interface AiChangeItem {
  action: 'added' | 'modified' | 'removed';
  target: string;
  detail: string;
}

export interface AiEditHistoryEntry {
  id: string;
  instruction: string;
  summary: string;
  changes: AiChangeItem[];
  timestamp: string;
}

interface AiModifyBarProps {
  diagram: DiagramState;
  setDiagram: React.Dispatch<React.SetStateAction<DiagramState>>;
  onRecordHistory: () => void;
  onUndo?: () => void;
  canUndo?: boolean;
  onClose: () => void;
  theme?: 'dark' | 'light';
}

/**
 * Safely merges the AI-modified diagram payload with the existing DiagramState,
 * preserving project metadata/versioning, cleaning dangling links, and running
 * layout normalization so VPC/Subnet headers and nodes never overlap.
 */
export const applyAiModifiedDiagram = (
  prev: DiagramState,
  modified: any
): DiagramState => {
  const nextNodes = Array.isArray(modified.nodes) ? modified.nodes : prev.nodes;
  const nodeIdSet = new Set(nextNodes.map((n: any) => n.id));

  const nextContainers = Array.isArray(modified.containers)
    ? modified.containers
    : prev.containers;

  const nextLinks = (Array.isArray(modified.links) ? modified.links : prev.links).filter(
    (l: any) => l && nodeIdSet.has(l.from) && nodeIdSet.has(l.to) && l.from !== l.to
  );

  const merged: DiagramState = {
    ...prev,
    title: modified.title || prev.title,
    description: modified.description || prev.description,
    primaryProvider: modified.primaryProvider || modified.provider || prev.primaryProvider,
    containers: nextContainers,
    nodes: nextNodes,
    links: nextLinks,
    updatedAt: new Date().toISOString()
  };

  return normalizeTemplateLayout(merged);
};

export const AiModifyBar: React.FC<AiModifyBarProps> = ({
  diagram,
  setDiagram,
  onRecordHistory,
  onUndo,
  canUndo = false,
  onClose,
  theme = 'dark'
}) => {
  const { language, locale, tr } = useLanguage();
  const isLight = theme === 'light';
  const [instruction, setInstruction] = useState('');
  const [isApplying, setIsApplying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<AiEditHistoryEntry[]>([]);
  const [showChangelog, setShowChangelog] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);

  const quickSuggestions = useMemo(() => {
    const hasMgc =
      diagram.primaryProvider === 'magalu' ||
      diagram.nodes.some((n) => n.provider === 'magalu');
    const hasHuawei =
      diagram.primaryProvider === 'huawei' ||
      diagram.nodes.some((n) => n.provider === 'huawei');
    const hasAlibaba =
      diagram.primaryProvider === 'alibaba' ||
      diagram.nodes.some((n) => n.provider === 'alibaba');
    const hasWaf = diagram.nodes.some((n) => /waf|armor|firewall/i.test(n.name + ' ' + n.iconKey));
    const hasCache = diagram.nodes.some((n) => /redis|cache|elasticache|memorystore|dcs/i.test(n.name + ' ' + n.iconKey));

    const suggestions: string[] = [];
    if (!hasWaf) {
      suggestions.push(
        tr(
          'Adicione um WAF e CDN na entrada antes do Load Balancer',
          'Add a WAF and CDN at the edge in front of the Load Balancer',
          'Agrega un WAF y CDN en el borde antes del Load Balancer'
        )
      );
    }
    if (!hasCache) {
      suggestions.push(
        tr(
          'Adicione uma camada de cache Redis entre a aplicação e o banco de dados',
          'Add a Redis cache layer between the application and the database',
          'Agrega una capa de caché Redis entre la aplicación y la base de datos'
        )
      );
    }
    if (hasHuawei) {
      suggestions.push(
        tr(
          'Adicione uma região de DR na Huawei Cloud Santiago (la-south-2) com réplica GaussDB e OBS',
          'Add a DR region in Huawei Cloud Santiago (la-south-2) with GaussDB replica and OBS',
          'Agrega una región de DR en Huawei Cloud Santiago (la-south-2) con réplica GaussDB y OBS'
        )
      );
    } else if (hasAlibaba) {
      suggestions.push(
        tr(
          'Adicione uma região de DR na Alibaba Cloud Frankfurt (eu-central-1) com PolarDB GDN',
          'Add a DR region in Alibaba Cloud Frankfurt (eu-central-1) with PolarDB GDN',
          'Agrega una región de DR en Alibaba Cloud Frankfurt (eu-central-1) con PolarDB GDN'
        )
      );
    } else if (hasMgc) {
      suggestions.push(
        tr(
          'Adicione uma região de DR Standby na MGC Nordeste (br-ne1) com réplica do banco',
          'Add a DR Standby region in MGC Northeast (br-ne1) with database replica',
          'Agrega una región DR Standby en MGC Nordeste (br-ne1) con réplica de base de datos'
        )
      );
    } else {
      suggestions.push(
        tr(
          'Adicione uma região secundária de DR em us-east-1 com replicação assíncrona',
          'Add a secondary DR region in us-east-1 with asynchronous replication',
          'Agrega una región secundaria de DR en us-east-1 con replicación asíncrona'
        )
      );
      suggestions.push(
        tr(
          'Migre toda esta arquitetura para Huawei Cloud na região sa-brazil-1',
          'Migrate this entire architecture to Huawei Cloud in sa-brazil-1',
          'Migra toda esta arquitectura a Huawei Cloud en la región sa-brazil-1'
        )
      );
    }
    suggestions.push(
      tr(
        'Adicione observabilidade/monitoramento e fila de mensageria desacoplada',
        'Add observability/monitoring and a decoupled messaging queue',
        'Agrega observabilidad/monitoreo y una cola de mensajería desacoplada'
      )
    );
    return suggestions.slice(0, 4);
  }, [diagram, language]);

  const handleSubmit = async (customText?: string) => {
    const activeInstruction = (customText ?? instruction).trim();
    if (!activeInstruction || isApplying) return;

    setIsApplying(true);
    setError(null);

    try {
      const response = await fetch('/api/ai/modify-architecture', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          diagram,
          instruction: activeInstruction,
          recentHistory: history.slice(-4).map((h) => ({
            instruction: h.instruction,
            summary: h.summary
          }))
        })
      });

      const data = await response.json();
      if (!response.ok || !data.success || !data.diagram) {
        throw new Error(
          data.error ||
            tr(
              'Não foi possível aplicar a alteração solicitada.',
              'Could not apply the requested change.',
              'No se pudo aplicar el cambio solicitado.'
            )
        );
      }

      onRecordHistory();
      setDiagram((prev) => applyAiModifiedDiagram(prev, data.diagram));

      const entry: AiEditHistoryEntry = {
        id: `ai_edit_${Date.now()}`,
        instruction: activeInstruction,
        summary:
          data.summary ||
          tr(
            'Arquitetura atualizada conforme solicitado.',
            'Architecture updated as requested.',
            'Arquitectura actualizada según lo solicitado.'
          ),
        changes: Array.isArray(data.changes) ? data.changes : [],
        timestamp: new Date().toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' })
      };
      setHistory((prev) => [entry, ...prev].slice(0, 8));
      setShowChangelog(true);
      setInstruction('');
      inputRef.current?.focus();
    } catch (err: any) {
      console.error('AI Modify Error:', err);
      setError(
        err.message ||
          tr(
            'Erro ao comunicar com a IA para modificar a arquitetura.',
            'Error communicating with AI to modify the architecture.',
            'Error al comunicarse con la IA para modificar la arquitectura.'
          )
      );
    } finally {
      setIsApplying(false);
    }
  };

  const latestEdit = history[0] || null;

  return (
    <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-40 w-[min(760px,calc(100vw-2rem))]">
      <div
        className={`rounded-xl border shadow-2xl overflow-hidden backdrop-blur-md transition-colors ${
          isLight
            ? 'bg-white/95 border-slate-300 text-slate-900'
            : 'bg-[#121620]/95 border-white/15 text-slate-100'
        }`}
      >
        {/* Top Bar */}
        <div
          className={`flex items-center justify-between gap-3 px-4 py-2 border-b ${
            isLight ? 'bg-slate-50/90 border-slate-200' : 'bg-[#0D1119]/90 border-white/10'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <Wand2 className={`w-4 h-4 shrink-0 ${isLight ? 'text-[#0077B6]' : 'text-[#48CAE4]'}`} />
            <span className="text-xs font-semibold tracking-tight truncate">
              {tr('Alterar Arquitetura via Prompt (IA)', 'Modify Architecture via Prompt (AI)', 'Modificar Arquitectura vía Prompt (IA)')}
            </span>
            <span
              className={`hidden sm:inline text-[11px] font-mono tabular-nums ${
                isLight ? 'text-slate-500' : 'text-slate-400'
              }`}
            >
              · {diagram.nodes.length} {tr('recursos', 'resources', 'recursos')} · {diagram.containers.length} {tr('grupos', 'groups', 'grupos')}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {latestEdit && (
              <button
                type="button"
                onClick={() => setShowChangelog((v) => !v)}
                className={`flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium transition-colors ${
                  isLight
                    ? 'hover:bg-slate-200 text-slate-600'
                    : 'hover:bg-white/10 text-slate-300'
                }`}
              >
                <span>{tr('Resumo', 'Summary', 'Resumen')}</span>
                {showChangelog ? (
                  <ChevronDown className="w-3.5 h-3.5" />
                ) : (
                  <ChevronUp className="w-3.5 h-3.5" />
                )}
              </button>
            )}

            {canUndo && onUndo && (
              <button
                type="button"
                onClick={onUndo}
                className={`flex items-center gap-1 px-2 py-1 rounded text-[11px] font-semibold border transition-colors ${
                  isLight
                    ? 'bg-white hover:bg-slate-100 border-slate-300 text-slate-700'
                    : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-200'
                }`}
                title={tr('Desfazer última alteração (Ctrl+Z)', 'Undo last change (Ctrl+Z)', 'Deshacer último cambio (Ctrl+Z)')}
              >
                <Undo2 className="w-3 h-3" />
                <span>{tr('Desfazer', 'Undo', 'Deshacer')}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className={`p-1 rounded transition-colors ${
                isLight
                  ? 'hover:bg-slate-200 text-slate-500 hover:text-slate-900'
                  : 'hover:bg-white/10 text-slate-400 hover:text-slate-100'
              }`}
              title={tr('Fechar barra de edição por IA', 'Close AI edit bar', 'Cerrar barra de edición IA')}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Latest Applied Change Summary */}
        {latestEdit && showChangelog && (
          <div
            className={`px-4 py-2.5 border-b max-h-40 overflow-y-auto ${
              isLight
                ? 'bg-emerald-50/50 border-slate-200'
                : 'bg-emerald-950/20 border-white/10'
            }`}
          >
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-medium leading-snug">{latestEdit.summary}</p>
                  <span className="text-[10px] font-mono text-slate-500 shrink-0">
                    {latestEdit.timestamp}
                  </span>
                </div>
                {latestEdit.changes.length > 0 && (
                  <ul className="mt-1.5 space-y-1">
                    {latestEdit.changes.slice(0, 6).map((ch, idx) => (
                      <li key={idx} className="flex items-start gap-1.5 text-[11px]">
                        {ch.action === 'added' ? (
                          <span className="inline-flex items-center gap-0.5 font-mono font-semibold text-emerald-600 dark:text-emerald-400 shrink-0">
                            <Plus className="w-3 h-3" />
                            ADD
                          </span>
                        ) : ch.action === 'removed' ? (
                          <span className="inline-flex items-center gap-0.5 font-mono font-semibold text-rose-600 dark:text-rose-400 shrink-0">
                            <Trash2 className="w-3 h-3" />
                            REM
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-0.5 font-mono font-semibold text-sky-600 dark:text-sky-400 shrink-0">
                            <Pencil className="w-3 h-3" />
                            MOD
                          </span>
                        )}
                        <span className="font-semibold shrink-0">{ch.target}:</span>
                        <span className={isLight ? 'text-slate-600' : 'text-slate-300'}>
                          {ch.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Error Alert */}
        {error && (
          <div
            className={`px-4 py-2 border-b text-xs flex items-center gap-2 ${
              isLight
                ? 'bg-rose-50 border-rose-200 text-rose-800'
                : 'bg-rose-950/40 border-rose-500/30 text-rose-300'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{error}</span>
          </div>
        )}

        {/* Prompt Input Row */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
          className="p-3 space-y-2.5"
        >
          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              value={instruction}
              onChange={(e) => setInstruction(e.target.value)}
              disabled={isApplying}
              autoFocus
              placeholder={tr(
                'Ex.: Adicione um WAF e CDN na frente do Load Balancer, ou crie DR Standby em br-ne1...',
                'e.g. Add a WAF and CDN in front of the Load Balancer, or create Standby DR in br-ne1...',
                'Ej.: Agrega un WAF y CDN delante del Load Balancer, o crea DR Standby en br-ne1...'
              )}
              className={`flex-1 px-3 py-2 rounded-lg text-xs border outline-none transition-colors ${
                isLight
                  ? 'bg-slate-50 border-slate-300 focus:border-[#0077B6] focus:bg-white text-slate-900 placeholder-slate-400'
                  : 'bg-[#0B0E14] border-white/15 focus:border-[#48CAE4] text-slate-100 placeholder-slate-500'
              }`}
            />
            <button
              type="submit"
              disabled={isApplying || !instruction.trim()}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold shrink-0 transition-colors disabled:opacity-50 ${
                isLight
                  ? 'bg-[#0077B6] hover:bg-[#023E8A] text-white'
                  : 'bg-[#0096C7] hover:bg-[#48CAE4] text-slate-950'
              }`}
            >
              {isApplying ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>{tr('Aplicando...', 'Applying...', 'Aplicando...')}</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>{tr('Aplicar', 'Apply', 'Aplicar')}</span>
                </>
              )}
            </button>
          </div>

          {/* Quick Contextual Suggestions */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            <span
              className={`text-[10px] font-semibold uppercase tracking-wider shrink-0 mr-1 ${
                isLight ? 'text-slate-500' : 'text-slate-400'
              }`}
            >
              {tr('Sugestões:', 'Suggestions:', 'Sugerencias:')}
            </span>
            {quickSuggestions.map((sug, idx) => (
              <button
                key={idx}
                type="button"
                disabled={isApplying}
                onClick={() => handleSubmit(sug)}
                className={`text-[11px] px-2.5 py-1 rounded-md border shrink-0 transition-colors disabled:opacity-50 ${
                  isLight
                    ? 'bg-slate-50 hover:bg-sky-50 border-slate-200 hover:border-sky-300 text-slate-700'
                    : 'bg-white/[0.03] hover:bg-white/[0.08] border-white/10 hover:border-sky-400/40 text-slate-300'
                }`}
              >
                {sug}
              </button>
            ))}
          </div>
        </form>
      </div>
    </div>
  );
};
