import React, { useState } from 'react';
import {
  X,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  RefreshCw,
  Wand2,
  Plus,
  Pencil,
  Trash2,
  Loader2
} from 'lucide-react';
import { DiagramState, SecurityAuditResult } from '../types';
import { applyAiModifiedDiagram, AiChangeItem } from './AiModifyBar';
import { normalizeTemplateLayout } from '../utils/templateLayout';
import { useLanguage } from '../i18n/LanguageContext';

interface AiPromptModalProps {
  mode: 'generator' | 'modify' | 'audit';
  diagram: DiagramState;
  setDiagram: React.Dispatch<React.SetStateAction<DiagramState>>;
  onClose: () => void;
  onRecordHistory: () => void;
  theme?: 'dark' | 'light';
}

export const AiPromptModal: React.FC<AiPromptModalProps> = ({
  mode: initialMode,
  diagram,
  setDiagram,
  onClose,
  onRecordHistory,
  theme
}) => {
  const isLight = theme === 'light';
  const { tr } = useLanguage();
  const [mode, setMode] = useState<'generator' | 'modify' | 'audit'>(initialMode);
  const [prompt, setPrompt] = useState('');
  const [modifyPrompt, setModifyPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isModifying, setIsModifying] = useState(false);
  const [modifyResult, setModifyResult] = useState<{
    summary: string;
    changes: AiChangeItem[];
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Audit state
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditResult, setAuditResult] = useState<SecurityAuditResult | null>(null);

  const samplePrompts = [
    tr(
      'App Web 3-Camadas na AWS com ALB, EC2 em Auto Scaling Group, RDS PostgreSQL Multi-AZ, Redis e CloudFront',
      'AWS 3-Tier Web App with ALB, EC2 in Auto Scaling Group, RDS PostgreSQL Multi-AZ, Redis, and CloudFront',
      'App Web de 3 Capas en AWS con ALB, EC2 en Auto Scaling Group, RDS PostgreSQL Multi-AZ, Redis y CloudFront'
    ),
    tr(
      'MGC (Magalu Cloud) Microservices na região br-se1 com MKS Kubernetes, DBaaS PostgreSQL, Object Storage e DR em br-ne1',
      'MGC (Magalu Cloud) Microservices in br-se1 with MKS Kubernetes, DBaaS PostgreSQL, Object Storage, and DR in br-ne1',
      'MGC (Magalu Cloud) Microservicios en br-se1 con MKS Kubernetes, DBaaS PostgreSQL, Object Storage y DR en br-ne1'
    ),
    tr(
      'Huawei Cloud Microservices em sa-brazil-1 com WAF, ELB, CCE Kubernetes, GaussDB, DCS Redis, OBS e DR em la-south-2',
      'Huawei Cloud Microservices in sa-brazil-1 with WAF, ELB, CCE Kubernetes, GaussDB, DCS Redis, OBS, and DR in la-south-2',
      'Huawei Cloud Microservicios en sa-brazil-1 con WAF, ELB, CCE Kubernetes, GaussDB, DCS Redis, OBS y DR en la-south-2'
    ),
    tr(
      'Alibaba Cloud AI & E-Commerce em ap-southeast-1 com CDN, WAF, ALB, ACK Kubernetes, PAI Qwen, PolarDB e OSS',
      'Alibaba Cloud AI & E-Commerce in ap-southeast-1 with CDN, WAF, ALB, ACK Kubernetes, PAI Qwen, PolarDB, and OSS',
      'Alibaba Cloud IA y E-Commerce en ap-southeast-1 con CDN, WAF, ALB, ACK Kubernetes, PAI Qwen, PolarDB y OSS'
    ),
    tr(
      'Microsserviços Serverless no GCP com Cloud Run, Cloud SQL, endpoint Vertex AI e BigQuery Data Warehouse',
      'GCP Serverless Microservices with Cloud Run, Cloud SQL, Vertex AI endpoint, and BigQuery Data Warehouse',
      'Microservicios Serverless en GCP con Cloud Run, Cloud SQL, endpoint de Vertex AI y BigQuery Data Warehouse'
    ),
    tr(
      'Cluster Kubernetes Multi-Região no Azure (AKS) com Application Gateway, Cosmos DB e Azure OpenAI',
      'Azure Multi-Region Kubernetes (AKS) cluster with Application Gateway, Cosmos DB, and Azure OpenAI',
      'Clúster Kubernetes Multi-Región en Azure (AKS) con Application Gateway, Cosmos DB y Azure OpenAI'
    )
  ];

  const modifyPresets = [
    tr(
      'Adicione um WAF e CDN na frente do Load Balancer para proteção de borda',
      'Add a WAF and CDN in front of the Load Balancer for edge protection',
      'Agrega un WAF y CDN delante del Load Balancer para protección perimetral'
    ),
    tr(
      'Adicione uma camada de cache Redis entre a aplicação e o banco de dados',
      'Add a Redis cache layer between the application and the database',
      'Agrega una capa de caché Redis entre la aplicación y la base de datos'
    ),
    tr(
      'Adicione uma região secundária de DR Standby com replicação assíncrona do banco e storage',
      'Add a secondary DR Standby region with asynchronous database and storage replication',
      'Agrega una región secundaria de DR Standby con replicación asíncrona de base de datos y almacenamiento'
    ),
    tr(
      'Migre toda esta arquitetura para Huawei Cloud na região sa-brazil-1 mantendo VPC e subnets',
      'Migrate this entire architecture to Huawei Cloud in region sa-brazil-1 keeping VPC and subnets',
      'Migra toda esta arquitectura a Huawei Cloud en la región sa-brazil-1 manteniendo VPC y subredes'
    ),
    tr(
      'Migre toda esta arquitetura para Alibaba Cloud na região ap-southeast-1 com ACK e PolarDB',
      'Migrate this entire architecture to Alibaba Cloud in region ap-southeast-1 with ACK and PolarDB',
      'Migra toda esta arquitectura a Alibaba Cloud en la región ap-southeast-1 con ACK y PolarDB'
    )
  ];

  const handleGenerateArchitecture = async (customPrompt?: string) => {
    const activePrompt = customPrompt || prompt;
    if (!activePrompt.trim()) return;

    setIsGenerating(true);
    setError(null);

    try {
      const response = await fetch('/api/ai/generate-architecture', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: activePrompt })
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(
          data.error ||
            tr('Falha ao gerar arquitetura', 'Failed to generate architecture', 'Error al generar la arquitectura')
        );
      }

      const generated = data.diagram;
      onRecordHistory();

      setDiagram((prev) =>
        normalizeTemplateLayout({
          ...prev,
          title: generated.title || prev.title,
          description: generated.description || prev.description,
          primaryProvider: generated.provider || prev.primaryProvider,
          containers: generated.containers && generated.containers.length > 0 ? generated.containers : prev.containers,
          nodes: generated.nodes || [],
          links: generated.links || [],
          updatedAt: new Date().toISOString()
        })
      );

      onClose();
    } catch (err: any) {
      console.error('AI Generation Error:', err);
      setError(
        err.message ||
          tr(
            'Erro ao gerar o diagrama de arquitetura.',
            'Error generating architecture diagram.',
            'Error al generar el diagrama de arquitectura.'
          )
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleModifyArchitecture = async (customInstruction?: string) => {
    const activeInstruction = (customInstruction || modifyPrompt).trim();
    if (!activeInstruction) return;

    setIsModifying(true);
    setError(null);

    try {
      const response = await fetch('/api/ai/modify-architecture', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          diagram,
          instruction: activeInstruction
        })
      });

      const data = await response.json();
      if (!response.ok || !data.success || !data.diagram) {
        throw new Error(
          data.error ||
            tr(
              'Não foi possível aplicar as mudanças na arquitetura.',
              'Could not apply changes to the architecture.',
              'No se pudieron aplicar los cambios a la arquitectura.'
            )
        );
      }

      onRecordHistory();
      setDiagram((prev) => applyAiModifiedDiagram(prev, data.diagram));
      setModifyResult({
        summary:
          data.summary ||
          tr(
            'Arquitetura alterada com sucesso.',
            'Architecture updated successfully.',
            'Arquitectura actualizada con éxito.'
          ),
        changes: Array.isArray(data.changes) ? data.changes : []
      });
      setModifyPrompt('');
    } catch (err: any) {
      console.error('AI Modify Error:', err);
      setError(
        err.message ||
          tr(
            'Erro ao alterar a arquitetura com IA.',
            'Error modifying architecture with AI.',
            'Error al modificar la arquitectura con IA.'
          )
      );
    } finally {
      setIsModifying(false);
    }
  };

  const handleRunAudit = async () => {
    setIsAuditing(true);
    setError(null);
    try {
      const response = await fetch('/api/ai/review-architecture', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ diagram })
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(
          data.error ||
            tr(
              'Falha ao concluir a auditoria de segurança',
              'Failed to complete security audit',
              'Error al completar la auditoría de seguridad'
            )
        );
      }

      setAuditResult(data.audit);
    } catch (err: any) {
      console.error('Audit error:', err);
      setError(
        err.message ||
          tr(
            'Falha na execução da auditoria.',
            'Audit execution failed.',
            'Error al ejecutar la auditoría.'
          )
      );
    } finally {
      setIsAuditing(false);
    }
  };

  return (
    <div className={`fixed inset-0 backdrop-blur-md z-50 flex items-center justify-center p-4 ${
      isLight ? 'bg-slate-900/60' : 'bg-black/80'
    }`}>
      <div className={`border rounded-2xl w-full max-w-3xl flex flex-col shadow-2xl overflow-hidden max-h-[90vh] transition-colors ${
        isLight ? 'bg-white border-slate-200 text-slate-900' : 'bg-[#12141A] border-white/10 text-slate-200'
      }`}>
        {/* Header with Mode Switcher */}
        <div className={`px-6 py-4 border-b flex items-center justify-between gap-2 ${
          isLight ? 'border-slate-200 bg-slate-50' : 'border-white/10 bg-black/20'
        }`}>
          <div className={`flex items-center space-x-1.5 p-1 rounded-lg border flex-wrap ${
            isLight ? 'bg-slate-200/80 border-slate-300' : 'bg-black/40 border-white/5'
          }`}>
            <button
              onClick={() => {
                setError(null);
                setMode('modify');
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all flex items-center space-x-1.5 ${
                mode === 'modify'
                  ? 'bg-gradient-to-r from-[#023E8A] to-[#0096C7] text-white shadow'
                  : isLight
                  ? 'text-slate-700 hover:text-slate-950 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Wand2 className="w-3.5 h-3.5 text-[#ADE8F4]" />
              <span>{tr('Alterar Arquitetura', 'Modify Architecture', 'Modificar Arquitectura')}</span>
            </button>

            <button
              onClick={() => {
                setError(null);
                setMode('generator');
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all flex items-center space-x-1.5 ${
                mode === 'generator'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow'
                  : isLight
                  ? 'text-slate-700 hover:text-slate-950 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>{tr('Gerar do Zero', 'Generate from Scratch', 'Generar desde Cero')}</span>
            </button>

            <button
              onClick={() => {
                setError(null);
                setMode('audit');
                if (!auditResult) handleRunAudit();
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all flex items-center space-x-1.5 ${
                mode === 'audit'
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow'
                  : isLight
                  ? 'text-slate-700 hover:text-slate-950 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
              <span>{tr('Auditoria & HA', 'Audit & HA', 'Auditoría y HA')}</span>
            </button>
          </div>

          <button
            onClick={onClose}
            className={`p-1.5 rounded-md transition-colors ${
              isLight ? 'hover:bg-slate-200 text-slate-600 hover:text-slate-900' : 'hover:bg-white/10 text-slate-400 hover:text-slate-200'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5 custom-scrollbar">
          {error && (
            <div className={`p-3.5 rounded-xl border text-xs flex items-center space-x-2 ${
              isLight ? 'bg-red-50 border-red-200 text-red-700 font-medium' : 'bg-red-500/10 border-red-500/30 text-red-400'
            }`}>
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* MODE 1: MODIFY EXISTING ARCHITECTURE VIA NATURAL LANGUAGE */}
          {mode === 'modify' && (
            <>
              <div className={`text-xs flex items-center justify-between gap-2 pb-2 border-b ${
                isLight ? 'border-slate-200 text-slate-600' : 'border-white/10 text-slate-400'
              }`}>
                <span>
                  {tr('Editando:', 'Editing:', 'Editando:')}{' '}
                  <strong className={isLight ? 'text-slate-900' : 'text-slate-100'}>{diagram.title}</strong>
                </span>
                <span className="font-mono tabular-nums">
                  {diagram.nodes.length} {tr('recursos', 'resources', 'recursos')} · {diagram.containers.length}{' '}
                  {tr('containers', 'containers', 'contenedores')} · {diagram.links.length}{' '}
                  {tr('conexões', 'links', 'conexiones')}
                </span>
              </div>

              {modifyResult && (
                <div className={`p-4 rounded-xl border space-y-2 ${
                  isLight ? 'bg-emerald-50 border-emerald-200 text-emerald-950' : 'bg-emerald-950/30 border-emerald-500/30 text-emerald-100'
                }`}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <p className="text-xs font-semibold leading-relaxed">{modifyResult.summary}</p>
                    </div>
                    <button
                      type="button"
                      onClick={onClose}
                      className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white shrink-0"
                    >
                      {tr('Ver no Canvas', 'View on Canvas', 'Ver en el Lienzo')}
                    </button>
                  </div>

                  {modifyResult.changes.length > 0 && (
                    <ul className="space-y-1 pl-6 text-xs">
                      {modifyResult.changes.map((ch, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          {ch.action === 'added' ? (
                            <span className="inline-flex items-center gap-0.5 font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                              <Plus className="w-3 h-3" /> ADD
                            </span>
                          ) : ch.action === 'removed' ? (
                            <span className="inline-flex items-center gap-0.5 font-mono text-[10px] font-bold text-rose-600 dark:text-rose-400 mt-0.5">
                              <Trash2 className="w-3 h-3" /> REM
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-0.5 font-mono text-[10px] font-bold text-sky-600 dark:text-sky-400 mt-0.5">
                              <Pencil className="w-3 h-3" /> MOD
                            </span>
                          )}
                          <span>
                            <strong>{ch.target}:</strong> {ch.detail}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              <div>
                <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${
                  isLight ? 'text-slate-900' : 'text-slate-300'
                }`}>
                  {tr(
                    'Descreva em linguagem natural o que deseja alterar na arquitetura atual',
                    'Describe in natural language what you want to change in the current architecture',
                    'Describe en lenguaje natural qué deseas cambiar en la arquitectura actual'
                  )}
                </label>
                <textarea
                  rows={4}
                  value={modifyPrompt}
                  onChange={(e) => setModifyPrompt(e.target.value)}
                  placeholder={tr(
                    'Ex.: Adicione um WAF e CloudFront na frente do ALB, coloque um Redis entre o backend e o RDS, ou crie uma região de DR Standby na MGC Nordeste (br-ne1)...',
                    'E.g.: Add a WAF and CloudFront in front of the ALB, place Redis between the backend and RDS, or create a DR Standby region in MGC Northeast (br-ne1)...',
                    'Ej.: Agrega un WAF y CloudFront delante del ALB, coloca Redis entre el backend y RDS, o crea una región DR Standby en MGC Noreste (br-ne1)...'
                  )}
                  className={`w-full border focus:border-[#0096C7] rounded-xl p-3.5 text-xs outline-none leading-relaxed ${
                    isLight
                      ? 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:bg-white'
                      : 'bg-black/40 border-white/10 text-slate-100 placeholder-slate-500'
                  }`}
                />
              </div>

              <div>
                <span className={`block text-[10px] font-bold uppercase tracking-wider mb-2 ${
                  isLight ? 'text-slate-700' : 'text-slate-400'
                }`}>
                  {tr('Exemplos de mudanças rápidas:', 'Quick change examples:', 'Ejemplos de cambios rápidos:')}
                </span>
                <div className="space-y-2">
                  {modifyPresets.map((preset, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setModifyPrompt(preset)}
                      className={`w-full text-left p-2.5 rounded-xl border text-xs transition-all flex items-center justify-between group ${
                        isLight
                          ? 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
                          : 'bg-black/20 hover:bg-white/5 border-white/10 text-slate-300'
                      }`}
                    >
                      <span className="truncate pr-2 font-medium">{preset}</span>
                      <Wand2 className={`w-3.5 h-3.5 shrink-0 transition-colors ${
                        isLight ? 'text-[#0077B6]' : 'text-[#48CAE4]'
                      }`} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => handleModifyArchitecture()}
                  disabled={isModifying || !modifyPrompt.trim()}
                  className="w-full bg-gradient-to-r from-[#023E8A] via-[#0077B6] to-[#0096C7] hover:from-[#0077B6] hover:to-[#48CAE4] text-white font-bold py-3 rounded-xl text-xs shadow-lg transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  {isModifying ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{tr('Alterando Arquitetura com IA...', 'Modifying Architecture with AI...', 'Modificando Arquitectura con IA...')}</span>
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-4 h-4 text-[#ADE8F4]" />
                      <span>{tr('Aplicar Alterações na Arquitetura', 'Apply Architecture Changes', 'Aplicar Cambios a la Arquitectura')}</span>
                    </>
                  )}
                </button>
              </div>
            </>
          )}

          {/* MODE 2: PROMPT GENERATOR (FROM SCRATCH) */}
          {mode === 'generator' && (
            <>
              <div>
                <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${
                  isLight ? 'text-slate-900' : 'text-slate-300'
                }`}>
                  {tr(
                    'Descreva a nova arquitetura de nuvem que deseja criar do zero',
                    'Describe the new cloud architecture you want to build from scratch',
                    'Describe la nueva arquitectura en la nube que deseas crear desde cero'
                  )}
                </label>
                <textarea
                  rows={4}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder={tr(
                    'Ex.: Crie uma aplicação web tolerante a falhas na AWS com ALB, Auto Scaling EC2, RDS Multi-AZ, S3 e CloudFront...',
                    'E.g.: Create a fault-tolerant web app on AWS with ALB, Auto Scaling EC2, RDS Multi-AZ, S3, and CloudFront...',
                    'Ej.: Crea una aplicación web tolerante a fallos en AWS con ALB, Auto Scaling EC2, RDS Multi-AZ, S3 y CloudFront...'
                  )}
                  className={`w-full border focus:border-blue-500 rounded-xl p-3.5 text-xs outline-none leading-relaxed ${
                    isLight
                      ? 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:bg-white'
                      : 'bg-black/40 border-white/10 text-slate-100 placeholder-slate-500'
                  }`}
                />
              </div>

              {/* Sample Presets */}
              <div>
                <span className={`block text-[10px] font-bold uppercase tracking-wider mb-2 ${
                  isLight ? 'text-slate-700' : 'text-slate-400'
                }`}>
                  {tr('Ou escolha um modelo de prompt:', 'Or choose a sample prompt:', 'O elige una plantilla de prompt:')}
                </span>
                <div className="space-y-2">
                  {samplePrompts.map((sPrompt, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setPrompt(sPrompt)}
                      className={`w-full text-left p-2.5 rounded-xl border text-xs transition-all flex items-center justify-between group ${
                        isLight
                          ? 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
                          : 'bg-black/20 hover:bg-white/5 border-white/10 text-slate-300'
                      }`}
                    >
                      <span className="truncate pr-2 font-medium">{sPrompt}</span>
                      <Lightbulb className={`w-3.5 h-3.5 shrink-0 transition-colors ${
                        isLight ? 'text-amber-600 group-hover:text-amber-700' : 'text-amber-400 group-hover:text-amber-300'
                      }`} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => handleGenerateArchitecture()}
                  disabled={isGenerating || !prompt.trim()}
                  className="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold py-3 rounded-xl text-xs shadow-lg transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  {isGenerating ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Sparkles className="w-4 h-4 text-amber-300" />
                  )}
                  <span>
                    {isGenerating
                      ? tr('Desenhando Arquitetura com IA...', 'Designing Architecture with AI...', 'Diseñando Arquitectura con IA...')
                      : tr('Gerar Novo Diagrama', 'Generate New Diagram', 'Generar Nuevo Diagrama')}
                  </span>
                </button>
              </div>
            </>
          )}

          {/* MODE 3: ARCHITECTURE SECURITY & HA AUDIT */}
          {mode === 'audit' && (
            <>
              {isAuditing ? (
                <div className="py-16 text-center space-y-3">
                  <RefreshCw className="w-8 h-8 text-blue-400 animate-spin mx-auto" />
                  <p className="text-xs font-semibold text-slate-400">
                    {tr(
                      'Executando auditoria de Segurança, Alta Disponibilidade e FinOps...',
                      'Running Security, High Availability, and FinOps audit...',
                      'Ejecutando auditoría de Seguridad, Alta Disponibilidad y FinOps...'
                    )}
                  </p>
                </div>
              ) : auditResult ? (
                <div className="space-y-5">
                  {/* Rating Scores */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className={`p-4 rounded-xl border text-center ${
                      isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/10'
                    }`}>
                      <span className="text-[10px] font-bold uppercase text-slate-400 block">
                        {tr('Nota de HA', 'HA Score', 'Puntaje HA')}
                      </span>
                      <span className="text-2xl font-black text-emerald-500 mt-1 block font-mono tabular-nums">
                        {auditResult.haScore} / 10
                      </span>
                    </div>

                    <div className={`p-4 rounded-xl border text-center ${
                      isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/10'
                    }`}>
                      <span className="text-[10px] font-bold uppercase text-slate-400 block">
                        {tr('Segurança', 'Security Score', 'Seguridad')}
                      </span>
                      <span className="text-2xl font-black text-blue-500 mt-1 block font-mono tabular-nums">
                        {auditResult.securityScore} / 10
                      </span>
                    </div>

                    <div className={`p-4 rounded-xl border text-center ${
                      isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/10'
                    }`}>
                      <span className="text-[10px] font-bold uppercase text-slate-400 block">
                        {tr('Eficiência de Custo', 'Cost Efficiency', 'Eficiencia de Costos')}
                      </span>
                      <span className="text-2xl font-black text-amber-500 mt-1 block font-mono tabular-nums">
                        {auditResult.costScore} / 10
                      </span>
                    </div>
                  </div>

                  {/* Summary */}
                  <div className={`p-4 rounded-xl border ${
                    isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/10'
                  }`}>
                    <h4 className="text-xs font-bold uppercase tracking-wider mb-1">
                      {tr('Resumo Executivo da Auditoria', 'Executive Audit Summary', 'Resumen Ejecutivo de la Auditoría')}
                    </h4>
                    <p className={`text-xs leading-relaxed ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      {auditResult.summary}
                    </p>
                  </div>

                  {/* Security Findings */}
                  <div className={`p-4 rounded-xl border space-y-2 ${
                    isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/10'
                  }`}>
                    <div className="flex items-center space-x-2 text-amber-500 font-bold text-xs">
                      <AlertTriangle className="w-4 h-4" />
                      <span>{tr('Recomendações de Segurança & Compliance', 'Security & Compliance Recommendations', 'Recomendaciones de Seguridad y Cumplimiento')}</span>
                    </div>
                    <ul className={`space-y-1.5 pl-5 list-disc text-xs ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      {auditResult.securityFindings.map((finding, idx) => (
                        <li key={idx}>{finding}</li>
                      ))}
                    </ul>
                  </div>

                  {/* High Availability Recommendations */}
                  <div className={`p-4 rounded-xl border space-y-2 ${
                    isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/10'
                  }`}>
                    <div className="flex items-center space-x-2 text-emerald-500 font-bold text-xs">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{tr('Alta Disponibilidade & Tolerância a Falhas', 'High Availability & Fault Tolerance', 'Alta Disponibilidad y Tolerancia a Fallos')}</span>
                    </div>
                    <ul className={`space-y-1.5 pl-5 list-disc text-xs ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      {auditResult.haRecommendations.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : null}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
