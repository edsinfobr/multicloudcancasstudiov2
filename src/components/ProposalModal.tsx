import React, { useState, useEffect } from 'react';
import {
  FileText,
  Download,
  X,
  Check,
  Building2,
  DollarSign,
  Layers,
  Rocket,
  Sparkles,
  CheckCircle2,
  Image as ImageIcon,
  RefreshCw,
  Palette
} from 'lucide-react';
import { DiagramState, ProposalType, ProposalConfig } from '../types';
import { generateProposalDocx, downloadBlob } from '../utils/proposalDocxGenerator';
import { calculateTotalCost } from '../utils/costCalculator';
import { getCleanArchitectureImage } from '../utils/exportUtils';
import { useLanguage } from '../i18n/LanguageContext';

interface ProposalModalProps {
  isOpen: boolean;
  onClose: () => void;
  diagram: DiagramState;
  canvasRef?: React.RefObject<HTMLDivElement | null>;
  initialType?: ProposalType;
  theme?: 'dark' | 'light';
  showToast?: (msg: string) => void;
}

export const ProposalModal: React.FC<ProposalModalProps> = ({
  isOpen,
  onClose,
  diagram,
  canvasRef,
  initialType = 'implementation',
  theme = 'dark',
  showToast
}) => {
  const { tr } = useLanguage();
  const isLight = theme === 'light';

  // Proposal State
  const [proposalType, setProposalType] = useState<ProposalType>(initialType);
  const [clientCompany, setClientCompany] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientRole, setClientRole] = useState(
    tr('Diretor de Tecnologia / CTO', 'Chief Technology Officer / CTO', 'Director de Tecnología / CTO')
  );
  const [consultantName, setConsultantName] = useState(
    diagram.metadata?.author || tr('Especialista em Cloud Architecture', 'Cloud Architecture Specialist', 'Especialista en Arquitectura Cloud')
  );
  const [consultantCompany, setConsultantCompany] = useState(
    tr('EdsInfoBR Consultoria em Nuvem & IA', 'EdsInfoBR Cloud & AI Consulting', 'EdsInfoBR Consultoría en Nube e IA')
  );
  const [consultantRole, setConsultantRole] = useState(
    diagram.metadata?.role || tr('Arquiteto de Soluções MultiCloud', 'MultiCloud Solutions Architect', 'Arquitecto de Soluciones MultiCloud')
  );
  const [projectTitle, setProjectTitle] = useState(
    diagram.metadata?.project || diagram.title || tr('Arquitetura MultiCloud', 'MultiCloud Architecture', 'Arquitectura MultiCloud')
  );
  const [estimatedWeeks, setEstimatedWeeks] = useState<number>(initialType === 'migration' ? 8 : 6);
  const [projectBudgetBrl, setProjectBudgetBrl] = useState<number>(initialType === 'migration' ? 48500 : 38000);
  const [monthlySupportBudgetBrl, setMonthlySupportBudgetBrl] = useState<number>(initialType === 'migration' ? 6500 : 4900);
  const [slaTarget, setSlaTarget] = useState(
    tr('99.95% de Alta Disponibilidade', '99.95% High Availability', '99.95% de Alta Disponibilidad')
  );
  const [migrationStrategy, setMigrationStrategy] = useState<'rehost' | 'replatform' | 'refactor' | 'hybrid'>('replatform');
  const [isGenerating, setIsGenerating] = useState(false);

  // Architecture Image (clean, transparent background, components only)
  const [architectureImage, setArchitectureImage] = useState<{
    dataUrl: string;
    width: number;
    height: number;
    cropWidth: number;
    cropHeight: number;
  } | null>(null);
  const [isCapturingImage, setIsCapturingImage] = useState<boolean>(false);
  const [diagramImageTheme, setDiagramImageTheme] = useState<'light' | 'dark'>('light');

  // Capture clean architecture image with transparent background (components only)
  const captureArchitectureDiagram = async (lightTheme: boolean = diagramImageTheme === 'light') => {
    try {
      setIsCapturingImage(true);
      const canvasEl =
        canvasRef?.current ||
        (document.getElementById('architecture-canvas-stage') as HTMLElement) ||
        (document.getElementById('architecture-canvas-container') as HTMLElement);

      if (!canvasEl) {
        console.warn('Canvas element not found for proposal image capture');
        return null;
      }

      const result = await getCleanArchitectureImage(canvasEl, diagram, {
        format: 'png',
        pixelRatio: 2,
        padding: 30,
        lightTheme
      });

      if (result) {
        setArchitectureImage(result);
        return result;
      }
      return null;
    } catch (err) {
      console.warn('Failed to capture architecture drawing for proposal:', err);
      return null;
    } finally {
      setIsCapturingImage(false);
    }
  };

  // Auto capture on mount or theme change
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        captureArchitectureDiagram(diagramImageTheme === 'light');
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [isOpen, diagramImageTheme]);

  if (!isOpen) return null;

  // Sync defaults when switching proposal type
  const handleTypeChange = (newType: ProposalType) => {
    setProposalType(newType);
    if (newType === 'migration') {
      if (estimatedWeeks === 6) setEstimatedWeeks(8);
      if (projectBudgetBrl === 38000) setProjectBudgetBrl(48500);
      if (monthlySupportBudgetBrl === 4900) setMonthlySupportBudgetBrl(6500);
    } else {
      if (estimatedWeeks === 8) setEstimatedWeeks(6);
      if (projectBudgetBrl === 48500) setProjectBudgetBrl(38000);
      if (monthlySupportBudgetBrl === 6500) setMonthlySupportBudgetBrl(4900);
    }
  };

  // Cloud cost calculation from current diagram
  const costReport = calculateTotalCost(diagram.nodes);
  const totalMonthlyUSD = costReport.totalMonthly;
  const totalMonthlyBRL = totalMonthlyUSD * 5.65;

  const activeProviders = Array.from(new Set(diagram.nodes.map((n) => n.provider.toUpperCase())));
  const providerDisplay = activeProviders.length > 0 ? activeProviders.join(', ') : 'Multi-Cloud';

  const handleDownloadDocx = async () => {
    try {
      setIsGenerating(true);

      // Ensure clean architecture drawing (without background) is ready
      let imgToUse = architectureImage;
      if (!imgToUse) {
        imgToUse = await captureArchitectureDiagram(diagramImageTheme === 'light');
      }

      const config: ProposalConfig = {
        type: proposalType,
        clientCompany: clientCompany.trim() || tr('Empresa Contratante', 'Client Company', 'Empresa Cliente'),
        clientName: clientName.trim() || tr('Gestor Responsável', 'Responsible Manager', 'Responsable del Proyecto'),
        clientRole: clientRole.trim() || tr('Liderança Técnica', 'Technical Leadership', 'Liderazgo Técnico'),
        consultantCompany: consultantCompany.trim() || tr('EdsInfoBR Consultoria', 'EdsInfoBR Consulting', 'EdsInfoBR Consultoría'),
        consultantName: consultantName.trim() || tr('Consultor Especialista', 'Specialist Consultant', 'Consultor Especialista'),
        consultantRole: consultantRole.trim() || tr('Arquiteto Cloud', 'Cloud Architect', 'Arquitecto Cloud'),
        projectTitle: projectTitle.trim() || diagram.title || tr('Arquitetura Cloud', 'Cloud Architecture', 'Arquitectura Cloud'),
        estimatedWeeks,
        projectBudgetBrl,
        monthlySupportBudgetBrl,
        slaTarget,
        migrationStrategy,
        architectureImage: imgToUse ? { dataUrl: imgToUse.dataUrl, width: imgToUse.width, height: imgToUse.height } : undefined
      };

      const blob = await generateProposalDocx(
        diagram,
        config,
        imgToUse ? { dataUrl: imgToUse.dataUrl, width: imgToUse.width, height: imgToUse.height } : null
      );
      const sanitizedTitle = (diagram.title || 'architecture')
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '-')
        .replace(/-+/g, '-');
      const prefix = tr('Proposta', 'Proposal', 'Propuesta');
      const typeLabel = proposalType === 'migration'
        ? tr('Migracao', 'Migration', 'Migracion')
        : tr('Implementacao', 'Implementation', 'Implementacion');
      const filename = `${prefix}-${typeLabel}-${sanitizedTitle}.docx`;

      downloadBlob(blob, filename);

      if (showToast) {
        showToast(tr(
          `Proposta gerada com sucesso: ${filename}`,
          `Proposal generated successfully: ${filename}`,
          `Propuesta generada con éxito: ${filename}`
        ));
      }
      onClose();
    } catch (err) {
      console.error('Erro ao gerar arquivo docx da proposta:', err);
      if (showToast) {
        showToast(tr(
          'Falha ao gerar proposta docx. Verifique os dados e tente novamente.',
          'Failed to generate .docx proposal. Check your data and try again.',
          'Error al generar la propuesta .docx. Verifica los datos e inténtalo de nuevo.'
        ));
      }
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <div
        className={`w-full max-w-4xl rounded-2xl border shadow-2xl overflow-hidden flex flex-col my-6 transition-all ${
          isLight ? 'bg-white border-slate-300 text-slate-900' : 'bg-[#12141A] border-white/10 text-slate-100'
        }`}
      >
        {/* Modal Header */}
        <div
          className={`px-6 py-4 border-b flex items-center justify-between ${
            isLight ? 'bg-slate-50 border-slate-200' : 'bg-[#181B24] border-white/10'
          }`}
        >
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-blue-600 text-white shadow-md shadow-blue-500/20">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold flex items-center space-x-2">
                <span>{tr('Gerar Proposta Comercial & Técnica', 'Generate Commercial & Technical Proposal', 'Generar Propuesta Comercial y Técnica')}</span>
                <span className="text-xs px-2 py-0.5 rounded-full font-extrabold bg-blue-500/20 text-blue-400 border border-blue-500/30">
                  .DOCX Word
                </span>
              </h2>
              <p className={`text-xs ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                {tr('Gere um documento Word formal, 100% editável, com escopo técnico e financeiro completo.', 'Generate a formal, 100% editable Word document with complete technical and financial scope.', 'Genera un documento Word formal, 100% editable, con alcance técnico y financiero completo.')}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className={`p-1.5 rounded-lg transition-colors ${
              isLight ? 'hover:bg-slate-200 text-slate-600' : 'hover:bg-white/10 text-slate-400'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-x-0 space-y-6 max-h-[78vh] overflow-y-auto">
          {/* Step 1: Scenario Selector */}
          <div>
            <label className={`block text-xs font-bold uppercase tracking-wider mb-2.5 ${
              isLight ? 'text-slate-700' : 'text-slate-300'
            }`}>
              {tr('1. Selecione o Tipo de Proposta', '1. Select Proposal Type', '1. Selecciona el Tipo de Propuesta')}
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Option A: Implementação */}
              <button
                type="button"
                onClick={() => handleTypeChange('implementation')}
                className={`p-4 rounded-xl border text-left transition-all relative cursor-pointer ${
                  proposalType === 'implementation'
                    ? isLight
                      ? 'border-blue-600 bg-blue-50/80 ring-2 ring-blue-500 shadow-md'
                      : 'border-blue-500 bg-blue-600/15 ring-2 ring-blue-500/80 shadow-md shadow-blue-500/10'
                    : isLight
                    ? 'border-slate-200 bg-slate-50 hover:border-slate-300'
                    : 'border-white/10 bg-white/5 hover:border-white/20'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2.5 mb-1.5">
                    <div className={`p-2 rounded-lg ${
                      proposalType === 'implementation'
                        ? 'bg-blue-600 text-white'
                        : isLight ? 'bg-slate-200 text-slate-700' : 'bg-white/10 text-slate-300'
                    }`}>
                      <Layers className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold">{tr('Proposta de Implementação', 'Implementation Proposal', 'Propuesta de Implementación')}</h3>
                      <span className={`text-[11px] font-semibold ${
                        proposalType === 'implementation' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500'
                      }`}>
                        {tr('Greenfield / Nova Infraestrutura Cloud', 'Greenfield / New Cloud Infrastructure', 'Greenfield / Nueva Infraestructura Cloud')}
                      </span>
                    </div>
                  </div>
                  {proposalType === 'implementation' && (
                    <div className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  )}
                </div>
                <p className={`text-xs mt-2 leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                  {tr(
                    'Foco na criação do zero: Landing Zone segura, provisionamento 100% via Terraform, pipelines CI/CD, banco de dados gerenciado e observabilidade desde o Dia 1.',
                    'Focused on building from scratch: secure Landing Zone, 100% Terraform provisioning, CI/CD pipelines, managed databases, and Day-1 observability.',
                    'Enfoque de creación desde cero: Landing Zone segura, aprovisionamiento 100% vía Terraform, pipelines CI/CD, bases de datos gestionadas y observabilidad desde el Día 1.'
                  )}
                </p>
              </button>

              {/* Option B: Migração */}
              <button
                type="button"
                onClick={() => handleTypeChange('migration')}
                className={`p-4 rounded-xl border text-left transition-all relative cursor-pointer ${
                  proposalType === 'migration'
                    ? isLight
                      ? 'border-indigo-600 bg-indigo-50/80 ring-2 ring-indigo-500 shadow-md'
                      : 'border-indigo-500 bg-indigo-600/15 ring-2 ring-indigo-500/80 shadow-md shadow-indigo-500/10'
                    : isLight
                    ? 'border-slate-200 bg-slate-50 hover:border-slate-300'
                    : 'border-white/10 bg-white/5 hover:border-white/20'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2.5 mb-1.5">
                    <div className={`p-2 rounded-lg ${
                      proposalType === 'migration'
                        ? 'bg-indigo-600 text-white'
                        : isLight ? 'bg-slate-200 text-slate-700' : 'bg-white/10 text-slate-300'
                    }`}>
                      <Rocket className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold">{tr('Proposta de Migração', 'Migration Proposal', 'Propuesta de Migración')}</h3>
                      <span className={`text-[11px] font-semibold ${
                        proposalType === 'migration' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-500'
                      }`}>
                        {tr('Migração On-Premise ou Multi-Cloud', 'On-Premise or Multi-Cloud Migration', 'Migración On-Premise o Multi-Cloud')}
                      </span>
                    </div>
                  </div>
                  {proposalType === 'migration' && (
                    <div className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  )}
                </div>
                <p className={`text-xs mt-2 leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                  {tr(
                    'Foco na transição com segurança: Discovery detalhado com framework 7 Rs, migração em ondas (wave-based), replicação de banco de dados e cutover com near-zero downtime.',
                    'Focused on safe transition: detailed discovery with the 7 Rs framework, wave-based migration, database replication, and near-zero downtime cutover.',
                    'Enfoque en una transición segura: discovery detallado con marco 7 Rs, migración por oleadas (wave-based), replicación de bases de datos y cutover con tiempo de inactividad casi nulo.'
                  )}
                </p>
              </button>
            </div>
          </div>

          {/* Step 2: Form Configuration (Client & Proposal Parameters) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column: Client & Project Info */}
            <div className={`p-4 rounded-xl border ${
              isLight ? 'bg-slate-50/70 border-slate-200' : 'bg-white/[0.02] border-white/10'
            }`}>
              <h3 className="text-xs font-bold uppercase tracking-wider mb-3 flex items-center space-x-1.5 text-blue-500">
                <Building2 className="w-3.5 h-3.5" />
                <span>{tr('Dados do Cliente & Escopo', 'Client Data & Scope', 'Datos del Cliente y Alcance')}</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div>
                  <label className={`block font-semibold mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                    {tr('Empresa do Cliente', 'Client Company', 'Empresa del Cliente')}
                  </label>
                  <input
                    type="text"
                    value={clientCompany}
                    onChange={(e) => setClientCompany(e.target.value)}
                    placeholder={tr('Ex: Empresa Exemplo S.A.', 'e.g., Acme Corp.', 'Ej: Empresa Ejemplo S.A.')}
                    className={`w-full px-3 py-1.5 rounded-lg border outline-none text-xs ${
                      isLight ? 'bg-white border-slate-300 focus:border-blue-500' : 'bg-[#181B24] border-white/10 focus:border-blue-400'
                    }`}
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className={`block font-semibold mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      {tr('Nome do Contato', 'Contact Name', 'Nombre del Contacto')}
                    </label>
                    <input
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder={tr('Ex: Carlos Mendes', 'e.g., Jane Smith', 'Ej: Carlos Mendoza')}
                      className={`w-full px-3 py-1.5 rounded-lg border outline-none text-xs ${
                        isLight ? 'bg-white border-slate-300 focus:border-blue-500' : 'bg-[#181B24] border-white/10 focus:border-blue-400'
                      }`}
                    />
                  </div>
                  <div>
                    <label className={`block font-semibold mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      {tr('Cargo do Contato', 'Contact Role', 'Cargo del Contacto')}
                    </label>
                    <input
                      type="text"
                      value={clientRole}
                      onChange={(e) => setClientRole(e.target.value)}
                      placeholder={tr('Ex: CTO / Tech Lead', 'e.g., CTO / Tech Lead', 'Ej: CTO / Líder Técnico')}
                      className={`w-full px-3 py-1.5 rounded-lg border outline-none text-xs ${
                        isLight ? 'bg-white border-slate-300 focus:border-blue-500' : 'bg-[#181B24] border-white/10 focus:border-blue-400'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className={`block font-semibold mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                    {tr('Título do Projeto', 'Project Title', 'Título del Proyecto')}
                  </label>
                  <input
                    type="text"
                    value={projectTitle}
                    onChange={(e) => setProjectTitle(e.target.value)}
                    placeholder={tr('Ex: Arquitetura Core E-commerce', 'e.g., Core E-commerce Architecture', 'Ej: Arquitectura Core E-commerce')}
                    className={`w-full px-3 py-1.5 rounded-lg border outline-none text-xs ${
                      isLight ? 'bg-white border-slate-300 focus:border-blue-500' : 'bg-[#181B24] border-white/10 focus:border-blue-400'
                    }`}
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className={`block font-semibold mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      {tr('Prazo em Semanas', 'Timeline (Weeks)', 'Plazo en Semanas')}
                    </label>
                    <input
                      type="number"
                      min={2}
                      max={52}
                      value={estimatedWeeks}
                      onChange={(e) => setEstimatedWeeks(Number(e.target.value))}
                      className={`w-full px-3 py-1.5 rounded-lg border outline-none text-xs ${
                        isLight ? 'bg-white border-slate-300 focus:border-blue-500' : 'bg-[#181B24] border-white/10 focus:border-blue-400'
                      }`}
                    />
                  </div>
                  <div>
                    <label className={`block font-semibold mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      {tr('Meta de SLA', 'SLA Target', 'Meta de SLA')}
                    </label>
                    <input
                      type="text"
                      value={slaTarget}
                      onChange={(e) => setSlaTarget(e.target.value)}
                      placeholder={tr('Ex: 99.95%', 'e.g., 99.95%', 'Ej: 99.95%')}
                      className={`w-full px-3 py-1.5 rounded-lg border outline-none text-xs ${
                        isLight ? 'bg-white border-slate-300 focus:border-blue-500' : 'bg-[#181B24] border-white/10 focus:border-blue-400'
                      }`}
                    />
                  </div>
                </div>

                {proposalType === 'migration' && (
                  <div>
                    <label className={`block font-semibold mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      {tr('Estratégia Predominante (7 Rs)', 'Primary Strategy (7 Rs)', 'Estrategia Predominante (7 Rs)')}
                    </label>
                    <select
                      value={migrationStrategy}
                      onChange={(e) => setMigrationStrategy(e.target.value as any)}
                      className={`w-full px-3 py-1.5 rounded-lg border outline-none text-xs ${
                        isLight ? 'bg-white border-slate-300 focus:border-blue-500' : 'bg-[#181B24] border-white/10 focus:border-blue-400'
                      }`}
                    >
                      <option value="replatform">{tr('Replatform (Lift, Tinker & Shift - Otimizações Gerenciadas)', 'Replatform (Lift, Tinker & Shift - Managed Optimizations)', 'Replatform (Lift, Tinker & Shift - Optimizaciones Gestionadas)')}</option>
                      <option value="rehost">{tr('Rehost (Lift & Shift Puro - Transição Direta de VMs)', 'Rehost (Pure Lift & Shift - Direct VM Transition)', 'Rehost (Lift & Shift Puro - Transición Directa de VMs)')}</option>
                      <option value="refactor">{tr('Refactor / Re-architect (Modernização Serverless/Containers)', 'Refactor / Re-architect (Serverless/Container Modernization)', 'Refactor / Re-architect (Modernización Serverless/Contenedores)')}</option>
                      <option value="hybrid">{tr('Híbrido (Coexistência On-Premise + Cloud)', 'Hybrid (On-Premise + Cloud Coexistence)', 'Híbrido (Coexistencia On-Premise + Cloud)')}</option>
                    </select>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Commercial & Cloud Financials */}
            <div className={`p-4 rounded-xl border ${
              isLight ? 'bg-slate-50/70 border-slate-200' : 'bg-white/[0.02] border-white/10'
            }`}>
              <h3 className="text-xs font-bold uppercase tracking-wider mb-3 flex items-center space-x-1.5 text-emerald-500">
                <DollarSign className="w-3.5 h-3.5" />
                <span>{tr('Condições Comerciais & Investimento', 'Commercial Terms & Investment', 'Condiciones Comerciales e Inversión')}</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div>
                  <label className={`block font-semibold mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                    {tr('Investimento em Serviços de Consultoria (R$)', 'Consulting Services Investment (BRL)', 'Inversión en Servicios de Consultoría (R$)')}
                  </label>
                  <input
                    type="number"
                    step="500"
                    value={projectBudgetBrl}
                    onChange={(e) => setProjectBudgetBrl(Number(e.target.value))}
                    className={`w-full px-3 py-1.5 rounded-lg border outline-none text-xs font-bold ${
                      isLight ? 'bg-white border-slate-300 text-blue-700' : 'bg-[#181B24] border-white/10 text-blue-400'
                    }`}
                  />
                  <span className="text-[10px] text-slate-500 block mt-0.5">
                    {tr(
                      'Valor total de consultoria (Landing Zone, Terraform, Testes e Operação Assistida).',
                      'Total consulting fee (Landing Zone, Terraform, Testing, and Assisted Operations).',
                      'Monto total de consultoría (Landing Zone, Terraform, Pruebas y Operación Asistida).'
                    )}
                  </span>
                </div>

                <div>
                  <label className={`block font-semibold mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                    {tr('Sustentação Mensal / FinOps Opcional (R$/mês)', 'Optional Monthly Support / FinOps (BRL/mo)', 'Soporte Mensual / FinOps Opcional (R$/mes)')}
                  </label>
                  <input
                    type="number"
                    step="100"
                    value={monthlySupportBudgetBrl}
                    onChange={(e) => setMonthlySupportBudgetBrl(Number(e.target.value))}
                    className={`w-full px-3 py-1.5 rounded-lg border outline-none text-xs ${
                      isLight ? 'bg-white border-slate-300 text-emerald-700' : 'bg-[#181B24] border-white/10 text-emerald-400'
                    }`}
                  />
                </div>

                <div className={`p-3 rounded-lg border mt-3 ${
                  isLight ? 'bg-white border-slate-200' : 'bg-black/30 border-white/5'
                }`}>
                  <span className="font-bold text-[11px] block text-slate-400 uppercase tracking-wider mb-1.5">
                    {tr('Estimativa de Consumo de Nuvem (OPEX)', 'Cloud Consumption Estimate (OPEX)', 'Estimación de Consumo en la Nube (OPEX)')}
                  </span>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs text-slate-500 block">{tr('Mensal Estimado', 'Estimated Monthly', 'Mensual Estimado')}</span>
                      <span className="text-sm font-extrabold text-emerald-500">
                        ~ US$ {totalMonthlyUSD.toFixed(2)}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-slate-500 block">{tr('Equivalente em Reais', 'BRL Equivalent', 'Equivalente en Reales')}</span>
                      <span className="text-xs font-bold text-slate-400">
                        R$ {totalMonthlyBRL.toFixed(2)}{tr('/mês', '/mo', '/mes')}
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-500 block mt-1">
                    {tr(
                      `Calculado com base nos ${diagram.nodes.length} nós e serviços em ${providerDisplay}.`,
                      `Calculated based on ${diagram.nodes.length} nodes and services in ${providerDisplay}.`,
                      `Calculado con base en los ${diagram.nodes.length} nodos y servicios en ${providerDisplay}.`
                    )}
                  </span>
                </div>

                <div>
                  <label className={`block font-semibold mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                    {tr('Consultor Responsável (EdsInfoBR)', 'Lead Consultant (EdsInfoBR)', 'Consultor Responsable (EdsInfoBR)')}
                  </label>
                  <input
                    type="text"
                    value={consultantName}
                    onChange={(e) => setConsultantName(e.target.value)}
                    className={`w-full px-3 py-1.5 rounded-lg border outline-none text-xs ${
                      isLight ? 'bg-white border-slate-300 focus:border-blue-500' : 'bg-[#181B24] border-white/10 focus:border-blue-400'
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Architecture Reference Diagram Section (Clean, Transparent Background) */}
          <div className={`p-4 rounded-xl border ${
            isLight ? 'bg-slate-50 border-slate-200' : 'bg-[#181B24] border-white/10'
          }`}>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
              <div>
                <h4 className="text-xs font-bold flex items-center space-x-1.5 text-blue-500">
                  <ImageIcon className="w-4 h-4" />
                  <span>{tr('Desenho de Arquitetura de Referência (Incluso sem fundo)', 'Reference Architecture Drawing (Included, Transparent)', 'Diagrama de Arquitectura de Referencia (Incluido sin fondo)')}</span>
                </h4>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {tr(
                    'Somente os componentes do desenho, camadas e conexões com fundo transparente para integração no Word.',
                    'Only diagram components, layers, and connections with a transparent background for seamless Word integration.',
                    'Solo los componentes del diagrama, capas y conexiones con fondo transparente para integración en Word.'
                  )}
                </p>
              </div>

              <div className="flex items-center space-x-2 shrink-0">
                {/* Style selector for Word document */}
                <div className={`flex items-center space-x-1 p-0.5 rounded-lg border text-[11px] font-medium ${
                  isLight ? 'bg-white border-slate-300' : 'bg-black/30 border-white/10'
                }`}>
                  <button
                    type="button"
                    onClick={() => setDiagramImageTheme('light')}
                    className={`px-2 py-0.5 rounded transition-all flex items-center space-x-1 cursor-pointer ${
                      diagramImageTheme === 'light'
                        ? 'bg-blue-600 text-white font-semibold shadow-xs'
                        : isLight ? 'text-slate-600 hover:text-slate-900' : 'text-slate-400 hover:text-slate-200'
                    }`}
                    title={tr('Estilo com cards claros e bordas nítidas (ideal para Word)', 'Light card style with crisp borders (ideal for Word)', 'Estilo con tarjetas claras y bordes nítidos (ideal para Word)')}
                  >
                    <Palette className="w-3 h-3" />
                    <span>{tr('Cards Claros', 'Light Cards', 'Tarjetas Claras')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDiagramImageTheme('dark')}
                    className={`px-2 py-0.5 rounded transition-all flex items-center space-x-1 cursor-pointer ${
                      diagramImageTheme === 'dark'
                        ? 'bg-blue-600 text-white font-semibold shadow-xs'
                        : isLight ? 'text-slate-600 hover:text-slate-900' : 'text-slate-400 hover:text-slate-200'
                    }`}
                    title={tr('Estilo original com cards escuros', 'Original style with dark cards', 'Estilo original con tarjetas oscuras')}
                  >
                    <Layers className="w-3 h-3" />
                    <span>{tr('Cards Escuros', 'Dark Cards', 'Tarjetas Oscuras')}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => captureArchitectureDiagram(diagramImageTheme === 'light')}
                  disabled={isCapturingImage}
                  className={`px-2.5 py-1 rounded-lg border text-xs transition-all flex items-center space-x-1 cursor-pointer ${
                    isLight
                      ? 'bg-white hover:bg-slate-100 border-slate-300 text-slate-700'
                      : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300'
                  }`}
                  title={tr('Recapturar componentes da arquitetura', 'Recapture architecture components', 'Recapturar componentes de la arquitectura')}
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isCapturingImage ? 'animate-spin' : ''}`} />
                  <span className="hidden sm:inline">{tr('Recapturar', 'Recapture', 'Recapturar')}</span>
                </button>
              </div>
            </div>

            {/* Visual Preview Box with transparency pattern */}
            <div
              className={`relative w-full rounded-xl border overflow-hidden flex items-center justify-center p-3 min-h-[130px] max-h-[220px] transition-all ${
                isLight ? 'border-slate-300 bg-white/40' : 'border-white/10 bg-black/40'
              }`}
              style={{
                backgroundImage: isLight
                  ? 'linear-gradient(45deg, #f1f5f9 25%, transparent 25%), linear-gradient(-45deg, #f1f5f9 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #f1f5f9 75%), linear-gradient(-45deg, transparent 75%, #f1f5f9 75%)'
                  : 'linear-gradient(45deg, #161922 25%, transparent 25%), linear-gradient(-45deg, #161922 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #161922 75%), linear-gradient(-45deg, transparent 75%, #161922 75%)',
                backgroundSize: '16px 16px',
                backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0px'
              }}
            >
              {isCapturingImage ? (
                <div className="flex flex-col items-center space-y-2 py-6 text-slate-400">
                  <RefreshCw className="w-5 h-5 animate-spin text-blue-500" />
                  <span className="text-xs font-semibold">{tr('Capturando componentes com transparência...', 'Capturing components with transparency...', 'Capturando componentes con transparencia...')}</span>
                </div>
              ) : architectureImage?.dataUrl ? (
                <div className="relative group max-h-[190px] w-full flex items-center justify-center">
                  <img
                    src={architectureImage.dataUrl}
                    alt={tr('Desenho da Arquitetura de Referência sem fundo', 'Reference Architecture Diagram with transparent background', 'Diagrama de Arquitectura de Referencia sin fondo')}
                    className="max-h-[190px] object-contain drop-shadow-md"
                  />
                  <div className="absolute bottom-1.5 right-1.5 bg-black/80 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center space-x-1.5 border border-white/20 pointer-events-none">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{tr('Fundo transparente', 'Transparent background', 'Fondo transparente')} • {architectureImage.cropWidth}x{architectureImage.cropHeight}px</span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center space-y-1 py-4 text-slate-400">
                  <ImageIcon className="w-6 h-6 text-slate-500" />
                  <span className="text-xs">{tr('Diagrama pronto para ser embutido na Seção 2 da proposta.', 'Diagram ready to be embedded in Section 2 of the proposal.', 'Diagrama listo para incluirse en la Sección 2 de la propuesta.')}</span>
                </div>
              )}
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-1 text-[11px] text-slate-500">
              <span className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>{tr('O documento Word (.docx) conterá esta topologia em alta resolução sem fundo.', 'The Word document (.docx) will include this high-resolution transparent topology.', 'El documento Word (.docx) incluirá esta topología en alta resolución sin fondo.')}</span>
              </span>
              <span className="font-mono text-[10px] text-slate-400">
                {diagram.nodes.length} {tr('nós', 'nodes', 'nodos')} • {diagram.containers.length} {tr('sub-redes', 'subnets', 'subredes')} • {diagram.links.length} {tr('fluxos', 'flows', 'flujos')}
              </span>
            </div>
          </div>

          {/* Document Content Checklist / Summary */}
          <div className={`p-4 rounded-xl border ${
            isLight ? 'bg-blue-50/50 border-blue-200' : 'bg-blue-950/20 border-blue-500/20'
          }`}>
            <h4 className="text-xs font-bold flex items-center space-x-1.5 text-blue-500 mb-2">
              <Sparkles className="w-4 h-4" />
              <span>{tr('Estrutura do Documento Word (.docx) que será gerado:', 'Word Document (.docx) Structure to be Generated:', 'Estructura del Documento Word (.docx) que se generará:')}</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 text-xs">
              <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>{tr('Capa Executiva e Metadados', 'Executive Cover & Metadata', 'Portada Ejecutiva y Metadatos')}</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>{tr('Sumário e KPIs Estratégicos', 'Summary & Strategic KPIs', 'Resumen y KPIs Estratégicos')}</span>
              </div>
              <div className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 font-bold">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>{tr('Desenho da Arquitetura (Sem Fundo)', 'Architecture Diagram (Transparent)', 'Diagrama de Arquitectura (Sin Fondo)')}</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>{tr(`Inventário (${diagram.nodes.length} Componentes)`, `Inventory (${diagram.nodes.length} Components)`, `Inventario (${diagram.nodes.length} Componentes)`)}</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>{tr('Matriz de Conexões e Portas', 'Connections & Ports Matrix', 'Matriz de Conexiones y Puertos')}</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>{tr(`Roadmap em 5 Fases (${estimatedWeeks} semanas)`, `5-Phase Roadmap (${estimatedWeeks} weeks)`, `Hoja de Ruta en 5 Fases (${estimatedWeeks} semanas)`)}</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>{tr('Investimento e Faturamento', 'Investment & Billing', 'Inversión y Facturación')}</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>{tr('Matriz RACI de Responsabilidade', 'RACI Responsibility Matrix', 'Matriz RACI de Responsabilidad')}</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>{tr('Premissas & Termos Legais', 'Assumptions & Legal Terms', 'Premisas y Términos Legales')}</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>{tr('Campos Formais de Assinatura', 'Formal Signature Fields', 'Campos Formales de Firma')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div
          className={`px-6 py-4 border-t flex items-center justify-between ${
            isLight ? 'bg-slate-50 border-slate-200' : 'bg-[#181B24] border-white/10'
          }`}
        >
          <div className="text-xs text-slate-500">
            <span>{tr('Formato: Microsoft Word (.docx) • 100% Editável', 'Format: Microsoft Word (.docx) • 100% Editable', 'Formato: Microsoft Word (.docx) • 100% Editable')}</span>
          </div>

          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isGenerating}
              className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                isLight ? 'bg-white hover:bg-slate-100 border-slate-300 text-slate-700' : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300'
              }`}
            >
              {tr('Cancelar', 'Cancel', 'Cancelar')}
            </button>

            <button
              type="button"
              onClick={handleDownloadDocx}
              disabled={isGenerating}
              className="px-5 py-2 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20 flex items-center space-x-2 transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
            >
              {isGenerating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>{tr('Gerando Word (.docx)...', 'Generating Word (.docx)...', 'Generando Word (.docx)...')}</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>{tr('Baixar Proposta em Word (.docx)', 'Download Word Proposal (.docx)', 'Descargar Propuesta en Word (.docx)')}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
