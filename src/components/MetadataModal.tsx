import React, { useState, useEffect } from 'react';
import {
  FileSignature,
  FolderKanban,
  User,
  Briefcase,
  Building2,
  Calendar,
  Eye,
  EyeOff,
  X,
  Check,
  History,
  RotateCcw,
  Clock,
  Plus,
  Trash2,
  Search,
  Bookmark,
  Sparkles,
  AlertCircle,
  Tag,
  Cloud,
  BookmarkCheck
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';
import { DiagramState } from '../types';
import {
  getVersionSnapshots,
  saveVersionSnapshot,
  deleteVersionSnapshot,
  clearVersionSnapshots,
  VersionSnapshot
} from '../utils/storageUtils';

interface MetadataModalProps {
  isOpen: boolean;
  onClose: () => void;
  diagram: DiagramState;
  setDiagram: React.Dispatch<React.SetStateAction<DiagramState>>;
  onRecordHistory: () => void;
  theme?: 'dark' | 'light';
  showToast?: (message: string) => void;
}

export const MetadataModal: React.FC<MetadataModalProps> = ({
  isOpen,
  onClose,
  diagram,
  setDiagram,
  onRecordHistory,
  theme = 'dark',
  showToast
}) => {
  const { currentUser, userPreferences, updatePreferences } = useAuth();
  const { tr, locale } = useLanguage();
  const [activeTab, setActiveTab] = useState<'metadata' | 'history'>('metadata');
  const [snapshots, setSnapshots] = useState<VersionSnapshot[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [checkpointNote, setCheckpointNote] = useState('');
  const [isCreatingCheckpoint, setIsCreatingCheckpoint] = useState(false);
  const [restoredId, setRestoredId] = useState<string | null>(null);
  const [isSavingToProfile, setIsSavingToProfile] = useState(false);

  const isLight = theme === 'light';

  // Load snapshots when modal opens or tab changes
  useEffect(() => {
    if (isOpen) {
      const list = getVersionSnapshots(diagram.id);
      setSnapshots(list);
    }
  }, [isOpen, diagram.id, activeTab]);

  // Metadata state
  const metadata = diagram.metadata || {
    project: diagram.title || tr('Projeto Cloud Architecture', 'Cloud Architecture Project', 'Proyecto de Arquitectura Cloud'),
    author: '',
    role: '',
    company: '',
    date: new Date().toLocaleDateString(locale),
    tags: [],
    showOnCanvas: false,
    x: 30,
    y: 30
  };

  const [project, setProject] = useState(metadata.project || diagram.title || '');
  const [author, setAuthor] = useState(metadata.author || '');
  const [role, setRole] = useState(metadata.role || '');
  const [company, setCompany] = useState(metadata.company || '');
  const [date, setDate] = useState(metadata.date || new Date().toLocaleDateString(locale));
  const [tags, setTags] = useState<string[]>(metadata.tags || []);
  const [tagInput, setTagInput] = useState('');
  const [showOnCanvas, setShowOnCanvas] = useState(metadata.showOnCanvas === true);

  if (!isOpen) return null;

  const PRESET_TAGS = ['Production', 'Staging', 'Development', 'Security', 'Compliance', 'Disaster Recovery', 'IaC'];

  const handleAddTag = (tagToAdd?: string) => {
    const value = (tagToAdd || tagInput).trim();
    if (value && !tags.some((t) => t.toLowerCase() === value.toLowerCase())) {
      setTags([...tags, value]);
      if (!tagToAdd) setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((t) => t !== tagToRemove));
  };

  const handleTagInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      handleAddTag();
    }
  };

  const handleSaveMetadata = (e: React.FormEvent) => {
    e.preventDefault();
    onRecordHistory();

    const updatedDiagram: DiagramState = {
      ...diagram,
      title: project.trim() || diagram.title,
      metadata: {
        ...diagram.metadata,
        project: project.trim(),
        author: author.trim(),
        role: role.trim(),
        company: company.trim(),
        date: date.trim(),
        tags,
        showOnCanvas,
        x: diagram.metadata?.x ?? 30,
        y: diagram.metadata?.y ?? 30
      }
    };

    setDiagram(updatedDiagram);

    // Also record a snapshot when metadata is saved manually
    saveVersionSnapshot(
      updatedDiagram,
      'manual',
      tr('Atualização dos dados e tags', 'Updated metadata and tags', 'Actualización de datos y etiquetas')
    );
    if (showToast) {
      showToast(
        tr(
          'Dados e tags da arquitetura atualizados!',
          'Architecture metadata and tags updated!',
          '¡Datos y etiquetas de la arquitectura actualizados!'
        )
      );
    }
    onClose();
  };

  // Profile default stamp quick actions
  const handleLoadDefaultStampFromProfile = () => {
    const defaultStamp = userPreferences?.defaultStamp;
    if (defaultStamp) {
      if (defaultStamp.author) setAuthor(defaultStamp.author);
      if (defaultStamp.role) setRole(defaultStamp.role);
      if (defaultStamp.company) setCompany(defaultStamp.company);
      if (defaultStamp.showOnCanvas !== undefined) setShowOnCanvas(defaultStamp.showOnCanvas);
      if (showToast) {
        showToast(
          tr(
            'Carimbo padrão do perfil carregado!',
            'Profile default stamp loaded!',
            '¡Sello predeterminado del perfil cargado!'
          )
        );
      }
    } else {
      if (showToast) {
        showToast(
          tr(
            'Nenhum carimbo padrão configurado ainda no perfil.',
            'No default stamp configured in your profile yet.',
            'Aún no hay un sello predeterminado configurado en tu perfil.'
          )
        );
      }
    }
  };

  const handleSaveAsProfileDefaultStamp = async () => {
    if (!currentUser) {
      if (showToast) {
        showToast(
          tr(
            'Faça login para salvar preferências no seu perfil da nuvem.',
            'Sign in to save preferences to your cloud profile.',
            'Inicia sesión para guardar preferencias en tu perfil en la nube.'
          )
        );
      }
      return;
    }

    setIsSavingToProfile(true);
    try {
      await updatePreferences({
        defaultStamp: {
          author: author.trim(),
          role: role.trim(),
          company: company.trim(),
          showOnCanvas
        }
      });
      if (showToast) {
        showToast(
          tr(
            'Estes dados agora são o Carimbo Padrão para todos os seus novos desenhos!',
            'These details are now the Default Stamp for all your new diagrams!',
            '¡Estos datos son ahora el Sello Predeterminado para todos tus nuevos diagramas!'
          )
        );
      }
    } catch (err) {
      console.error('Failed to save default stamp to profile:', err);
      if (showToast) {
        showToast(
          tr(
            'Erro ao salvar carimbo padrão no perfil.',
            'Error saving default stamp to profile.',
            'Error al guardar el sello predeterminado en el perfil.'
          )
        );
      }
    } finally {
      setIsSavingToProfile(false);
    }
  };

  const handleCreateCheckpoint = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedList = saveVersionSnapshot(
      diagram,
      'checkpoint',
      checkpointNote.trim() || tr('Ponto de restauração manual', 'Manual restore point', 'Punto de restauración manual')
    );
    setSnapshots(updatedList);
    setCheckpointNote('');
    setIsCreatingCheckpoint(false);
    if (showToast) {
      showToast(
        tr(
          'Novo ponto de restauração criado com sucesso!',
          'New restore point created successfully!',
          '¡Nuevo punto de restauración creado con éxito!'
        )
      );
    }
  };

  const handleRestoreSnapshot = (snapshot: VersionSnapshot) => {
    onRecordHistory();
    setDiagram(snapshot.diagram);
    setRestoredId(snapshot.id);

    if (showToast) {
      const timeStr = new Date(snapshot.updatedAt).toLocaleTimeString(locale);
      showToast(
        tr(
          `Versão "${snapshot.title}" (${timeStr}) restaurada!`,
          `Version "${snapshot.title}" (${timeStr}) restored!`,
          `¡Versión "${snapshot.title}" (${timeStr}) restaurada!`
        )
      );
    }

    setTimeout(() => setRestoredId(null), 3000);
  };

  const handleDeleteSnapshot = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = deleteVersionSnapshot(id);
    setSnapshots(updated);
  };

  const handleClearAllSnapshots = () => {
    if (
      window.confirm(
        tr(
          'Tem certeza que deseja apagar todo o histórico de versões salvas?',
          'Are you sure you want to delete all saved version history?',
          '¿Seguro que deseas borrar todo el historial de versiones guardadas?'
        )
      )
    ) {
      const updated = clearVersionSnapshots(diagram.id);
      setSnapshots(updated);
      if (showToast) {
        showToast(
          tr('Histórico de versões limpo!', 'Version history cleared!', '¡Historial de versiones limpiado!')
        );
      }
    }
  };

  const filteredSnapshots = snapshots.filter((snap) => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    const formattedDate = new Date(snap.updatedAt).toLocaleString(locale).toLowerCase();
    const noteText = snap.note?.toLowerCase() || '';
    const snapTags = (snap.diagram.metadata?.tags || []).join(' ').toLowerCase();
    return snap.title.toLowerCase().includes(term) || formattedDate.includes(term) || noteText.includes(term) || snapTags.includes(term);
  });

  const getTriggerBadge = (type: VersionSnapshot['triggerType']) => {
    switch (type) {
      case 'checkpoint':
        return (
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border flex items-center space-x-1 ${
            isLight
              ? 'bg-amber-100 border-amber-300 text-amber-900'
              : 'bg-amber-500/20 border-amber-500/40 text-amber-300'
          }`}>
            <Bookmark className="w-2.5 h-2.5" />
            <span>{tr('Ponto de Restauração', 'Restore Point', 'Punto de Restauración')}</span>
          </span>
        );
      case 'manual':
        return (
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border flex items-center space-x-1 ${
            isLight
              ? 'bg-purple-100 border-purple-300 text-purple-900'
              : 'bg-purple-500/20 border-purple-500/40 text-purple-300'
          }`}>
            <Sparkles className="w-2.5 h-2.5" />
            <span>{tr('Salvo Manual', 'Manual Save', 'Guardado Manual')}</span>
          </span>
        );
      case 'autosave':
      default:
        return (
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border flex items-center space-x-1 ${
            isLight
              ? 'bg-emerald-100 border-emerald-300 text-emerald-900'
              : 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
          }`}>
            <Clock className="w-2.5 h-2.5" />
            <span>{tr('Auto-Salvo', 'Auto-Saved', 'Autoguardado')}</span>
          </span>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className={`w-full max-w-xl border rounded-2xl shadow-2xl overflow-hidden flex flex-col ${
        isLight ? 'bg-white border-slate-200 text-slate-800' : 'bg-[#12141A] border-white/15 text-slate-200'
      }`}>
        {/* Modal Header & Tabs */}
        <div className={`px-5 pt-4 pb-0 border-b flex flex-col ${
          isLight ? 'bg-slate-50 border-slate-200' : 'bg-gradient-to-r from-blue-950/40 to-slate-900 border-white/10'
        }`}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2.5">
              <div className="p-2 bg-blue-500/20 text-blue-400 rounded-xl border border-blue-500/30">
                {activeTab === 'metadata' ? (
                  <FileSignature className="w-5 h-5 text-blue-500" />
                ) : (
                  <History className="w-5 h-5 text-blue-500" />
                )}
              </div>
              <div>
                <h3 className={`text-base font-bold tracking-tight ${isLight ? 'text-slate-900' : 'text-white'}`}>
                  {activeTab === 'metadata'
                    ? tr('Dados do Diagrama & Carimbo', 'Diagram Details & Stamp', 'Datos del Diagrama y Sello')
                    : tr('Histórico de Versões & Restauração', 'Version History & Restore', 'Historial de Versiones y Restauración')}
                </h3>
                <p className={`text-xs ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                  {activeTab === 'metadata'
                    ? tr(
                        'Identificação do projeto, autor, posição e carimbo impresso no canvas',
                        'Project identification, author, role, and stamp displayed on the canvas',
                        'Identificación del proyecto, autor, cargo y sello impreso en el lienzo'
                      )
                    : tr(
                        'Acompanhe auto-salvamentos, crie pontos de restauração e recupere estados anteriores',
                        'Track auto-saves, create restore points, and recover previous states',
                        'Sigue autoguardados, crea puntos de restauración y recupera estados anteriores'
                      )}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className={`p-1.5 rounded-lg transition-colors ${
                isLight ? 'text-slate-400 hover:text-slate-700 hover:bg-slate-200' : 'text-slate-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex space-x-2">
            <button
              id="tab-btn-metadata"
              onClick={() => setActiveTab('metadata')}
              className={`flex items-center space-x-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-all ${
                activeTab === 'metadata'
                  ? 'border-blue-500 text-blue-500'
                  : isLight
                  ? 'border-transparent text-slate-500 hover:text-slate-800'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <FileSignature className="w-4 h-4" />
              <span>{tr('Dados do Carimbo', 'Stamp Details', 'Datos del Sello')}</span>
            </button>

            <button
              id="tab-btn-history"
              onClick={() => setActiveTab('history')}
              className={`flex items-center space-x-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-all ${
                activeTab === 'history'
                  ? 'border-blue-500 text-blue-500'
                  : isLight
                  ? 'border-transparent text-slate-500 hover:text-slate-800'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <History className="w-4 h-4" />
              <span>{tr('Histórico de Versões', 'Version History', 'Historial de Versiones')}</span>
              <span className={`px-2 py-0.5 text-[10px] rounded-full font-bold ${
                activeTab === 'history'
                  ? 'bg-blue-500/20 text-blue-500'
                  : isLight
                  ? 'bg-slate-200 text-slate-700'
                  : 'bg-white/10 text-slate-300'
              }`}>
                {snapshots.length}
              </span>
            </button>
          </div>
        </div>

        {/* Modal Body Content */}
        {activeTab === 'metadata' ? (
          /* TAB 1: METADATA FORM */
          <form onSubmit={handleSaveMetadata} className="p-5 space-y-4">
            {/* Quick Profile Sync Actions */}
            <div className={`p-3 rounded-xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 ${
              isLight ? 'bg-blue-50/60 border-blue-200' : 'bg-blue-500/10 border-blue-500/20'
            }`}>
              <div className="flex items-center space-x-2">
                <BookmarkCheck className="w-4 h-4 text-blue-500 shrink-0" />
                <span className="text-xs font-semibold">
                  {tr('Carimbo Padrão do Usuário', 'User Default Stamp', 'Sello Predeterminado del Usuario')}
                </span>
              </div>
              <div className="flex items-center space-x-2 w-full sm:w-auto">
                <button
                  type="button"
                  id="btn-load-profile-stamp"
                  onClick={handleLoadDefaultStampFromProfile}
                  className={`flex-1 sm:flex-none text-[11px] font-bold px-2.5 py-1 rounded-lg border transition-all ${
                    isLight
                      ? 'bg-white hover:bg-slate-100 text-blue-700 border-blue-300 shadow-sm'
                      : 'bg-white/10 hover:bg-white/20 text-blue-300 border-white/10'
                  }`}
                  title={tr(
                    'Preencher com os dados padrão do seu perfil salvo no Firestore',
                    'Fill with default details saved in your Firestore profile',
                    'Rellenar con los datos predeterminados guardados en tu perfil de Firestore'
                  )}
                >
                  {tr('Usar Padrão do Perfil', 'Use Profile Default', 'Usar Predeterminado')}
                </button>
                <button
                  type="button"
                  id="btn-save-as-profile-stamp"
                  onClick={handleSaveAsProfileDefaultStamp}
                  disabled={isSavingToProfile}
                  className={`flex-1 sm:flex-none text-[11px] font-bold px-2.5 py-1 rounded-lg border transition-all ${
                    isLight
                      ? 'bg-blue-600 hover:bg-blue-700 text-white border-blue-600 shadow-sm'
                      : 'bg-blue-600 hover:bg-blue-500 text-white border-blue-500'
                  }`}
                  title={tr(
                    'Salva estes dados de autor, cargo e empresa como padrão para todos os seus novos desenhos',
                    'Saves this author, role, and company as default for all your new diagrams',
                    'Guarda este autor, cargo y empresa como predeterminado para todos tus nuevos diagramas'
                  )}
                >
                  {isSavingToProfile
                    ? tr('Salvando...', 'Saving...', 'Guardando...')
                    : tr('Definir como Padrão do Perfil', 'Set as Profile Default', 'Definir como Predeterminado')}
                </button>
              </div>
            </div>

            {/* Projeto */}
            <div>
              <label className={`block text-xs font-semibold mb-1 flex items-center space-x-1.5 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                <FolderKanban className="w-3.5 h-3.5 text-blue-500" />
                <span>{tr('Projeto', 'Project', 'Proyecto')}</span>
              </label>
              <input
                type="text"
                value={project}
                onChange={(e) => setProject(e.target.value)}
                placeholder={tr('Ex: Infraestrutura E-commerce AWS', 'E.g.: AWS E-commerce Infrastructure', 'Ej.: Infraestructura E-commerce AWS')}
                className={`w-full border rounded-xl px-3 py-2 text-xs outline-none transition-colors ${
                  isLight
                    ? 'bg-slate-50 border-slate-300 text-slate-900 focus:border-blue-500 focus:bg-white'
                    : 'bg-black/40 border-white/10 text-slate-100 focus:border-blue-500'
                }`}
              />
            </div>

            {/* Autor */}
            <div>
              <label className={`block text-xs font-semibold mb-1 flex items-center space-x-1.5 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                <User className="w-3.5 h-3.5 text-emerald-500" />
                <span>{tr('Autor', 'Author', 'Autor')}</span>
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder={tr('Ex: João Silva', 'E.g.: Jane Doe', 'Ej.: Juan Pérez')}
                className={`w-full border rounded-xl px-3 py-2 text-xs outline-none transition-colors ${
                  isLight
                    ? 'bg-slate-50 border-slate-300 text-slate-900 focus:border-blue-500 focus:bg-white'
                    : 'bg-black/40 border-white/10 text-slate-100 focus:border-blue-500'
                }`}
              />
            </div>

            {/* Cargo */}
            <div>
              <label className={`block text-xs font-semibold mb-1 flex items-center space-x-1.5 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                <Briefcase className="w-3.5 h-3.5 text-amber-500" />
                <span>{tr('Cargo / Posição', 'Role / Title', 'Cargo / Posición')}</span>
              </label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder={tr('Ex: Arquiteto de Soluções Cloud', 'E.g.: Cloud Solutions Architect', 'Ej.: Arquitecto de Soluciones Cloud')}
                className={`w-full border rounded-xl px-3 py-2 text-xs outline-none transition-colors ${
                  isLight
                    ? 'bg-slate-50 border-slate-300 text-slate-900 focus:border-blue-500 focus:bg-white'
                    : 'bg-black/40 border-white/10 text-slate-100 focus:border-blue-500'
                }`}
              />
            </div>

            {/* Empresa / Organização */}
            <div>
              <label className={`block text-xs font-semibold mb-1 flex items-center space-x-1.5 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                <Building2 className="w-3.5 h-3.5 text-purple-500" />
                <span>{tr('Empresa / Organização', 'Company / Organization', 'Empresa / Organización')}</span>
              </label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder={tr('Ex: Consultoria Cloud', 'E.g.: Cloud Consulting Corp', 'Ej.: Consultoría Cloud')}
                className={`w-full border rounded-xl px-3 py-2 text-xs outline-none transition-colors ${
                  isLight
                    ? 'bg-slate-50 border-slate-300 text-slate-900 focus:border-blue-500 focus:bg-white'
                    : 'bg-black/40 border-white/10 text-slate-100 focus:border-blue-500'
                }`}
              />
            </div>

            {/* Data */}
            <div>
              <label className={`block text-xs font-semibold mb-1 flex items-center space-x-1.5 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                <span>{tr('Data', 'Date', 'Fecha')}</span>
              </label>
              <input
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder={tr('Ex: 30/07/2026', 'E.g.: 07/30/2026', 'Ej.: 30/07/2026')}
                className={`w-full border rounded-xl px-3 py-2 text-xs outline-none transition-colors ${
                  isLight
                    ? 'bg-slate-50 border-slate-300 text-slate-900 focus:border-blue-500 focus:bg-white'
                    : 'bg-black/40 border-white/10 text-slate-100 focus:border-blue-500'
                }`}
              />
            </div>

            {/* Tags / Categorias */}
            <div>
              <label className={`block text-xs font-semibold mb-1 flex items-center justify-between ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                <div className="flex items-center space-x-1.5">
                  <Tag className="w-3.5 h-3.5 text-pink-500" />
                  <span>{tr('Tags & Categorias da Arquitetura', 'Architecture Tags & Categories', 'Etiquetas y Categorías de la Arquitectura')}</span>
                </div>
                <span className="text-[10px] text-slate-400 font-normal">
                  {tr('Ex: Production, Security, Staging', 'E.g.: Production, Security, Staging', 'Ej.: Production, Security, Staging')}
                </span>
              </label>

              {/* Active Tags Pills */}
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all ${
                        isLight
                          ? 'bg-blue-50 border-blue-200 text-blue-900'
                          : 'bg-blue-500/15 border-blue-500/30 text-blue-300'
                      }`}
                    >
                      <span>#{tag}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveTag(tag)}
                        className="hover:text-red-400 p-0.5 rounded transition-colors"
                        title={tr(`Remover tag ${tag}`, `Remove tag ${tag}`, `Eliminar etiqueta ${tag}`)}
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              {/* Tag Input Field */}
              <div className="flex items-center space-x-2 mb-2">
                <input
                  id="input-architecture-tag"
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleTagInputKeyDown}
                  placeholder={tr(
                    'Digite uma tag e pressione Enter (ex: Production)...',
                    'Type a tag and press Enter (e.g. Production)...',
                    'Escribe una etiqueta y presiona Enter (ej: Production)...'
                  )}
                  className={`flex-1 border rounded-xl px-3 py-2 text-xs outline-none transition-colors ${
                    isLight
                      ? 'bg-slate-50 border-slate-300 text-slate-900 focus:border-blue-500 focus:bg-white'
                      : 'bg-black/40 border-white/10 text-slate-100 focus:border-blue-500'
                  }`}
                />
                <button
                  type="button"
                  id="btn-add-architecture-tag"
                  onClick={() => handleAddTag()}
                  disabled={!tagInput.trim()}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all flex items-center space-x-1 ${
                    tagInput.trim()
                      ? 'bg-blue-600 hover:bg-blue-500 text-white border-blue-500 shadow-sm'
                      : 'opacity-50 cursor-not-allowed bg-slate-700/30 border-white/5 text-slate-400'
                  }`}
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{tr('Adicionar', 'Add', 'Agregar')}</span>
                </button>
              </div>

              {/* Preset Tag Suggestions */}
              <div className="flex items-center space-x-1.5 flex-wrap gap-y-1">
                <span className={`text-[10px] font-medium mr-1 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                  {tr('Sugeridos:', 'Suggested:', 'Sugeridos:')}
                </span>
                {PRESET_TAGS.map((preset) => {
                  const isSelected = tags.some((t) => t.toLowerCase() === preset.toLowerCase());
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => (isSelected ? handleRemoveTag(preset) : handleAddTag(preset))}
                      className={`px-2 py-0.5 rounded-md text-[10px] font-medium border transition-all ${
                        isSelected
                          ? isLight
                            ? 'bg-blue-600 border-blue-600 text-white font-bold'
                            : 'bg-blue-500 border-blue-400 text-white font-bold'
                          : isLight
                          ? 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700'
                          : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300'
                      }`}
                    >
                      {isSelected ? `✓ ${preset}` : `+ ${preset}`}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Show on Canvas Toggle */}
            <div className={`pt-3 border-t flex items-center justify-between ${isLight ? 'border-slate-200' : 'border-white/10'}`}>
              <div className="flex items-center space-x-2">
                {showOnCanvas ? (
                  <Eye className="w-4 h-4 text-blue-500" />
                ) : (
                  <EyeOff className="w-4 h-4 text-slate-400" />
                )}
                <span className={`text-xs font-semibold ${isLight ? 'text-slate-800' : 'text-slate-300'}`}>
                  {tr('Exibir Carimbo no Canvas', 'Show Stamp on Canvas', 'Mostrar Sello en el Lienzo')}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowOnCanvas(!showOnCanvas)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  showOnCanvas ? 'bg-blue-600' : 'bg-slate-700'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    showOnCanvas ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Modal Actions */}
            <div className="pt-3 flex items-center justify-end space-x-2">
              <button
                type="button"
                onClick={onClose}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  isLight ? 'text-slate-600 hover:bg-slate-100' : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                {tr('Cancelar', 'Cancel', 'Cancelar')}
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-md flex items-center space-x-1.5 transition-all active:scale-95"
              >
                <Check className="w-3.5 h-3.5" />
                <span>{tr('Salvar Dados', 'Save Details', 'Guardar Datos')}</span>
              </button>
            </div>
          </form>
        ) : (
          /* TAB 2: VERSION HISTORY */
          <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto custom-scrollbar flex flex-col">
            {/* Toolbar: Search & Create Checkpoint */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={tr('Filtrar por data, título ou nota...', 'Filter by date, title, or note...', 'Filtrar por fecha, título o nota...')}
                  className={`w-full border rounded-xl pl-9 pr-3 py-2 text-xs outline-none transition-colors ${
                    isLight
                      ? 'bg-slate-50 border-slate-300 text-slate-900 focus:border-blue-500 focus:bg-white'
                      : 'bg-black/40 border-white/10 text-slate-100 focus:border-blue-500'
                  }`}
                />
              </div>

              <button
                id="btn-create-checkpoint"
                type="button"
                onClick={() => setIsCreatingCheckpoint(!isCreatingCheckpoint)}
                className="px-3 py-2 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white rounded-xl text-xs font-bold shadow-md flex items-center justify-center space-x-1.5 transition-all whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{tr('Ponto de Restauração', 'Restore Point', 'Punto de Restauración')}</span>
              </button>
            </div>

            {/* Create Checkpoint Form */}
            {isCreatingCheckpoint && (
              <form onSubmit={handleCreateCheckpoint} className={`p-3.5 rounded-xl border space-y-2.5 animate-in slide-in-from-top-2 duration-150 ${
                isLight ? 'bg-amber-50/70 border-amber-200' : 'bg-amber-950/20 border-amber-500/30'
              }`}>
                <div className="flex items-center space-x-1.5 text-xs font-bold text-amber-500">
                  <Bookmark className="w-4 h-4" />
                  <span>{tr('Criar Novo Ponto de Restauração (Snapshot)', 'Create New Restore Point (Snapshot)', 'Crear Nuevo Punto de Restauración (Snapshot)')}</span>
                </div>
                <input
                  type="text"
                  value={checkpointNote}
                  onChange={(e) => setCheckpointNote(e.target.value)}
                  placeholder={tr(
                    'Nome ou nota para este ponto (ex: Antes de refatorar banco)...',
                    'Name or note for this point (e.g. Before DB refactor)...',
                    'Nombre o nota para este punto (ej: Antes de refactorizar BD)...'
                  )}
                  className={`w-full border rounded-xl px-3 py-2 text-xs outline-none ${
                    isLight
                      ? 'bg-white border-amber-300 text-slate-900 focus:border-amber-500'
                      : 'bg-black/60 border-amber-500/40 text-slate-100 focus:border-amber-400'
                  }`}
                  autoFocus
                />
                <div className="flex items-center justify-end space-x-2">
                  <button
                    type="button"
                    onClick={() => setIsCreatingCheckpoint(false)}
                    className={`px-3 py-1.5 rounded-lg text-xs ${isLight ? 'text-slate-600 hover:bg-amber-100' : 'text-slate-300 hover:bg-white/10'}`}
                  >
                    {tr('Cancelar', 'Cancel', 'Cancelar')}
                  </button>
                  <button
                    type="submit"
                    className="px-3.5 py-1.5 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-xs font-bold shadow-sm"
                  >
                    {tr('Salvar Snapshot', 'Save Snapshot', 'Guardar Snapshot')}
                  </button>
                </div>
              </form>
            )}

            {/* Snapshots List */}
            {filteredSnapshots.length === 0 ? (
              <div className={`p-8 rounded-2xl border text-center space-y-3 my-2 ${
                isLight ? 'bg-slate-50 border-slate-200' : 'bg-black/20 border-white/10'
              }`}>
                <div className="w-10 h-10 mx-auto rounded-full bg-blue-500/10 text-blue-500 border border-blue-500/20 flex items-center justify-center">
                  <History className="w-5 h-5" />
                </div>
                <div>
                  <h4 className={`text-sm font-bold ${isLight ? 'text-slate-800' : 'text-white'}`}>
                    {searchTerm
                      ? tr('Nenhum snapshot encontrado', 'No snapshots found', 'No se encontraron snapshots')
                      : tr('Nenhum histórico registrado', 'No history recorded', 'Sin historial registrado')}
                  </h4>
                  <p className={`text-xs mt-1 max-w-sm mx-auto ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                    {tr(
                      'O sistema salva snapshots automaticamente a cada 30 segundos. Você também pode criar pontos de restauração manuais a qualquer momento.',
                      'The system automatically saves snapshots every 30 seconds. You can also create manual restore points at any time.',
                      'El sistema guarda snapshots automáticamente cada 30 segundos. También puedes crear puntos de restauración manuales en cualquier momento.'
                    )}
                  </p>
                </div>
                {!searchTerm && (
                  <button
                    type="button"
                    onClick={() => setIsCreatingCheckpoint(true)}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold shadow-md inline-flex items-center space-x-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{tr('Criar Primeiro Snapshot', 'Create First Snapshot', 'Crear Primer Snapshot')}</span>
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[11px] px-1 text-slate-400">
                  <span>
                    {tr(
                      `Exibindo ${filteredSnapshots.length} snapshot(s)`,
                      `Showing ${filteredSnapshots.length} snapshot(s)`,
                      `Mostrando ${filteredSnapshots.length} snapshot(s)`
                    )}
                  </span>
                  <button
                    type="button"
                    onClick={handleClearAllSnapshots}
                    className="hover:text-red-400 transition-colors flex items-center space-x-1"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>{tr('Limpar histórico', 'Clear history', 'Limpiar historial')}</span>
                  </button>
                </div>

                {filteredSnapshots.map((snap) => {
                  const isJustRestored = restoredId === snap.id;
                  const formattedDate = new Date(snap.updatedAt).toLocaleString(locale, {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit'
                  });

                  const providers =
                    Array.from(new Set(snap.diagram.nodes.map((n) => n.provider.toUpperCase()))).join(', ') ||
                    tr('Nenhum', 'None', 'Ninguno');

                  return (
                    <div
                      key={snap.id}
                      className={`p-3.5 rounded-2xl border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
                        isJustRestored
                          ? isLight
                            ? 'bg-emerald-50 border-emerald-400 shadow-sm ring-1 ring-emerald-400'
                            : 'bg-emerald-950/30 border-emerald-500/50 shadow-md ring-1 ring-emerald-500'
                          : isLight
                          ? 'bg-slate-50 border-slate-200 hover:bg-slate-100/80 hover:border-slate-300'
                          : 'bg-black/30 border-white/10 hover:bg-white/5 hover:border-white/20'
                      }`}
                    >
                      {/* Left Details */}
                      <div className="space-y-1.5 flex-1 min-w-0">
                        <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                          {getTriggerBadge(snap.triggerType)}
                          <span className={`text-xs font-bold truncate ${isLight ? 'text-slate-900' : 'text-white'}`}>
                            {snap.title || tr('Arquitetura Sem Título', 'Untitled Architecture', 'Arquitectura Sin Título')}
                          </span>
                        </div>

                        {snap.note && (
                          <p className={`text-xs italic ${isLight ? 'text-amber-800' : 'text-amber-300'}`}>
                            "{snap.note}"
                          </p>
                        )}

                        <div className={`flex items-center space-x-3 text-[11px] ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                          <span className="flex items-center space-x-1">
                            <Clock className="w-3 h-3 text-slate-400" />
                            <span>{formattedDate}</span>
                          </span>
                          <span>•</span>
                          <span>{snap.nodeCount} {tr('nós', 'nodes', 'nodos')} ({providers})</span>
                          <span>•</span>
                          <span>{snap.linkCount} {tr('conexões', 'links', 'conexiones')}</span>
                        </div>
                      </div>

                      {/* Right Action Buttons */}
                      <div className="flex items-center space-x-2 self-end sm:self-center">
                        <button
                          type="button"
                          onClick={() => handleRestoreSnapshot(snap)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 border transition-all ${
                            isJustRestored
                              ? 'bg-emerald-600 text-white border-emerald-500 shadow-md'
                              : isLight
                              ? 'bg-blue-50 hover:bg-blue-100 border-blue-300 text-blue-900'
                              : 'bg-blue-600/20 hover:bg-blue-600/30 border-blue-500/40 text-blue-300'
                          }`}
                          title={tr(
                            'Restaurar este diagrama exatamente como estava neste momento',
                            'Restore this diagram exactly as it was at this point in time',
                            'Restaurar este diagrama exactamente como estaba en este momento'
                          )}
                        >
                          <RotateCcw className={`w-3.5 h-3.5 ${isJustRestored ? 'animate-spin' : ''}`} />
                          <span>
                            {isJustRestored
                              ? tr('Restaurado!', 'Restored!', '¡Restaurado!')
                              : tr('Restaurar', 'Restore', 'Restaurar')}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={(e) => handleDeleteSnapshot(snap.id, e)}
                          className={`p-1.5 rounded-lg border transition-colors ${
                            isLight
                              ? 'text-slate-400 hover:text-red-600 hover:bg-red-50 border-slate-200'
                              : 'text-slate-400 hover:text-red-400 hover:bg-red-500/10 border-white/10'
                          }`}
                          title={tr('Excluir este snapshot', 'Delete this snapshot', 'Eliminar este snapshot')}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

