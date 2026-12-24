import React, { useState, useEffect } from 'react';
import {
  X,
  Check,
  Sun,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  FileSignature,
  User,
  Briefcase,
  Building2,
  Eye,
  EyeOff,
  Save,
  CheckCircle2,
  Cloud,
  Sparkles,
  SlidersHorizontal,
  RotateCcw,
  Layers,
  ArrowRight,
  Globe,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';
import { AppLanguage } from '../i18n/translations';
import { DiagramState, DefaultStampPreferences } from '../types';

interface ProfilePreferencesModalProps {
  isOpen: boolean;
  onClose: () => void;
  diagram: DiagramState;
  setDiagram: React.Dispatch<React.SetStateAction<DiagramState>>;
  currentTheme?: 'dark' | 'light';
  theme?: 'dark' | 'light';
  onSetTheme?: (theme: 'dark' | 'light') => void;
  onThemeChange?: (theme: 'dark' | 'light') => void;
  leftSidebarCollapsed?: boolean;
  setLeftSidebarCollapsed?: (collapsed: boolean) => void;
  rightSidebarCollapsed?: boolean;
  setRightSidebarCollapsed?: (collapsed: boolean) => void;
  onRecordHistory?: () => void;
  showToast?: (message: string) => void;
}

export const ProfilePreferencesModal: React.FC<ProfilePreferencesModalProps> = ({
  isOpen,
  onClose,
  diagram,
  setDiagram,
  currentTheme,
  theme,
  onSetTheme,
  onThemeChange,
  leftSidebarCollapsed = false,
  setLeftSidebarCollapsed,
  rightSidebarCollapsed = false,
  setRightSidebarCollapsed,
  onRecordHistory,
  showToast
}) => {
  const { currentUser, userPreferences, updatePreferences } = useAuth();
  const { language, locale, setLanguage, t, tr, supportedLanguages } = useLanguage();
  const effectiveTheme: 'dark' | 'light' = currentTheme || theme || 'light';
  const isLight = effectiveTheme === 'light';

  // Active section tab: stamp | language | theme | sidebars
  const [activeTab, setActiveTab] = useState<'stamp' | 'language' | 'theme' | 'sidebars'>('stamp');

  // Form states initialized from userPreferences or sensible defaults
  const [prefTheme, setPrefTheme] = useState<'dark' | 'light'>(effectiveTheme);
  const [prefLanguage, setPrefLanguage] = useState<AppLanguage>(language);
  const [prefLeftCollapsed, setPrefLeftCollapsed] = useState(leftSidebarCollapsed);
  const [prefRightCollapsed, setPrefRightCollapsed] = useState(rightSidebarCollapsed);
  
  // Default Stamp state
  const [stampAuthor, setStampAuthor] = useState('');
  const [stampRole, setStampRole] = useState('');
  const [stampCompany, setStampCompany] = useState('');
  const [stampShowOnCanvas, setStampShowOnCanvas] = useState(true);

  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Sync state when modal opens or userPreferences change
  useEffect(() => {
    if (isOpen) {
      setPrefTheme(userPreferences?.theme || effectiveTheme);
      setPrefLanguage((userPreferences?.language as AppLanguage) || language || 'pt');
      setPrefLeftCollapsed(userPreferences?.leftSidebarCollapsed ?? leftSidebarCollapsed ?? false);
      setPrefRightCollapsed(userPreferences?.rightSidebarCollapsed ?? rightSidebarCollapsed ?? false);

      const existingStamp = userPreferences?.defaultStamp;
      setStampAuthor(
        existingStamp?.author ??
        userPreferences?.displayName ??
        currentUser?.displayName ??
        currentUser?.email?.split('@')[0] ??
        ''
      );
      setStampRole(existingStamp?.role ?? tr('Arquiteto de Soluções Cloud', 'Cloud Solutions Architect', 'Arquitecto de Soluciones Cloud'));
      setStampCompany(existingStamp?.company ?? '');
      setStampShowOnCanvas(existingStamp?.showOnCanvas ?? true);
      setSaveSuccess(false);
    }
  }, [isOpen, userPreferences, effectiveTheme, leftSidebarCollapsed, rightSidebarCollapsed, currentUser, language]);

  if (!isOpen) return null;

  const handleSavePreferences = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsSaving(true);
    setSaveSuccess(false);

    try {
      const updatedStamp: DefaultStampPreferences = {
        author: stampAuthor.trim(),
        role: stampRole.trim(),
        company: stampCompany.trim(),
        showOnCanvas: stampShowOnCanvas
      };

      // 1. Update Profile in LocalStorage and in Firestore (if logged in)
      await updatePreferences({
        theme: prefTheme,
        language: prefLanguage,
        leftSidebarCollapsed: prefLeftCollapsed,
        rightSidebarCollapsed: prefRightCollapsed,
        defaultStamp: updatedStamp
      });

      // 2. Apply language changes to global i18n
      await setLanguage(prefLanguage);

      // 3. Safely apply theme & sidebar states to current live session
      if (typeof onSetTheme === 'function') {
        onSetTheme(prefTheme);
      } else if (typeof onThemeChange === 'function') {
        onThemeChange(prefTheme);
      }

      if (typeof setLeftSidebarCollapsed === 'function') {
        setLeftSidebarCollapsed(prefLeftCollapsed);
      }

      if (typeof setRightSidebarCollapsed === 'function') {
        setRightSidebarCollapsed(prefRightCollapsed);
      }

      setSaveSuccess(true);
      if (showToast) {
        showToast(
          currentUser
            ? t.preferences.successSavedCloud
            : t.preferences.successSavedLocal
        );
      }

      setTimeout(() => {
        setSaveSuccess(false);
      }, 3000);
    } catch (err: any) {
      console.error('Failed to save preferences:', err);
      if (showToast) {
        showToast(tr(`Erro ao salvar preferências: ${err?.message || 'Verifique sua conexão.'}`, `Error saving preferences: ${err?.message || 'Check your connection.'}`, `Error al guardar preferencias: ${err?.message || 'Verifica tu conexión.'}`));
      }
    } finally {
      setIsSaving(false);
    }
  };

  // Quick Action: Apply current default stamp to the active diagram
  const handleApplyStampToCurrentDiagram = () => {
    if (typeof onRecordHistory === 'function') {
      onRecordHistory();
    }
    setDiagram((prev) => ({
      ...prev,
      metadata: {
        ...prev.metadata,
        author: stampAuthor.trim() || prev.metadata?.author || '',
        role: stampRole.trim() || prev.metadata?.role || '',
        company: stampCompany.trim() || prev.metadata?.company || '',
        showOnCanvas: stampShowOnCanvas,
        date: prev.metadata?.date || new Date().toLocaleDateString(locale),
        project: prev.metadata?.project || prev.title,
        x: prev.metadata?.x ?? 30,
        y: prev.metadata?.y ?? 30,
        tags: prev.metadata?.tags || []
      }
    }));

    if (showToast) {
      showToast(t.preferences.appliedToCurrentMsg);
    }
  };

  // Quick Action: Capture data from current diagram metadata into the default stamp form
  const handleCaptureFromCurrentDiagram = () => {
    if (diagram.metadata) {
      if (diagram.metadata.author) setStampAuthor(diagram.metadata.author);
      if (diagram.metadata.role) setStampRole(diagram.metadata.role);
      if (diagram.metadata.company) setStampCompany(diagram.metadata.company);
      if (diagram.metadata.showOnCanvas !== undefined) setStampShowOnCanvas(diagram.metadata.showOnCanvas);
      if (showToast) {
        showToast(t.preferences.capturedFromCurrentMsg);
      }
    } else {
      if (showToast) {
        showToast(tr('O diagrama atual não possui dados de carimbo.', 'The current diagram has no stamp data.', 'El diagrama actual no tiene datos de sello.'));
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div
        className={`w-full max-w-2xl rounded-2xl border shadow-2xl overflow-hidden flex flex-col max-h-[90vh] transition-all ${
          isLight ? 'bg-white border-slate-200 text-slate-900' : 'bg-[#12141A] border-white/10 text-slate-100'
        }`}
      >
        {/* Header */}
        <div className={`p-5 border-b flex items-center justify-between ${
          isLight ? 'border-slate-200 bg-slate-50/80' : 'border-white/5 bg-[#0e1017]'
        }`}>
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-md">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-base font-bold tracking-tight">{t.preferences.modalTitle}</h2>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border flex items-center space-x-1 ${
                  currentUser
                    ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-500'
                    : 'bg-amber-500/15 border-amber-500/30 text-amber-500'
                }`}>
                  <Cloud className="w-2.5 h-2.5" />
                  <span>{currentUser ? t.preferences.connectedBadge : t.preferences.guestBadge}</span>
                </span>
              </div>
              <p className={`text-xs ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                {currentUser ? `${currentUser.email} • ${t.preferences.subtitleConnected}` : t.preferences.subtitleGuest}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className={`p-1.5 rounded-lg transition-colors ${
              isLight ? 'text-slate-400 hover:text-slate-700 hover:bg-slate-200' : 'text-slate-400 hover:text-white hover:bg-white/10'
            }`}
            title={`${t.common.close} (Esc)`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className={`px-5 pt-3 border-b flex space-x-2 overflow-x-auto ${
          isLight ? 'border-slate-200 bg-slate-50/50' : 'border-white/5 bg-[#0e1017]/50'
        }`}>
          <button
            id="tab-btn-pref-stamp"
            onClick={() => setActiveTab('stamp')}
            className={`flex items-center space-x-2 px-3 py-2 text-xs font-bold border-b-2 whitespace-nowrap transition-all ${
              activeTab === 'stamp'
                ? 'border-blue-500 text-blue-500'
                : isLight
                ? 'border-transparent text-slate-500 hover:text-slate-900'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <FileSignature className="w-4 h-4" />
            <span>{t.preferences.tabStamp}</span>
          </button>

          <button
            id="tab-btn-pref-language"
            onClick={() => setActiveTab('language')}
            className={`flex items-center space-x-2 px-3 py-2 text-xs font-bold border-b-2 whitespace-nowrap transition-all ${
              activeTab === 'language'
                ? 'border-blue-500 text-blue-500'
                : isLight
                ? 'border-transparent text-slate-500 hover:text-slate-900'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Globe className="w-4 h-4 text-blue-500" />
            <span>{t.nav.language}</span>
          </button>

          <button
            id="tab-btn-pref-theme"
            onClick={() => setActiveTab('theme')}
            className={`flex items-center space-x-2 px-3 py-2 text-xs font-bold border-b-2 whitespace-nowrap transition-all ${
              activeTab === 'theme'
                ? 'border-blue-500 text-blue-500'
                : isLight
                ? 'border-transparent text-slate-500 hover:text-slate-900'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            {prefTheme === 'dark' ? <Moon className="w-4 h-4 text-indigo-400" /> : <Sun className="w-4 h-4 text-amber-500" />}
            <span>{t.nav.toggleTheme}</span>
          </button>

          <button
            id="tab-btn-pref-sidebars"
            onClick={() => setActiveTab('sidebars')}
            className={`flex items-center space-x-2 px-3 py-2 text-xs font-bold border-b-2 whitespace-nowrap transition-all ${
              activeTab === 'sidebars'
                ? 'border-blue-500 text-blue-500'
                : isLight
                ? 'border-transparent text-slate-500 hover:text-slate-900'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>{t.preferences.tabSidebars}</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 flex-1 overflow-y-auto space-y-5">
          {/* TAB 1: CARIMBO PADRÃO */}
          {activeTab === 'stamp' && (
            <div className="space-y-4 animate-fade-in">
              <div className={`p-3.5 rounded-xl border flex items-start space-x-3 ${
                isLight ? 'bg-blue-50/70 border-blue-200 text-blue-900' : 'bg-blue-500/10 border-blue-500/20 text-blue-200'
              }`}>
                <Sparkles className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <div className="text-xs leading-relaxed">
                  <p className="font-bold">{t.preferences.stampBannerTitle}</p>
                  <p className="opacity-90 mt-0.5">
                    {t.preferences.stampBannerDesc}
                  </p>
                </div>
              </div>

              {/* Form Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Autor Padrão */}
                <div className="space-y-1">
                  <label className={`block text-xs font-semibold flex items-center space-x-1.5 ${
                    isLight ? 'text-slate-700' : 'text-slate-300'
                  }`}>
                    <User className="w-3.5 h-3.5 text-emerald-500" />
                    <span>{t.preferences.authorLabel}</span>
                  </label>
                  <input
                    id="input-pref-stamp-author"
                    type="text"
                    value={stampAuthor}
                    onChange={(e) => setStampAuthor(e.target.value)}
                    placeholder={tr('Ex: Edson Silva', 'e.g. Alex Rivera', 'Ej: Carlos Silva')}
                    maxLength={100}
                    className={`w-full border rounded-xl px-3 py-2 text-xs outline-none transition-colors ${
                      isLight
                        ? 'bg-slate-50 border-slate-300 text-slate-900 focus:border-blue-500 focus:bg-white'
                        : 'bg-black/40 border-white/10 text-slate-100 focus:border-blue-500'
                    }`}
                  />
                  <p className="text-[10px] text-slate-500">{tr('Nome exibido na assinatura técnica dos diagramas', 'Name displayed on diagram technical signature', 'Nombre mostrado en la firma técnica de los diagramas')}</p>
                </div>

                {/* Cargo Padrão */}
                <div className="space-y-1">
                  <label className={`block text-xs font-semibold flex items-center space-x-1.5 ${
                    isLight ? 'text-slate-700' : 'text-slate-300'
                  }`}>
                    <Briefcase className="w-3.5 h-3.5 text-amber-500" />
                    <span>{t.preferences.roleLabel}</span>
                  </label>
                  <input
                    id="input-pref-stamp-role"
                    type="text"
                    value={stampRole}
                    onChange={(e) => setStampRole(e.target.value)}
                    placeholder={tr('Ex: Arquiteto de Soluções Multi-Cloud', 'e.g. Multi-Cloud Solutions Architect', 'Ej: Arquitecto de Soluciones Multi-Cloud')}
                    maxLength={100}
                    className={`w-full border rounded-xl px-3 py-2 text-xs outline-none transition-colors ${
                      isLight
                        ? 'bg-slate-50 border-slate-300 text-slate-900 focus:border-blue-500 focus:bg-white'
                        : 'bg-black/40 border-white/10 text-slate-100 focus:border-blue-500'
                    }`}
                  />
                  <p className="text-[10px] text-slate-500">{tr('Ex: Arquiteto Cloud, Tech Lead, DevOps Engineer', 'e.g. Cloud Architect, Tech Lead, DevOps Engineer', 'Ej: Arquitecto Cloud, Tech Lead, DevOps Engineer')}</p>
                </div>

                {/* Empresa / Organização Padrão */}
                <div className="space-y-1 md:col-span-2">
                  <label className={`block text-xs font-semibold flex items-center space-x-1.5 ${
                    isLight ? 'text-slate-700' : 'text-slate-300'
                  }`}>
                    <Building2 className="w-3.5 h-3.5 text-purple-500" />
                    <span>{t.preferences.companyLabel}</span>
                  </label>
                  <input
                    id="input-pref-stamp-company"
                    type="text"
                    value={stampCompany}
                    onChange={(e) => setStampCompany(e.target.value)}
                    placeholder={tr('Ex: EdsInfoBR - Consultoria Cloud & IA', 'e.g. Acme Cloud Consulting', 'Ej: Consultoría Cloud e IA')}
                    maxLength={100}
                    className={`w-full border rounded-xl px-3 py-2 text-xs outline-none transition-colors ${
                      isLight
                        ? 'bg-slate-50 border-slate-300 text-slate-900 focus:border-blue-500 focus:bg-white'
                        : 'bg-black/40 border-white/10 text-slate-100 focus:border-blue-500'
                    }`}
                  />
                  <p className="text-[10px] text-slate-500">{tr('Nome da consultoria, empresa ou departamento padrão', 'Default consulting firm, company, or department name', 'Nombre de la consultora, empresa o departamento predeterminado')}</p>
                </div>
              </div>

              {/* Visibilidade do Carimbo por padrão */}
              <div className={`p-4 rounded-xl border flex items-center justify-between transition-all ${
                isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/10'
              }`}>
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${
                    stampShowOnCanvas
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : isLight ? 'bg-slate-200 text-slate-600' : 'bg-white/10 text-slate-400'
                  }`}>
                    {stampShowOnCanvas ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold">{tr('Exibir Carimbo no Canvas por Padrão', 'Show Stamp on Canvas by Default', 'Mostrar Sello en el Lienzo por Defecto')}</h4>
                    <p className={`text-[11px] ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                      {t.preferences.showStampCanvas}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  id="toggle-pref-stamp-show-canvas"
                  onClick={() => setStampShowOnCanvas(!stampShowOnCanvas)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    stampShowOnCanvas ? 'bg-blue-600' : isLight ? 'bg-slate-300' : 'bg-slate-700'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      stampShowOnCanvas ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* Stamp Live Preview Card */}
              <div className="space-y-1.5">
                <span className={`text-[11px] font-bold uppercase tracking-wider ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                  {tr('Prévia do Carimbo Padronizado:', 'Standard Stamp Preview:', 'Vista Previa del Sello Predeterminado:')}
                </span>
                <div className={`p-4 rounded-xl border shadow-md flex flex-col space-y-2 ${
                  isLight ? 'bg-white border-slate-300 text-slate-900' : 'bg-[#181c28] border-white/15 text-slate-100'
                }`}>
                  <div className="flex items-center justify-between pb-1.5 border-b border-blue-500/20">
                    <span className="text-[10px] font-bold uppercase text-blue-500 flex items-center space-x-1">
                      <FileSignature className="w-3 h-3" />
                      <span>{tr('Carimbo Oficial do Diagrama', 'Official Diagram Stamp', 'Sello Oficial del Diagrama')}</span>
                    </span>
                    <span className="text-[9px] px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 font-semibold">
                      {stampShowOnCanvas ? tr('Visível no Canvas', 'Visible on Canvas', 'Visible en el Lienzo') : tr('Oculto por padrão', 'Hidden by default', 'Oculto por defecto')}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="block text-[9px] uppercase text-slate-500 font-bold">{t.canvas.stampAuthor}</span>
                      <span className="font-bold truncate">{stampAuthor || tr('— (Defina o autor)', '— (Set author)', '— (Define el autor)')}</span>
                    </div>
                    <div>
                      <span className="block text-[9px] uppercase text-slate-500 font-bold">{t.canvas.stampRole}</span>
                      <span className="font-bold truncate">{stampRole || tr('— (Defina o cargo)', '— (Set role)', '— (Define el cargo)')}</span>
                    </div>
                    {stampCompany && (
                      <div className="col-span-2 pt-1 border-t border-white/5">
                        <span className="block text-[9px] uppercase text-slate-500 font-bold">{t.canvas.stampCompany}</span>
                        <span className="font-bold truncate">{stampCompany}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Diagram Context Actions */}
              <div className="pt-2 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  id="btn-apply-stamp-current"
                  onClick={handleApplyStampToCurrentDiagram}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                    isLight
                      ? 'bg-blue-50 hover:bg-blue-100 text-blue-800 border-blue-300'
                      : 'bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border-blue-500/40'
                  }`}
                  title={tr('Aplica estes dados diretamente nos metadados da arquitetura em edição', 'Applies this data directly to the current architecture metadata', 'Aplica estos datos directamente a los metadatos de la arquitectura actual')}
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                  <span>{t.preferences.applyToCurrent}</span>
                </button>

                <button
                  type="button"
                  id="btn-capture-stamp-current"
                  onClick={handleCaptureFromCurrentDiagram}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                    isLight
                      ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300'
                      : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
                  }`}
                  title={tr('Copia autor e cargo da arquitetura atualmente aberta no canvas', 'Copies author and role from the currently open architecture', 'Copia el autor y cargo de la arquitectura actualmente abierta')}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.preferences.captureFromCurrent}</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB: IDIOMA DA INTERFACE */}
          {activeTab === 'language' && (
            <div className="space-y-4 animate-fade-in">
              <div className={`p-3.5 rounded-xl border flex items-start space-x-3 ${
                isLight ? 'bg-blue-50/70 border-blue-200 text-blue-900' : 'bg-blue-500/10 border-blue-500/20 text-blue-200'
              }`}>
                <Globe className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <div className="text-xs leading-relaxed">
                  <p className="font-bold">{t.preferences.langHeader}</p>
                  <p className="opacity-90 mt-0.5">
                    {t.preferences.langDesc}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {supportedLanguages.map((langItem) => {
                  const isSelected = prefLanguage === langItem.code;
                  return (
                    <button
                      key={langItem.code}
                      id={`pref-lang-card-${langItem.code}`}
                      type="button"
                      onClick={() => {
                        setPrefLanguage(langItem.code);
                        setLanguage(langItem.code);
                      }}
                      className={`p-4 rounded-xl border-2 text-left flex flex-col justify-between transition-all ${
                        isSelected
                          ? 'border-blue-500 bg-blue-500/10 shadow-lg shadow-blue-500/10 ring-1 ring-blue-500/30'
                          : isLight
                          ? 'border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-white'
                          : 'border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.05]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-3xl">{langItem.flag}</span>
                          {isSelected && (
                            <span className="w-5 h-5 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs font-bold shadow-sm">
                              <Check className="w-3 h-3 stroke-[3]" />
                            </span>
                          )}
                        </div>
                        <h4 className={`text-sm font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>
                          {langItem.nativeName}
                        </h4>
                        <p className={`text-[11px] font-semibold mt-0.5 ${isSelected ? 'text-blue-500' : isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                          {langItem.code === 'pt' ? 'Português (Brasil)' : langItem.code === 'en' ? 'English (Global)' : 'Español (Latinoamérica / ES)'}
                        </p>
                      </div>
                      <div className={`mt-3 pt-2 border-t text-[10px] uppercase tracking-wider font-bold ${
                        isSelected ? 'border-blue-500/30 text-blue-500' : 'border-inherit opacity-60'
                      }`}>
                        {isSelected ? '✓ ' + (langItem.code === 'pt' ? 'Idioma Ativo' : langItem.code === 'en' ? 'Active Language' : 'Idioma Activo') : (langItem.code === 'pt' ? 'Selecionar Idioma' : langItem.code === 'en' ? 'Select Language' : 'Seleccionar Idioma')}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Information notification */}
              <div className={`p-3 rounded-xl border text-[11px] flex items-center space-x-2 ${
                isLight ? 'bg-slate-100 border-slate-200 text-slate-600' : 'bg-white/5 border-white/10 text-slate-400'
              }`}>
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>
                  {prefLanguage === 'pt'
                    ? 'O estúdio, menus de exportação, auditoria FinOps e catálogo estão em Português.'
                    : prefLanguage === 'en'
                    ? 'The studio, export menus, FinOps calculator, and resource catalog are set to English.'
                    : 'El estudio, menús de exportación, auditoría FinOps y catálogo están configurados en Español.'}
                </span>
              </div>
            </div>
          )}

          {/* TAB: TEMA CLARO OU ESCURO */}
          {activeTab === 'theme' && (
            <div className="space-y-4 animate-fade-in">
              <div className={`p-3.5 rounded-xl border flex items-start space-x-3 ${
                isLight ? 'bg-amber-50/70 border-amber-200 text-amber-950' : 'bg-indigo-500/10 border-indigo-500/20 text-indigo-200'
              }`}>
                {prefTheme === 'dark' ? (
                  <Moon className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                ) : (
                  <Sun className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                )}
                <div className="text-xs leading-relaxed">
                  <p className="font-bold">{t.preferences.themeHeader}</p>
                  <p className="opacity-90 mt-0.5">
                    {tr(
                      'Escolha se deseja trabalhar prioritariamente com o modo escuro de alto contraste ou o modo claro profissional. Sua escolha será lembrada sempre que fizer login.',
                      'Choose whether to work primarily in high-contrast dark mode or clean professional light mode. Your choice is remembered whenever you sign in.',
                      'Elige si prefieres trabajar principalmente en modo oscuro de alto contraste o modo claro profesional. Tu preferencia se recordará al iniciar sesión.'
                    )}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Opção Modo Escuro */}
                <div
                  id="option-theme-dark"
                  onClick={() => setPrefTheme('dark')}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                    prefTheme === 'dark'
                      ? 'border-indigo-500 bg-indigo-950/40 shadow-lg shadow-indigo-500/10'
                      : isLight
                      ? 'border-slate-200 bg-slate-50 hover:border-slate-300'
                      : 'border-white/10 bg-white/[0.02] hover:border-white/20'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <div className="p-2 rounded-lg bg-indigo-900/60 text-indigo-300">
                          <Moon className="w-4 h-4" />
                        </div>
                        <span className={`text-xs font-bold ${isLight && prefTheme !== 'dark' ? 'text-slate-900' : 'text-white'}`}>{t.preferences.themeDarkTitle}</span>
                      </div>
                      {prefTheme === 'dark' && (
                        <span className="w-5 h-5 rounded-full bg-indigo-500 text-white flex items-center justify-center text-[10px] font-bold">
                          <Check className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                    {/* Visual Mockup Dark */}
                    <div className="w-full h-20 rounded-lg bg-[#0e1017] border border-white/15 p-2 flex flex-col justify-between">
                      <div className="h-2.5 w-1/3 bg-blue-500/40 rounded" />
                      <div className="flex space-x-2">
                        <div className="h-9 w-12 bg-white/10 rounded border border-white/10" />
                        <div className="h-9 flex-1 bg-white/5 rounded border border-white/10" />
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-3">
                    {t.preferences.themeDarkDesc}
                  </p>
                </div>

                {/* Opção Modo Claro */}
                <div
                  id="option-theme-light"
                  onClick={() => setPrefTheme('light')}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                    prefTheme === 'light'
                      ? 'border-amber-500 bg-amber-50 shadow-lg shadow-amber-500/10 text-slate-900'
                      : isLight
                      ? 'border-slate-200 bg-slate-50 hover:border-slate-300'
                      : 'border-white/10 bg-white/[0.02] hover:border-white/20'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <div className="p-2 rounded-lg bg-amber-100 text-amber-700">
                          <Sun className="w-4 h-4" />
                        </div>
                        <span className={`text-xs font-bold ${isLight ? 'text-slate-900' : 'text-slate-200'}`}>
                          {t.preferences.themeLightTitle}
                        </span>
                      </div>
                      {prefTheme === 'light' && (
                        <span className="w-5 h-5 rounded-full bg-amber-500 text-white flex items-center justify-center text-[10px] font-bold">
                          <Check className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                    {/* Visual Mockup Light */}
                    <div className="w-full h-20 rounded-lg bg-white border border-slate-300 p-2 flex flex-col justify-between shadow-sm">
                      <div className="h-2.5 w-1/3 bg-blue-600 rounded" />
                      <div className="flex space-x-2">
                        <div className="h-9 w-12 bg-slate-100 rounded border border-slate-300" />
                        <div className="h-9 flex-1 bg-slate-50 rounded border border-slate-300" />
                      </div>
                    </div>
                  </div>
                  <p className={`text-[11px] mt-3 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                    {t.preferences.themeLightDesc}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: MENUS LATERAIS CONTRAÍDOS OU EXPANDIDOS */}
          {activeTab === 'sidebars' && (
            <div className="space-y-4 animate-fade-in">
              <div className={`p-3.5 rounded-xl border flex items-start space-x-3 ${
                isLight ? 'bg-purple-50/70 border-purple-200 text-purple-900' : 'bg-purple-500/10 border-purple-500/20 text-purple-200'
              }`}>
                <Layers className="w-5 h-5 text-purple-500 shrink-0 mt-0.5" />
                <div className="text-xs leading-relaxed">
                  <p className="font-bold">{t.preferences.sidebarsHeader}</p>
                  <p className="opacity-90 mt-0.5">
                    {tr(
                      'Configure se as barras laterais devem iniciar abertas (expandidas) para acesso imediato às ferramentas ou recolhidas (contraídas) para dar máxima área útil ao canvas.',
                      'Configure whether the sidebars start expanded for quick tool access or collapsed for maximum canvas workspace.',
                      'Configura si las barras laterales inician expandidas para acceso rápido o contraídas para dar máxima área al lienzo.'
                    )}
                  </p>
                </div>
              </div>

              {/* Menu Lateral Esquerdo */}
              <div className={`p-4 rounded-xl border transition-all ${
                isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/10'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2.5 rounded-lg ${
                      prefLeftCollapsed
                        ? 'bg-amber-500/20 text-amber-400'
                        : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {prefLeftCollapsed ? <PanelLeftClose className="w-5 h-5" /> : <PanelLeftOpen className="w-5 h-5" />}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold flex items-center space-x-2">
                        <span>{tr('Menu Lateral Esquerdo (Catálogo de Recursos & Provedores)', 'Left Sidebar (Resource Catalog & Providers)', 'Barra Lateral Izquierda (Catálogo de Recursos y Proveedores)')}</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${
                          prefLeftCollapsed
                            ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                            : 'bg-blue-500/10 border-blue-500/30 text-blue-400'
                        }`}>
                          {prefLeftCollapsed ? tr('Contraído por Padrão', 'Collapsed by Default', 'Contraído por Defecto') : tr('Expandido por Padrão', 'Expanded by Default', 'Expandido por Defecto')}
                        </span>
                      </h4>
                      <p className={`text-[11px] mt-0.5 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                        {tr('Contém a paleta de serviços de AWS, Azure, GCP, OCI, MGC, Huawei e Alibaba, além de VPCs e Subnets.', 'Contains the service palette for AWS, Azure, GCP, OCI, MGC, Huawei, and Alibaba, plus VPC and Subnet containers.', 'Contiene la paleta de servicios de AWS, Azure, GCP, OCI, MGC, Huawei y Alibaba, además de VPC y Subnets.')}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    id="toggle-pref-left-sidebar"
                    onClick={() => setPrefLeftCollapsed(!prefLeftCollapsed)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      prefLeftCollapsed ? 'bg-amber-500' : isLight ? 'bg-blue-600' : 'bg-blue-600'
                    }`}
                    title={prefLeftCollapsed ? tr('Alternar para Expandido', 'Switch to Expanded', 'Cambiar a Expandido') : tr('Alternar para Contraído', 'Switch to Collapsed', 'Cambiar a Contraído')}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        prefLeftCollapsed ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Menu Lateral Direito */}
              <div className={`p-4 rounded-xl border transition-all ${
                isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/10'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2.5 rounded-lg ${
                      prefRightCollapsed
                        ? 'bg-amber-500/20 text-amber-400'
                        : 'bg-indigo-500/20 text-indigo-400'
                    }`}>
                      {prefRightCollapsed ? <PanelRightClose className="w-5 h-5" /> : <PanelRightOpen className="w-5 h-5" />}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold flex items-center space-x-2">
                        <span>{tr('Menu Lateral Direito (Inspetor de Propriedades & IaC)', 'Right Sidebar (Properties & IaC Inspector)', 'Barra Lateral Derecha (Inspector de Propiedades e IaC)')}</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${
                          prefRightCollapsed
                            ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                            : 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400'
                        }`}>
                          {prefRightCollapsed ? tr('Contraído por Padrão', 'Collapsed by Default', 'Contraído por Defecto') : tr('Expandido por Padrão', 'Expanded by Default', 'Expandido por Defecto')}
                        </span>
                      </h4>
                      <p className={`text-[11px] mt-0.5 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                        {tr('Exibe o painel de especificações de nós, instâncias, protocolos de rede e tags de recursos.', 'Displays node specifications, instance sizing, network protocols, and resource tags.', 'Muestra el panel de especificaciones de nodos, instancias, protocolos de red y etiquetas.')}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    id="toggle-pref-right-sidebar"
                    onClick={() => setPrefRightCollapsed(!prefRightCollapsed)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      prefRightCollapsed ? 'bg-amber-500' : isLight ? 'bg-indigo-600' : 'bg-indigo-600'
                    }`}
                    title={prefRightCollapsed ? tr('Alternar para Expandido', 'Switch to Expanded', 'Cambiar a Expandido') : tr('Alternar para Contraído', 'Switch to Collapsed', 'Cambiar a Contraído')}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        prefRightCollapsed ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer with Save Action */}
        <div className={`p-4 border-t flex items-center justify-between gap-3 ${
          isLight ? 'border-slate-200 bg-slate-50' : 'border-white/5 bg-[#0e1017]'
        }`}>
          <div className="flex items-center space-x-2">
            {saveSuccess ? (
              <span className="flex items-center space-x-1.5 text-xs text-emerald-500 font-semibold animate-pulse">
                <CheckCircle2 className="w-4 h-4" />
                <span>{currentUser ? t.preferences.successSavedCloud : t.preferences.successSavedLocal}</span>
              </span>
            ) : (
              <span className="text-[11px] text-slate-500">
                {currentUser ? t.preferences.subtitleConnected : t.preferences.subtitleGuest}
              </span>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={onClose}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                isLight ? 'text-slate-600 hover:bg-slate-200' : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              {t.common.cancel}
            </button>

            <button
              type="button"
              id="btn-save-profile-preferences"
              onClick={handleSavePreferences}
              disabled={isSaving}
              className="flex items-center space-x-2 px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-blue-600/30 transition-all active:scale-95 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{isSaving ? t.preferences.savingBtn : t.preferences.saveBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
