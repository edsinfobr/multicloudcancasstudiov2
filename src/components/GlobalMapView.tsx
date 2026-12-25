import React, { useMemo, useRef, useState } from 'react';
import { geoNaturalEarth1, geoPath, geoGraticule10 } from 'd3-geo';
import * as topojson from 'topojson-client';
import worldAtlas from 'world-atlas/countries-110m.json';
import { toPng } from 'html-to-image';
import {
  ArrowLeft,
  AlertTriangle,
  Download,
  Globe,
  Layers,
  MapPin,
  RefreshCw,
  Route,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import { DiagramState, CloudProvider } from '../types';
import {
  CLOUD_REGIONS_CATALOG,
  CloudRegionGeo,
  MappedRegionSite,
  PROVIDER_BRAND_COLOR,
  RegionSiteRole,
  calculateDistanceKm,
  estimateRttMs,
  extractGeoTopology,
  formatProviderShort
} from '../data/cloudRegions';
import { STARTER_TEMPLATES } from '../data/templates';
import { useLanguage } from '../i18n/LanguageContext';

interface GlobalMapViewProps {
  diagram: DiagramState;
  setDiagram: React.Dispatch<React.SetStateAction<DiagramState>>;
  onRecordHistory: () => void;
  theme?: 'dark' | 'light';
  onBackToCanvas: () => void;
}

type CameraPresetId = 'world' | 'brazil' | 'americas' | 'europe' | 'apac';
type DrStrategyId = 'active_active' | 'warm_standby' | 'pilot_light' | 'active_passive';

interface CameraState {
  scale: number;
  tx: number;
  ty: number;
}

const MAP_WIDTH = 1200;
const MAP_HEIGHT = 620;

const CAMERA_PRESET_CAMS: Record<CameraPresetId, CameraState> = {
  world: { scale: 1, tx: 0, ty: 0 },
  brazil: { scale: 3.1, tx: 460, ty: -435 },
  americas: { scale: 1.75, tx: 375, ty: -45 },
  europe: { scale: 2.8, tx: -115, ty: 385 },
  apac: { scale: 2.0, tx: -515, ty: 45 }
};

const QUICK_GEO_TEMPLATE_IDS = [
  'template_aws_global_active_active_dr',
  'template_azure_global_cosmos_dr',
  'template_gcp_global_spanner_dr',
  'template_oci_global_autonomous_dr',
  'template_mgc_datalake_dr',
  'template_huawei_latam_dr',
  'template_alibaba_global_gdn',
  'template_global_active_active_multicloud',
  'template_dr_transatlantic_active_passive'
];

export const GlobalMapView: React.FC<GlobalMapViewProps> = ({
  diagram,
  setDiagram,
  onRecordHistory,
  theme = 'dark',
  onBackToCanvas
}) => {
  const isLight = theme === 'light';
  const { language, locale, tr } = useLanguage();
  const mapExportRef = useRef<HTMLDivElement>(null);

  const cameraPresets = useMemo<Record<CameraPresetId, { label: string; cam: CameraState }>>(
    () => ({
      world: { label: tr('Mundo', 'World', 'Mundo'), cam: CAMERA_PRESET_CAMS.world },
      brazil: { label: tr('Brasil', 'Brazil', 'Brasil'), cam: CAMERA_PRESET_CAMS.brazil },
      americas: { label: tr('Américas', 'Americas', 'Américas'), cam: CAMERA_PRESET_CAMS.americas },
      europe: { label: tr('Europa', 'Europe', 'Europa'), cam: CAMERA_PRESET_CAMS.europe },
      apac: { label: tr('Ásia-Pacífico', 'Asia-Pacific', 'Asia-Pacífico'), cam: CAMERA_PRESET_CAMS.apac }
    }),
    [language]
  );

  const drStrategies = useMemo<
    Record<DrStrategyId, { label: string; rto: string; rpo: string; summary: string }>
  >(
    () => ({
      active_active: {
        label: tr('Ativo-Ativo Multi-Região', 'Multi-Region Active-Active', 'Activo-Activo Multi-Región'),
        rto: '< 1 min',
        rpo: tr('Quase Zero (< 1s)', 'Near-Zero (< 1s)', 'Casi Cero (< 1s)'),
        summary: tr(
          'Tráfego balanceado globalmente com failover automático instantâneo via DNS Anycast.',
          'Globally load-balanced traffic with instant automatic failover via Anycast DNS.',
          'Tráfico balanceado globalmente con failover automático instantáneo vía DNS Anycast.'
        )
      },
      warm_standby: {
        label: 'Warm Standby',
        rto: '5 – 15 min',
        rpo: '< 1 min',
        summary: tr(
          'Versão reduzida em execução contínua na região DR, escalada sob demanda em falha.',
          'Scaled-down version continuously running in the DR region, scaled on demand during an outage.',
          'Versión reducida en ejecución continua en la región DR, escalada bajo demanda ante fallos.'
        )
      },
      pilot_light: {
        label: 'Pilot Light',
        rto: '15 – 45 min',
        rpo: '1 – 5 min',
        summary: tr(
          'Banco de dados replicado continuamente; camada de computação provisionada no failover.',
          'Database continuously replicated; compute tier provisioned upon failover.',
          'Base de datos replicada continuamente; capa de cómputo aprovisionada en el failover.'
        )
      },
      active_passive: {
        label: tr('Ativo-Passivo (Backup/DR)', 'Active-Passive (Backup/DR)', 'Activo-Pasivo (Backup/DR)'),
        rto: tr('1 – 4 horas', '1 – 4 hours', '1 – 4 horas'),
        rpo: '15 – 60 min',
        summary: tr(
          'Snapshots e replicação assíncrona cross-region com ativação planejada de contingência.',
          'Snapshots and cross-region async replication with planned contingency activation.',
          'Snapshots y replicación asíncrona entre regiones con activación planificada de contingencia.'
        )
      }
    }),
    [language]
  );

  const roleLabels = useMemo<Record<RegionSiteRole, string>>(
    () => ({
      primary: tr('Primária', 'Primary', 'Primaria'),
      dr_standby: 'DR Standby',
      active_active: tr('Ativo-Ativo', 'Active-Active', 'Activo-Activo'),
      edge: 'Global Edge'
    }),
    [language]
  );

  const [camera, setCamera] = useState<CameraState>(CAMERA_PRESET_CAMS.world);
  const [activePreset, setActivePreset] = useState<CameraPresetId>('world');
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number; tx: number; ty: number } | null>(null);

  const [roleOverrides, setRoleOverrides] = useState<Record<string, RegionSiteRole>>({});
  const [selectedSiteKey, setSelectedSiteKey] = useState<string | null>(null);
  const [hoveredArcId, setHoveredArcId] = useState<string | null>(null);
  const [hoveredCatalogCode, setHoveredCatalogCode] = useState<string | null>(null);

  const [showGlobalCoverage, setShowGlobalCoverage] = useState(false);
  const [coverageProviderFilter, setCoverageProviderFilter] = useState<CloudProvider | 'all'>('all');

  const [drStrategy, setDrStrategy] = useState<DrStrategyId>('warm_standby');
  const [failedSiteKey, setFailedSiteKey] = useState<string | null>(null);
  const [isExportingPng, setIsExportingPng] = useState(false);

  // Extract topology from current diagram
  const topology = useMemo(
    () => extractGeoTopology(diagram, roleOverrides),
    [diagram, roleOverrides]
  );

  // Build static D3 Natural Earth projection & world paths once
  const geoData = useMemo(() => {
    const projection = geoNaturalEarth1().fitExtent(
      [
        [24, 24],
        [MAP_WIDTH - 24, MAP_HEIGHT - 24]
      ],
      { type: 'Sphere' }
    );
    const pathGen = geoPath(projection);
    const atlas = worldAtlas as unknown as {
      type: 'Topology';
      objects: { countries: any };
    };
    const countriesFeature = topojson.feature(atlas as any, atlas.objects.countries) as any;
    const countryBorders = topojson.mesh(
      atlas as any,
      atlas.objects.countries,
      (a: any, b: any) => a !== b
    );
    const graticulePath = pathGen(geoGraticule10()) || '';
    const spherePath = pathGen({ type: 'Sphere' }) || '';
    const landPath = pathGen(countriesFeature) || '';
    const bordersPath = pathGen(countryBorders as any) || '';

    return {
      projection,
      graticulePath,
      spherePath,
      landPath,
      bordersPath
    };
  }, []);

  // Compute de-duplicated 2D map positions for each active site
  const projectedSites = useMemo(() => {
    const raw = topology.sites.map((site) => {
      const coords = geoData.projection([site.region.lon, site.region.lat]) || [MAP_WIDTH / 2, MAP_HEIGHT / 2];
      return { site, baseX: coords[0], baseY: coords[1], x: coords[0], y: coords[1] };
    });

    // Separate overlapping markers (e.g., multiple clouds in São Paulo or Ashburn)
    const buckets: typeof raw[] = [];
    for (const item of raw) {
      const cluster = buckets.find((b) =>
        b.some((other) => Math.hypot(other.baseX - item.baseX, other.baseY - item.baseY) < 20)
      );
      if (cluster) {
        cluster.push(item);
      } else {
        buckets.push([item]);
      }
    }

    for (const cluster of buckets) {
      if (cluster.length <= 1) continue;
      const radius = 16 + cluster.length * 2;
      cluster.forEach((item, idx) => {
        const angle = (idx / cluster.length) * Math.PI * 2 - Math.PI / 2;
        item.x = item.baseX + Math.cos(angle) * radius;
        item.y = item.baseY + Math.sin(angle) * radius;
      });
    }

    const byKey = new Map<string, (typeof raw)[number]>();
    raw.forEach((p) => byKey.set(p.site.key, p));
    return { list: raw, byKey };
  }, [topology.sites, geoData]);

  // Determine active DR failover state
  const failoverInfo = useMemo(() => {
    if (!failedSiteKey) return null;
    const failedSite = topology.sites.find((s) => s.key === failedSiteKey);
    if (!failedSite) return null;

    const candidates = topology.sites.filter(
      (s) => s.key !== failedSiteKey && s.role !== 'edge'
    );
    // Prioritize explicit DR Standby, then active_active, then any other healthy region
    const promotedSite =
      candidates.find((s) => s.role === 'dr_standby') ||
      candidates.find((s) => s.role === 'active_active') ||
      candidates[0] ||
      null;

    // Build rerouted arcs from edges or neighbors to promoted DR site
    const reroutedArcs: Array<{
      id: string;
      fromKey: string;
      toKey: string;
      distanceKm: number;
      latencyMs: number;
      latencyDeltaMs: number;
    }> = [];

    if (promotedSite) {
      const incomingToFailed = topology.arcs.filter((a) => a.toSiteKey === failedSiteKey);
      if (incomingToFailed.length > 0) {
        for (const arc of incomingToFailed) {
          if (arc.fromSiteKey === promotedSite.key) continue;
          const dist = calculateDistanceKm(
            arc.fromSite.region.lat,
            arc.fromSite.region.lon,
            promotedSite.region.lat,
            promotedSite.region.lon
          );
          const newLat = estimateRttMs(dist);
          reroutedArcs.push({
            id: `reroute_${arc.fromSiteKey}_${promotedSite.key}`,
            fromKey: arc.fromSiteKey,
            toKey: promotedSite.key,
            distanceKm: dist,
            latencyMs: newLat,
            latencyDeltaMs: newLat - arc.latencyMs
          });
        }
      } else {
        const dist = calculateDistanceKm(
          failedSite.region.lat,
          failedSite.region.lon,
          promotedSite.region.lat,
          promotedSite.region.lon
        );
        reroutedArcs.push({
          id: `reroute_direct_${failedSite.key}_${promotedSite.key}`,
          fromKey: failedSite.key,
          toKey: promotedSite.key,
          distanceKm: dist,
          latencyMs: estimateRttMs(dist),
          latencyDeltaMs: estimateRttMs(dist)
        });
      }
    }

    const avgDeltaMs =
      reroutedArcs.length > 0
        ? Math.round(reroutedArcs.reduce((acc, r) => acc + r.latencyDeltaMs, 0) / reroutedArcs.length)
        : 0;

    return {
      failedSite,
      promotedSite,
      reroutedArcs,
      impactedNodesCount: failedSite.nodes.length,
      avgDeltaMs
    };
  }, [failedSiteKey, topology]);

  const selectedSite: MappedRegionSite | null = useMemo(() => {
    if (selectedSiteKey) {
      const found = topology.sites.find((s) => s.key === selectedSiteKey);
      if (found) return found;
    }
    return topology.sites[0] || null;
  }, [selectedSiteKey, topology.sites]);

  // Quick geo templates from STARTER_TEMPLATES
  const quickGeoTemplates = useMemo(
    () =>
      QUICK_GEO_TEMPLATE_IDS.map((id) => STARTER_TEMPLATES.find((t) => t.id === id)).filter(
        (t): t is DiagramState => Boolean(t)
      ),
    []
  );

  // Filtered global coverage dots
  const catalogMarkers = useMemo(() => {
    if (!showGlobalCoverage) return [];
    const activeCodes = new Set(topology.sites.map((s) => `${s.provider}:${s.region.code}`));
    return CLOUD_REGIONS_CATALOG.filter((r) => {
      if (r.provider === 'generic' || r.provider === 'onprem') return false;
      if (coverageProviderFilter !== 'all' && r.provider !== coverageProviderFilter) return false;
      if (activeCodes.has(`${r.provider}:${r.code}`)) return false;
      return true;
    }).map((region) => {
      const coords = geoData.projection([region.lon, region.lat]) || [0, 0];
      return { region, x: coords[0], y: coords[1] };
    });
  }, [showGlobalCoverage, coverageProviderFilter, topology.sites, geoData]);

  // Handlers
  const applyPreset = (id: CameraPresetId) => {
    setActivePreset(id);
    setCamera(CAMERA_PRESET_CAMS[id]);
  };

  const handleZoomBy = (factor: number) => {
    setActivePreset('world');
    setCamera((prev) => {
      const nextScale = Math.min(5, Math.max(0.95, Number((prev.scale * factor).toFixed(2))));
      return { ...prev, scale: nextScale };
    });
  };

  const handleWheel = (e: React.WheelEvent<SVGSVGElement>) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.15 : 0.87;
    handleZoomBy(factor);
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if ((e.target as HTMLElement).closest('[data-map-interactive="true"]')) return;
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      tx: camera.tx,
      ty: camera.ty
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setCamera((prev) => ({
      ...prev,
      tx: dragStartRef.current!.tx + dx,
      ty: dragStartRef.current!.ty + dy
    }));
  };

  const handlePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    dragStartRef.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }
  };

  const handleAssignNodeRegion = (nodeId: string, newRegionCode: string) => {
    const regionObj = CLOUD_REGIONS_CATALOG.find((r) => r.code === newRegionCode);
    if (!regionObj) return;
    onRecordHistory();
    setDiagram((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      nodes: prev.nodes.map((n) =>
        n.id === nodeId
          ? {
              ...n,
              specs: {
                ...n.specs,
                region: regionObj.code
              }
            }
          : n
      )
    }));
  };

  const handleLoadQuickTemplate = (template: DiagramState) => {
    onRecordHistory();
    setFailedSiteKey(null);
    setRoleOverrides({});
    setSelectedSiteKey(null);
    setDiagram({
      ...JSON.parse(JSON.stringify(template)),
      id: `diag_${Date.now()}`,
      updatedAt: new Date().toISOString()
    });
    if (template.id === 'template_mgc_datalake_dr') {
      applyPreset('brazil');
      setDrStrategy('warm_standby');
    } else if (template.id === 'template_global_active_active_multicloud') {
      applyPreset('world');
      setDrStrategy('active_active');
    } else {
      applyPreset('world');
      setDrStrategy('warm_standby');
    }
  };

  const handleExportMapPng = async () => {
    if (!mapExportRef.current || isExportingPng) return;
    setIsExportingPng(true);
    try {
      const dataUrl = await toPng(mapExportRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: isLight ? '#EDF3F9' : '#090D16'
      });
      const link = document.createElement('a');
      link.download = `${(diagram.title || 'mapa-global-dr').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-mapa-global.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Erro ao exportar mapa global:', err);
    } finally {
      setIsExportingPng(false);
    }
  };

  // Helper to build elevated quadratic arc between two projected SVG points
  const buildArcPath = (x1: number, y1: number, x2: number, y2: number, liftFactor = 0.22) => {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const lift = Math.min(130, Math.max(24, dist * liftFactor));
    const cx = mx;
    const cy = my - lift;
    return {
      d: `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`,
      labelX: (x1 + 2 * cx + x2) / 4,
      labelY: (y1 + 2 * cy + y2) / 4
    };
  };

  // Group regions by provider for node region reassignment select
  const regionsByProvider = useMemo(() => {
    const groups: Record<string, CloudRegionGeo[]> = {};
    for (const r of CLOUD_REGIONS_CATALOG) {
      const label = formatProviderShort(r.provider);
      if (!groups[label]) groups[label] = [];
      groups[label].push(r);
    }
    return groups;
  }, []);

  const primarySimCandidates = topology.sites.filter((s) => s.role !== 'edge');
  const effectiveSimTargetKey =
    failedSiteKey ||
    selectedSite?.key ||
    primarySimCandidates[0]?.key ||
    '';

  const activeDrProfile = drStrategies[drStrategy];

  const localizedStrategyLabel = useMemo(() => {
    if (topology.sites.some((s) => s.role === 'active_active')) {
      return topology.isMultiCloud
        ? tr('Multi-Cloud Ativo-Ativo', 'Multi-Cloud Active-Active', 'Multi-Cloud Activo-Activo')
        : tr('Global Ativo-Ativo', 'Global Active-Active', 'Global Activo-Activo');
    }
    if (topology.hasDrTopology) {
      return topology.isMultiCloud
        ? tr('Multi-Cloud DR (Ativo-Passivo)', 'Multi-Cloud DR (Active-Passive)', 'Multi-Cloud DR (Activo-Pasivo)')
        : tr('Multi-Região DR (Ativo-Passivo)', 'Multi-Region DR (Active-Passive)', 'Multi-Región DR (Activo-Pasivo)');
    }
    if (topology.isMultiCloud) {
      return tr('Arquitetura Multi-Cloud', 'Multi-Cloud Architecture', 'Arquitectura Multi-Cloud');
    }
    if (topology.isMultiRegion) {
      return tr('Multi-Região Global', 'Global Multi-Region', 'Multi-Región Global');
    }
    return tr('Região Única', 'Single Region', 'Región Única');
  }, [topology, language]);

  return (
    <div
      className={`flex flex-1 h-full w-full overflow-hidden ${
        isLight ? 'bg-[#F8FAFC] text-slate-900' : 'bg-[#0B0E14] text-slate-100'
      }`}
    >
      {/* ========================================== */}
      {/* LEFT / MAIN INTERACTIVE WORLD MAP STAGE    */}
      {/* ========================================== */}
      <div className="relative flex-1 flex flex-col overflow-hidden">
        {/* Top Floating Toolbar */}
        <div
          className={`flex items-center justify-between gap-3 px-4 py-2.5 border-b z-20 shrink-0 ${
            isLight
              ? 'bg-white/95 border-slate-200 text-slate-900'
              : 'bg-[#121620]/95 border-white/10 text-slate-100'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={onBackToCanvas}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-semibold border transition-colors shrink-0 ${
                isLight
                  ? 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
                  : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-200'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{tr('Voltar ao Canvas', 'Back to Canvas', 'Volver al Lienzo')}</span>
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <Globe className={`w-4 h-4 shrink-0 ${isLight ? 'text-[#0077B6]' : 'text-[#48CAE4]'}`} />
                <h2 className="text-sm font-semibold tracking-tight truncate">
                  {tr('Mapa Global & Disaster Recovery', 'Global Map & Disaster Recovery', 'Mapa Global y Recuperación ante Desastres')}
                </h2>
              </div>
              <div
                className={`text-[11px] truncate ${
                  isLight ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                {localizedStrategyLabel} ·{' '}
                <span className="font-mono tabular-nums">{topology.sites.length}</span>{' '}
                {topology.sites.length === 1
                  ? tr('região', 'region', 'región')
                  : tr('regiões', 'regions', 'regiones')}{' '}
                · <span className="font-mono tabular-nums">{topology.arcs.length}</span>{' '}
                {topology.arcs.length === 1
                  ? tr('rota inter-região', 'inter-region route', 'ruta inter-región')
                  : tr('rotas inter-região', 'inter-region routes', 'rutas inter-región')}
              </div>
            </div>
          </div>

          {/* Camera Presets & Map Actions */}
          <div className="flex items-center gap-2 shrink-0 flex-wrap justify-end">
            <div
              className={`hidden xl:flex items-center rounded-md border p-0.5 ${
                isLight ? 'bg-slate-50 border-slate-200' : 'bg-[#0B0E14] border-white/10'
              }`}
            >
              {(Object.keys(cameraPresets) as CameraPresetId[]).map((presetId) => {
                const isSelected = activePreset === presetId;
                return (
                  <button
                    key={presetId}
                    onClick={() => applyPreset(presetId)}
                    className={`px-2 py-1 rounded text-[11px] font-medium transition-colors ${
                      isSelected
                        ? isLight
                          ? 'bg-slate-900 text-white'
                          : 'bg-white text-slate-950'
                        : isLight
                        ? 'text-slate-600 hover:text-slate-900'
                        : 'text-slate-400 hover:text-slate-100'
                    }`}
                  >
                    {cameraPresets[presetId].label}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setShowGlobalCoverage((v) => !v)}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                showGlobalCoverage
                  ? isLight
                    ? 'bg-sky-50 border-sky-300 text-sky-900'
                    : 'bg-sky-500/15 border-sky-400/40 text-sky-300'
                  : isLight
                  ? 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                  : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300'
              }`}
              title={tr(
                'Exibir todas as regiões globais disponíveis de AWS, Azure, GCP, OCI, MGC, Huawei e Alibaba',
                'Show all available global regions for AWS, Azure, GCP, OCI, MGC, Huawei, and Alibaba',
                'Mostrar todas las regiones globales disponibles de AWS, Azure, GCP, OCI, MGC, Huawei y Alibaba'
              )}
            >
              <Layers className="w-3.5 h-3.5" />
              <span className="hidden md:inline">{tr('Cobertura Global', 'Global Coverage', 'Cobertura Global')}</span>
            </button>

            <div
              className={`flex items-center rounded-md border ${
                isLight ? 'bg-white border-slate-200' : 'bg-white/5 border-white/10'
              }`}
            >
              <button
                onClick={() => handleZoomBy(0.8)}
                className={`p-1.5 transition-colors ${
                  isLight ? 'hover:bg-slate-100 text-slate-700' : 'hover:bg-white/10 text-slate-300'
                }`}
                title={tr('Reduzir Zoom', 'Zoom Out', 'Alejar')}
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => applyPreset('world')}
                className={`px-1.5 text-[11px] font-mono tabular-nums border-x ${
                  isLight
                    ? 'border-slate-200 text-slate-600 hover:bg-slate-100'
                    : 'border-white/10 text-slate-300 hover:bg-white/10'
                }`}
                title={tr('Resetar Visão Global', 'Reset Global View', 'Restablecer Vista Global')}
              >
                {Math.round(camera.scale * 100)}%
              </button>
              <button
                onClick={() => handleZoomBy(1.25)}
                className={`p-1.5 transition-colors ${
                  isLight ? 'hover:bg-slate-100 text-slate-700' : 'hover:bg-white/10 text-slate-300'
                }`}
                title={tr('Aumentar Zoom', 'Zoom In', 'Acercar')}
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              onClick={handleExportMapPng}
              disabled={isExportingPng}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                isLight
                  ? 'bg-[#0077B6] hover:bg-[#023E8A] text-white'
                  : 'bg-[#0096C7] hover:bg-[#00B4D8] text-slate-950'
              }`}
              title={tr(
                'Exportar mapa de arquitetura global em PNG de alta resolução',
                'Export global architecture map as high-resolution PNG',
                'Exportar mapa de arquitectura global en PNG de alta resolución'
              )}
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {isExportingPng ? tr('Exportando...', 'Exporting...', 'Exportando...') : 'PNG'}
              </span>
            </button>
          </div>
        </div>

        {/* Failover Active Status Banner */}
        {failoverInfo && (
          <div
            className={`flex items-center justify-between gap-4 px-4 py-2 border-b text-xs shrink-0 ${
              isLight
                ? 'bg-amber-50 border-amber-200 text-amber-950'
                : 'bg-amber-950/40 border-amber-500/30 text-amber-200'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
              <div className="truncate">
                <span className="font-semibold">
                  {tr('SIMULAÇÃO DE FALHA ATIVA:', 'ACTIVE OUTAGE SIMULATION:', 'SIMULACIÓN DE FALLO ACTIVA:')}
                </span>{' '}
                <span>
                  {tr('Região', 'Region', 'Región')} <strong>{failoverInfo.failedSite.region.code}</strong>{' '}
                  {tr('indisponível', 'unavailable', 'no disponible')} (
                  <span className="font-mono tabular-nums">{failoverInfo.impactedNodesCount}</span>{' '}
                  {tr('recursos afetados', 'affected resources', 'recursos afectados')}).{' '}
                </span>
                {failoverInfo.promotedSite ? (
                  <span>
                    {tr('Tráfego redirecionado para', 'Traffic rerouted to', 'Tráfico redirigido a')}{' '}
                    <strong className="text-emerald-600 dark:text-emerald-400">
                      {failoverInfo.promotedSite.region.code} ({failoverInfo.promotedSite.region.city})
                    </strong>{' '}
                    · RTO <span className="font-mono">{activeDrProfile.rto}</span> · RPO{' '}
                    <span className="font-mono">{activeDrProfile.rpo}</span>
                    {failoverInfo.avgDeltaMs !== 0 && (
                      <>
                        {' '}
                        · {tr('Latência', 'Latency', 'Latencia')}{' '}
                        <span className="font-mono tabular-nums">
                          {failoverInfo.avgDeltaMs > 0 ? `+${failoverInfo.avgDeltaMs}` : failoverInfo.avgDeltaMs} ms
                        </span>
                      </>
                    )}
                  </span>
                ) : (
                  <span className="text-rose-600 dark:text-rose-400 font-semibold">
                    {tr(
                      'Nenhuma região secundária de contingência detectada (Ponto Único de Falha!).',
                      'No secondary contingency region detected (Single Point of Failure!).',
                      'No se detectó ninguna región secundaria de contingencia (¡Punto Único de Fallo!).'
                    )}
                  </span>
                )}
              </div>
            </div>
            <button
              onClick={() => setFailedSiteKey(null)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-semibold shrink-0 border transition-colors ${
                isLight
                  ? 'bg-white hover:bg-amber-100 border-amber-300 text-amber-950'
                  : 'bg-amber-500/20 hover:bg-amber-500/30 border-amber-400/40 text-amber-100'
              }`}
            >
              <RefreshCw className="w-3 h-3" />
              <span>{tr('Restaurar Operação', 'Restore Operation', 'Restaurar Operación')}</span>
            </button>
          </div>
        )}

        {/* Map SVG Canvas Area */}
        <div
          ref={mapExportRef}
          className={`relative flex-1 overflow-hidden select-none ${
            isLight ? 'bg-[#E6EFF8]' : 'bg-[#080C15]'
          }`}
        >
          {/* Optional Global Coverage Provider Filter Bar */}
          {showGlobalCoverage && (
            <div
              className={`absolute top-3 left-4 z-10 flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-[11px] backdrop-blur-md ${
                isLight
                  ? 'bg-white/90 border-slate-200 text-slate-700'
                  : 'bg-[#121620]/90 border-white/10 text-slate-300'
              }`}
            >
              <span className="font-semibold mr-1">{tr('Provedores:', 'Providers:', 'Proveedores:')}</span>
              {(['all', 'aws', 'azure', 'gcp', 'oci', 'magalu', 'huawei', 'alibaba'] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => setCoverageProviderFilter(p)}
                  className={`px-2 py-0.5 rounded font-medium transition-colors ${
                    coverageProviderFilter === p
                      ? isLight
                        ? 'bg-slate-900 text-white'
                        : 'bg-white text-slate-950'
                      : isLight
                      ? 'hover:bg-slate-100 text-slate-600'
                      : 'hover:bg-white/10 text-slate-400'
                  }`}
                >
                  {p === 'all' ? tr('Todos', 'All', 'Todos') : formatProviderShort(p)}
                </button>
              ))}
            </div>
          )}

          {/* Export Watermark Header (visible cleanly when exported too) */}
          <div className="absolute top-3 right-4 z-10 pointer-events-none text-right">
            <div
              className={`text-[11px] font-semibold ${
                isLight ? 'text-slate-700/80' : 'text-slate-300/80'
              }`}
            >
              {diagram.title}
            </div>
            <div
              className={`text-[10px] font-mono ${
                isLight ? 'text-slate-500' : 'text-slate-500'
              }`}
            >
              {localizedStrategyLabel}
            </div>
          </div>

          <svg
            viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
            className={`w-full h-full ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
            onWheel={handleWheel}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
          >
            <defs>
              <style>{`
                @keyframes mgcMapDashFlow {
                  to { stroke-dashoffset: -28; }
                }
                .map-arc-flow {
                  animation: mgcMapDashFlow 1.6s linear infinite;
                }
              `}</style>
              <marker
                id="arrow-active"
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0EA5E9" />
              </marker>
              <marker
                id="arrow-dr"
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#F59E0B" />
              </marker>
              <marker
                id="arrow-failover"
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#10B981" />
              </marker>
            </defs>

            <g
              style={{
                transform: `translate(${MAP_WIDTH / 2 + camera.tx}px, ${MAP_HEIGHT / 2 + camera.ty}px) scale(${camera.scale}) translate(${-MAP_WIDTH / 2}px, ${-MAP_HEIGHT / 2}px)`,
                transition: isDragging ? 'none' : 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)'
              }}
            >
              {/* Ocean Sphere */}
              <path
                d={geoData.spherePath}
                fill={isLight ? '#DDEAF6' : '#0B1220'}
                stroke={isLight ? '#BDD1E5' : '#1E293B'}
                strokeWidth={1 / camera.scale}
              />

              {/* Latitude / Longitude Graticule */}
              <path
                d={geoData.graticulePath}
                fill="none"
                stroke={isLight ? '#94A3B8' : '#334155'}
                strokeOpacity={isLight ? 0.25 : 0.18}
                strokeWidth={0.6 / camera.scale}
              />

              {/* Continents & Countries */}
              <path
                d={geoData.landPath}
                fill={isLight ? '#FFFFFF' : '#161E2E'}
                stroke={isLight ? '#CBD5E1' : '#263349'}
                strokeWidth={0.75 / camera.scale}
              />

              {/* Crisp Country Borders */}
              <path
                d={geoData.bordersPath}
                fill="none"
                stroke={isLight ? '#CBD5E1' : '#263349'}
                strokeWidth={0.55 / camera.scale}
              />

              {/* Optional Global Provider Region Coverage Overlay */}
              {catalogMarkers.map(({ region, x, y }) => {
                const color = PROVIDER_BRAND_COLOR[region.provider] || '#64748B';
                const isHovered = hoveredCatalogCode === `${region.provider}:${region.code}`;
                return (
                  <g
                    key={`cat_${region.provider}_${region.code}`}
                    transform={`translate(${x}, ${y})`}
                    data-map-interactive="true"
                    onMouseEnter={() => setHoveredCatalogCode(`${region.provider}:${region.code}`)}
                    onMouseLeave={() => setHoveredCatalogCode(null)}
                    className="cursor-pointer"
                  >
                    <circle
                      r={(isHovered ? 5 : 3) / camera.scale}
                      fill={color}
                      fillOpacity={isHovered ? 0.95 : 0.45}
                      stroke={isLight ? '#FFFFFF' : '#0B0E14'}
                      strokeWidth={0.8 / camera.scale}
                    />
                    {isHovered && (
                      <g transform={`translate(0, ${-10 / camera.scale})`}>
                        <rect
                          x={-68 / camera.scale}
                          y={-18 / camera.scale}
                          width={136 / camera.scale}
                          height={18 / camera.scale}
                          rx={4 / camera.scale}
                          fill={isLight ? '#0F172A' : '#F8FAFC'}
                        />
                        <text
                          textAnchor="middle"
                          y={-6 / camera.scale}
                          fill={isLight ? '#F8FAFC' : '#0F172A'}
                          fontSize={9 / camera.scale}
                          fontWeight={600}
                          fontFamily="ui-monospace, SFMono-Regular, monospace"
                        >
                          {formatProviderShort(region.provider)} · {region.code}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Inter-Region Geodesic Arcs */}
              {topology.arcs.map((arc) => {
                const fromPos = projectedSites.byKey.get(arc.fromSiteKey);
                const toPos = projectedSites.byKey.get(arc.toSiteKey);
                if (!fromPos || !toPos) return null;

                const isImpactedByOutage =
                  failedSiteKey === arc.fromSiteKey || failedSiteKey === arc.toSiteKey;
                const isHovered = hoveredArcId === arc.id;
                const { d, labelX, labelY } = buildArcPath(fromPos.x, fromPos.y, toPos.x, toPos.y);

                const strokeColor = isImpactedByOutage
                  ? '#EF4444'
                  : arc.isDrReplication
                  ? '#F59E0B'
                  : '#0EA5E9';

                return (
                  <g
                    key={arc.id}
                    data-map-interactive="true"
                    onMouseEnter={() => setHoveredArcId(arc.id)}
                    onMouseLeave={() => setHoveredArcId(null)}
                    className="cursor-pointer"
                  >
                    {/* Wide invisible hit target */}
                    <path d={d} fill="none" stroke="transparent" strokeWidth={14 / camera.scale} />
                    {/* Visible arc */}
                    <path
                      d={d}
                      fill="none"
                      stroke={strokeColor}
                      strokeOpacity={isImpactedByOutage ? 0.35 : isHovered ? 1 : 0.85}
                      strokeWidth={(isHovered ? 2.8 : 2) / camera.scale}
                      strokeDasharray={
                        isImpactedByOutage
                          ? `${4 / camera.scale} ${5 / camera.scale}`
                          : arc.isDrReplication
                          ? `${7 / camera.scale} ${5 / camera.scale}`
                          : undefined
                      }
                      className={!isImpactedByOutage && arc.isDrReplication ? 'map-arc-flow' : undefined}
                      markerEnd={
                        isImpactedByOutage
                          ? undefined
                          : arc.isDrReplication
                          ? 'url(#arrow-dr)'
                          : 'url(#arrow-active)'
                      }
                    />

                    {/* Midpoint RTT / Distance Tag (always shown on hover or when <= 5 arcs) */}
                    {(isHovered || topology.arcs.length <= 5) && !isImpactedByOutage && (
                      <g transform={`translate(${labelX}, ${labelY})`}>
                        <rect
                          x={-40 / camera.scale}
                          y={-9 / camera.scale}
                          width={80 / camera.scale}
                          height={17 / camera.scale}
                          rx={4 / camera.scale}
                          fill={isLight ? '#FFFFFF' : '#121620'}
                          fillOpacity={0.94}
                          stroke={strokeColor}
                          strokeOpacity={0.55}
                          strokeWidth={0.9 / camera.scale}
                        />
                        <text
                          textAnchor="middle"
                          y={3 / camera.scale}
                          fill={isLight ? '#0F172A' : '#E2E8F0'}
                          fontSize={8.5 / camera.scale}
                          fontWeight={600}
                          fontFamily="ui-monospace, SFMono-Regular, monospace"
                        >
                          {arc.latencyMs}ms · {arc.distanceKm.toLocaleString(locale)}km
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Simulated DR Failover Rerouted Arcs */}
              {failoverInfo?.reroutedArcs.map((reroute) => {
                const fromPos = projectedSites.byKey.get(reroute.fromKey);
                const toPos = projectedSites.byKey.get(reroute.toKey);
                if (!fromPos || !toPos) return null;
                const { d, labelX, labelY } = buildArcPath(
                  fromPos.x,
                  fromPos.y,
                  toPos.x,
                  toPos.y,
                  0.32
                );
                return (
                  <g key={reroute.id}>
                    <path
                      d={d}
                      fill="none"
                      stroke="#10B981"
                      strokeWidth={2.8 / camera.scale}
                      strokeDasharray={`${8 / camera.scale} ${4 / camera.scale}`}
                      className="map-arc-flow"
                      markerEnd="url(#arrow-failover)"
                    />
                    <g transform={`translate(${labelX}, ${labelY})`}>
                      <rect
                        x={-54 / camera.scale}
                        y={-10 / camera.scale}
                        width={108 / camera.scale}
                        height={18 / camera.scale}
                        rx={4 / camera.scale}
                        fill="#065F46"
                        stroke="#34D399"
                        strokeWidth={1 / camera.scale}
                      />
                      <text
                        textAnchor="middle"
                        y={2.5 / camera.scale}
                        fill="#ECFDF5"
                        fontSize={8.5 / camera.scale}
                        fontWeight={700}
                        fontFamily="ui-monospace, SFMono-Regular, monospace"
                      >
                        FAILOVER · {reroute.latencyMs}ms
                      </text>
                    </g>
                  </g>
                );
              })}

              {/* Active Cloud Region Pins */}
              {projectedSites.list.map(({ site, x, y }) => {
                const isSelected = selectedSite?.key === site.key;
                const isFailed = failedSiteKey === site.key;
                const isPromoted = failoverInfo?.promotedSite?.key === site.key;
                const brandColor = PROVIDER_BRAND_COLOR[site.provider] || '#6366F1';

                const pinRingColor = isFailed
                  ? '#EF4444'
                  : isPromoted
                  ? '#10B981'
                  : site.role === 'dr_standby'
                  ? '#F59E0B'
                  : site.role === 'edge'
                  ? '#6366F1'
                  : brandColor;

                const statusTag = isFailed
                  ? tr('FALHA', 'OUTAGE', 'CAÍDA')
                  : isPromoted
                  ? tr('DR ATIVO', 'DR ACTIVE', 'DR ACTIVO')
                  : site.role === 'dr_standby'
                  ? 'STANDBY'
                  : site.role === 'active_active'
                  ? tr('ATIVO', 'ACTIVE', 'ACTIVO')
                  : site.role === 'edge'
                  ? 'EDGE'
                  : tr('PRIMÁRIA', 'PRIMARY', 'PRIMARIA');

                const s = 1 / camera.scale;

                return (
                  <g
                    key={site.key}
                    transform={`translate(${x}, ${y})`}
                    data-map-interactive="true"
                    onClick={() => setSelectedSiteKey(site.key)}
                    className="cursor-pointer"
                  >
                    {/* Outer halo for selected, failed, or promoted sites */}
                    {(isSelected || isFailed || isPromoted) && (
                      <circle
                        r={16 * s}
                        fill={pinRingColor}
                        fillOpacity={isFailed || isPromoted ? 0.22 : 0.16}
                        stroke={pinRingColor}
                        strokeWidth={1.2 * s}
                        strokeDasharray={isFailed ? `${3 * s} ${2 * s}` : undefined}
                      />
                    )}

                    {/* Main Node Pin */}
                    <circle
                      r={9.5 * s}
                      fill={isLight ? '#FFFFFF' : '#121620'}
                      stroke={pinRingColor}
                      strokeWidth={2.5 * s}
                    />

                    {/* Inner center dot or X on failure */}
                    {isFailed ? (
                      <path
                        d={`M ${-3.5 * s} ${-3.5 * s} L ${3.5 * s} ${3.5 * s} M ${3.5 * s} ${-3.5 * s} L ${-3.5 * s} ${3.5 * s}`}
                        stroke="#EF4444"
                        strokeWidth={2 * s}
                        strokeLinecap="round"
                      />
                    ) : (
                      <circle r={3.8 * s} fill={pinRingColor} />
                    )}

                    {/* Resource Count Badge (top-right of pin) */}
                    <g transform={`translate(${9 * s}, ${-9 * s})`}>
                      <circle
                        r={6.5 * s}
                        fill={pinRingColor}
                        stroke={isLight ? '#FFFFFF' : '#0B0E14'}
                        strokeWidth={1.2 * s}
                      />
                      <text
                        textAnchor="middle"
                        y={2.8 * s}
                        fill="#FFFFFF"
                        fontSize={8 * s}
                        fontWeight={700}
                        fontFamily="ui-monospace, SFMono-Regular, monospace"
                      >
                        {site.nodes.length}
                      </text>
                    </g>

                    {/* Clean Label Plate below pin */}
                    <g transform={`translate(0, ${15 * s})`}>
                      <rect
                        x={-64 * s}
                        y={0}
                        width={128 * s}
                        height={28 * s}
                        rx={5 * s}
                        fill={isLight ? '#FFFFFF' : '#111622'}
                        fillOpacity={0.95}
                        stroke={isSelected ? pinRingColor : isLight ? '#CBD5E1' : '#2A3548'}
                        strokeWidth={(isSelected ? 1.5 : 0.9) * s}
                      />
                      <text
                        textAnchor="middle"
                        y={11.5 * s}
                        fill={isLight ? '#0F172A' : '#F8FAFC'}
                        fontSize={9 * s}
                        fontWeight={700}
                        fontFamily="ui-monospace, SFMono-Regular, monospace"
                      >
                        {formatProviderShort(site.provider)} · {site.region.code}
                      </text>
                      <text
                        textAnchor="middle"
                        y={22.5 * s}
                        fill={
                          isFailed
                            ? '#EF4444'
                            : isPromoted
                            ? '#10B981'
                            : site.role === 'dr_standby'
                            ? '#D97706'
                            : isLight
                            ? '#475569'
                            : '#94A3B8'
                        }
                        fontSize={7.8 * s}
                        fontWeight={700}
                        letterSpacing={0.3 * s}
                      >
                        {statusTag} · {site.region.city}
                      </text>
                    </g>
                  </g>
                );
              })}
            </g>
          </svg>

          {/* Bottom-Left Compact Legend */}
          <div
            className={`absolute bottom-3 left-4 z-10 flex items-center flex-wrap gap-x-4 gap-y-1.5 px-3 py-2 rounded-md border text-[11px] backdrop-blur-md ${
              isLight
                ? 'bg-white/90 border-slate-200 text-slate-700'
                : 'bg-[#121620]/90 border-white/10 text-slate-300'
            }`}
          >
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
              <span>{tr('Região Primária / Tráfego', 'Primary Region / Traffic', 'Región Primaria / Tráfico')}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <span>{tr('DR Standby / Replicação', 'DR Standby / Replication', 'DR Standby / Replicación')}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
              <span>Global Edge / DNS</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span>{tr('Failover Ativo', 'Active Failover', 'Failover Activo')}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
              <span>{tr('Falha Simulada', 'Simulated Outage', 'Fallo Simulado')}</span>
            </div>
          </div>

          {/* Empty State Helper if diagram has 0 nodes */}
          {topology.sites.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div
                className={`pointer-events-auto max-w-sm text-center p-6 rounded-xl border ${
                  isLight
                    ? 'bg-white/95 border-slate-200 text-slate-800 shadow-lg'
                    : 'bg-[#121620]/95 border-white/10 text-slate-200 shadow-2xl'
                }`}
              >
                <Globe className="w-8 h-8 mx-auto mb-2 text-sky-500" />
                <h3 className="text-sm font-semibold mb-1">
                  {tr('Nenhum recurso geograficamente mapeado', 'No geographically mapped resources', 'Ningún recurso mapeado geográficamente')}
                </h3>
                <p className={`text-xs mb-4 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                  {tr(
                    'Carregue um modelo Global ou DR no painel à direita ou adicione serviços no Canvas.',
                    'Load a Global or DR template from the right panel or add services on the Canvas.',
                    'Carga una plantilla Global o DR desde el panel derecho o agrega servicios en el Lienzo.'
                  )}
                </p>
                <button
                  onClick={onBackToCanvas}
                  className="px-3 py-1.5 rounded-md bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold"
                >
                  {tr('Ir para o Canvas', 'Go to Canvas', 'Ir al Lienzo')}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ========================================== */}
      {/* RIGHT INSPECTOR & DR SIMULATOR SIDEBAR     */}
      {/* ========================================== */}
      <aside
        className={`w-[360px] shrink-0 border-l flex flex-col overflow-y-auto ${
          isLight
            ? 'bg-white border-slate-200 text-slate-900'
            : 'bg-[#11151E] border-white/10 text-slate-100'
        }`}
      >
        {/* 1. KPI Summary Strip */}
        <div className={`grid grid-cols-2 border-b ${isLight ? 'border-slate-200' : 'border-white/10'}`}>
          <div className={`p-3.5 border-r border-b ${isLight ? 'border-slate-200' : 'border-white/10'}`}>
            <div className={`text-[11px] font-medium ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
              {tr('Regiões Ativas', 'Active Regions', 'Regiones Activas')}
            </div>
            <div className="mt-0.5 text-lg font-semibold font-mono tabular-nums">
              {topology.sites.length}
            </div>
          </div>
          <div className={`p-3.5 border-b ${isLight ? 'border-slate-200' : 'border-white/10'}`}>
            <div className={`text-[11px] font-medium ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
              {tr('Latência Inter-Região', 'Inter-Region Latency', 'Latencia Inter-Región')}
            </div>
            <div className="mt-0.5 text-lg font-semibold font-mono tabular-nums">
              {topology.avgInterRegionLatencyMs > 0 ? `${topology.avgInterRegionLatencyMs} ms` : '—'}
            </div>
          </div>
          <div className={`p-3.5 border-r ${isLight ? 'border-slate-200' : 'border-white/10'}`}>
            <div className={`text-[11px] font-medium ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
              {tr('Recursos Mapeados', 'Mapped Resources', 'Recursos Mapeados')}
            </div>
            <div className="mt-0.5 text-lg font-semibold font-mono tabular-nums">
              {diagram.nodes.length}
            </div>
          </div>
          <div className="p-3.5">
            <div className={`text-[11px] font-medium ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
              {tr('Resiliência DR', 'DR Resilience', 'Resiliencia DR')}
            </div>
            <div
              className={`mt-1 text-xs font-semibold flex items-center gap-1.5 ${
                topology.hasDrTopology
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : topology.isMultiRegion
                  ? 'text-sky-600 dark:text-sky-400'
                  : 'text-amber-600 dark:text-amber-400'
              }`}
            >
              {topology.hasDrTopology ? (
                <>
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>{tr('DR Configurado', 'DR Configured', 'DR Configurado')}</span>
                </>
              ) : topology.isMultiRegion ? (
                <>
                  <Globe className="w-3.5 h-3.5 shrink-0" />
                  <span>{tr('Multi-Região', 'Multi-Region', 'Multi-Región')}</span>
                </>
              ) : (
                <>
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                  <span>{tr('Região Única', 'Single Region', 'Región Única')}</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* 2. DR Failover Simulator */}
        <div className={`p-4 border-b ${isLight ? 'border-slate-200' : 'border-white/10'}`}>
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {tr('Simulador de Failover DR', 'DR Failover Simulator', 'Simulador de Failover DR')}
            </h3>
            <span
              className={`text-[10px] font-mono font-semibold ${
                failedSiteKey
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-emerald-600 dark:text-emerald-400'
              }`}
            >
              {failedSiteKey
                ? tr('EM CONTINGÊNCIA', 'IN FAILOVER', 'EN CONTINGENCIA')
                : tr('OPERAÇÃO NORMAL', 'NORMAL OPERATION', 'OPERACIÓN NORMAL')}
            </span>
          </div>

          <div className="space-y-2.5">
            <div>
              <label className={`block text-[11px] mb-1 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                {tr('Estratégia de Continuidade (RTO / RPO)', 'Continuity Strategy (RTO / RPO)', 'Estrategia de Continuidad (RTO / RPO)')}
              </label>
              <select
                value={drStrategy}
                onChange={(e) => setDrStrategy(e.target.value as DrStrategyId)}
                className={`w-full px-2.5 py-1.5 rounded-md text-xs border outline-none ${
                  isLight
                    ? 'bg-slate-50 border-slate-200 text-slate-900'
                    : 'bg-[#0B0E14] border-white/10 text-slate-100'
                }`}
              >
                {(Object.keys(drStrategies) as DrStrategyId[]).map((key) => (
                  <option key={key} value={key}>
                    {drStrategies[key].label}
                  </option>
                ))}
              </select>
              <div
                className={`mt-1.5 flex items-center gap-3 text-[11px] font-mono tabular-nums ${
                  isLight ? 'text-slate-600' : 'text-slate-300'
                }`}
              >
                <span>RTO: {activeDrProfile.rto}</span>
                <span>·</span>
                <span>RPO: {activeDrProfile.rpo}</span>
              </div>
              <p className={`mt-1 text-[11px] leading-relaxed ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                {activeDrProfile.summary}
              </p>
            </div>

            {primarySimCandidates.length > 0 && (
              <div className="flex items-center gap-2 pt-1">
                <select
                  value={effectiveSimTargetKey}
                  onChange={(e) => {
                    setSelectedSiteKey(e.target.value);
                    if (failedSiteKey) setFailedSiteKey(e.target.value);
                  }}
                  className={`flex-1 min-w-0 px-2 py-1.5 rounded-md text-xs border outline-none font-mono ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-900'
                      : 'bg-[#0B0E14] border-white/10 text-slate-100'
                  }`}
                >
                  {primarySimCandidates.map((site) => (
                    <option key={site.key} value={site.key}>
                      {formatProviderShort(site.provider)} · {site.region.code} ({site.region.city})
                    </option>
                  ))}
                </select>

                {failedSiteKey ? (
                  <button
                    onClick={() => setFailedSiteKey(null)}
                    className="px-3 py-1.5 rounded-md text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white shrink-0 transition-colors"
                  >
                    {tr('Restaurar', 'Restore', 'Restaurar')}
                  </button>
                ) : (
                  <button
                    onClick={() => effectiveSimTargetKey && setFailedSiteKey(effectiveSimTargetKey)}
                    className="px-3 py-1.5 rounded-md text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white shrink-0 transition-colors"
                  >
                    {tr('Simular Queda', 'Simulate Outage', 'Simular Caída')}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* 3. Regions & Resource Reassignment */}
        <div className={`p-4 border-b ${isLight ? 'border-slate-200' : 'border-white/10'}`}>
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {tr('Regiões na Arquitetura', 'Regions in Architecture', 'Regiones en la Arquitectura')}
            </h3>
            <span className="text-[11px] font-mono text-slate-500 tabular-nums">
              {topology.sites.length}
            </span>
          </div>

          <div className="space-y-1.5">
            {topology.sites.map((site) => {
              const isSelected = selectedSite?.key === site.key;
              const isFailed = failedSiteKey === site.key;
              const isPromoted = failoverInfo?.promotedSite?.key === site.key;
              const brandColor = PROVIDER_BRAND_COLOR[site.provider] || '#6366F1';

              return (
                <button
                  key={site.key}
                  onClick={() => setSelectedSiteKey(site.key)}
                  className={`w-full text-left px-2.5 py-2 rounded-md border transition-colors ${
                    isSelected
                      ? isLight
                        ? 'bg-sky-50 border-sky-300'
                        : 'bg-sky-500/10 border-sky-400/40'
                      : isLight
                      ? 'bg-white hover:bg-slate-50 border-slate-200'
                      : 'bg-transparent hover:bg-white/5 border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: isFailed ? '#EF4444' : isPromoted ? '#10B981' : brandColor }}
                      />
                      <span className="text-xs font-semibold font-mono truncate">
                        {formatProviderShort(site.provider)} · {site.region.code}
                      </span>
                    </div>
                    <span
                      className={`text-[10px] font-semibold shrink-0 ${
                        isFailed
                          ? 'text-rose-600 dark:text-rose-400'
                          : isPromoted
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : site.role === 'dr_standby'
                          ? 'text-amber-600 dark:text-amber-400'
                          : isLight
                          ? 'text-slate-500'
                          : 'text-slate-400'
                      }`}
                    >
                      {isFailed
                        ? tr('FALHA', 'OUTAGE', 'CAÍDA')
                        : isPromoted
                        ? tr('DR ATIVO', 'DR ACTIVE', 'DR ACTIVO')
                        : roleLabels[site.role]}
                    </span>
                  </div>
                  <div className={`mt-0.5 text-[11px] flex items-center justify-between ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                    <span className="truncate">{site.region.city}, {site.region.country}</span>
                    <span className="font-mono tabular-nums shrink-0 ml-2">
                      {site.nodes.length}{' '}
                      {site.nodes.length === 1
                        ? tr('recurso', 'resource', 'recurso')
                        : tr('recursos', 'resources', 'recursos')}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Site Details & Inline Region Reassignment */}
          {selectedSite && (
            <div className={`mt-3.5 pt-3.5 border-t ${isLight ? 'border-slate-200' : 'border-white/10'}`}>
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="text-xs font-semibold truncate flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                  <span className="truncate">{selectedSite.region.name}</span>
                </div>
                <select
                  value={selectedSite.role}
                  onChange={(e) =>
                    setRoleOverrides((prev) => ({
                      ...prev,
                      [selectedSite.key]: e.target.value as RegionSiteRole
                    }))
                  }
                  className={`px-2 py-0.5 rounded text-[11px] border outline-none ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-800'
                      : 'bg-[#0B0E14] border-white/10 text-slate-200'
                  }`}
                  title={tr('Papel desta região na estratégia Global/DR', 'Role of this region in Global/DR strategy', 'Rol de esta región en la estrategia Global/DR')}
                >
                  <option value="primary">{roleLabels.primary}</option>
                  <option value="dr_standby">{roleLabels.dr_standby}</option>
                  <option value="active_active">{roleLabels.active_active}</option>
                  <option value="edge">{roleLabels.edge}</option>
                </select>
              </div>

              <div className={`text-[10px] font-mono mb-2.5 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                Lat {selectedSite.region.lat.toFixed(2)}° · Lon {selectedSite.region.lon.toFixed(2)}°
              </div>

              <div className="space-y-1.5 max-h-52 overflow-y-auto pr-1">
                {selectedSite.nodes.map((node) => (
                  <div
                    key={node.id}
                    className={`flex items-center justify-between gap-2 py-1.5 border-b last:border-b-0 ${
                      isLight ? 'border-slate-100' : 'border-white/5'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-medium truncate">{node.name}</div>
                      <div className={`text-[10px] font-mono truncate ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                        {node.resourceType}
                      </div>
                    </div>
                    <select
                      value={selectedSite.region.code}
                      onChange={(e) => handleAssignNodeRegion(node.id, e.target.value)}
                      className={`max-w-[126px] px-1.5 py-1 rounded text-[10px] font-mono border outline-none shrink-0 ${
                        isLight
                          ? 'bg-slate-50 border-slate-200 text-slate-800'
                          : 'bg-[#0B0E14] border-white/10 text-slate-200'
                      }`}
                      title={tr(
                        'Mover recurso para outra região (atualiza Canvas e Terraform)',
                        'Move resource to another region (updates Canvas & Terraform)',
                        'Mover recurso a otra región (actualiza Lienzo y Terraform)'
                      )}
                    >
                      {(Object.entries(regionsByProvider) as Array<[string, CloudRegionGeo[]]>).map(
                        ([provLabel, regs]) => (
                          <optgroup key={provLabel} label={provLabel}>
                            {regs.map((r) => (
                              <option key={`${r.provider}_${r.code}`} value={r.code}>
                                {r.code} ({r.city})
                              </option>
                            ))}
                          </optgroup>
                        )
                      )}
                    </select>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 4. Inter-Region Routes & Latency Table */}
        <div className={`p-4 border-b ${isLight ? 'border-slate-200' : 'border-white/10'}`}>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Route className="w-3.5 h-3.5" />
              <span>{tr('Rotas & Replicação DR', 'Routes & DR Replication', 'Rutas y Replicación DR')}</span>
            </h3>
            <span className="text-[11px] font-mono text-slate-500 tabular-nums">
              {topology.arcs.length}
            </span>
          </div>

          {topology.arcs.length === 0 ? (
            <p className={`text-xs leading-relaxed ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
              {tr(
                'Ainda não há conexões entre regiões distintas. Mova um recurso acima para outra região ou carregue um modelo Global/DR abaixo.',
                'There are no connections between distinct regions yet. Move a resource above to another region or load a Global/DR template below.',
                'Aún no hay conexiones entre regiones distintas. Mueve un recurso arriba a otra región o carga una plantilla Global/DR abajo.'
              )}
            </p>
          ) : (
            <div className="divide-y divide-slate-200/70 dark:divide-white/5">
              {topology.arcs.map((arc) => (
                <div
                  key={arc.id}
                  onMouseEnter={() => setHoveredArcId(arc.id)}
                  onMouseLeave={() => setHoveredArcId(null)}
                  className={`py-2 text-xs transition-colors ${
                    hoveredArcId === arc.id
                      ? isLight
                        ? 'bg-slate-50'
                        : 'bg-white/5'
                      : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold truncate">
                      {arc.fromSite.region.code} → {arc.toSite.region.code}
                    </span>
                    <span
                      className={`text-[10px] font-semibold shrink-0 ${
                        arc.isDrReplication
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-sky-600 dark:text-sky-400'
                      }`}
                    >
                      {arc.isDrReplication ? 'DR SYNC' : tr('TRÁFEGO', 'TRAFFIC', 'TRÁFICO')}
                    </span>
                  </div>
                  <div
                    className={`mt-0.5 flex items-center justify-between text-[11px] ${
                      isLight ? 'text-slate-500' : 'text-slate-400'
                    }`}
                  >
                    <span className="truncate pr-2">{arc.label}</span>
                    <span className="font-mono tabular-nums shrink-0">
                      {arc.latencyMs}ms · {arc.distanceKm.toLocaleString(locale)}km
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 5. Quick-Load Global & DR Templates */}
        <div className="p-4">
          <div className="flex items-center gap-1.5 mb-2.5">
            <Sparkles className="w-3.5 h-3.5 text-sky-500" />
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {tr('Modelos Globais & DR (1 Clique)', 'Global & DR Templates (1-Click)', 'Plantillas Globales y DR (1 Clic)')}
            </h3>
          </div>
          <div className="space-y-2">
            {quickGeoTemplates.map((tmpl) => (
              <button
                key={tmpl.id}
                onClick={() => handleLoadQuickTemplate(tmpl)}
                className={`w-full text-left p-2.5 rounded-md border transition-colors ${
                  isLight
                    ? 'bg-slate-50/70 hover:bg-sky-50 border-slate-200 hover:border-sky-300'
                    : 'bg-white/[0.02] hover:bg-white/[0.06] border-white/10 hover:border-sky-400/40'
                }`}
              >
                <div className="text-xs font-semibold leading-snug">{tmpl.title}</div>
                <div className={`mt-1 text-[11px] line-clamp-2 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                  {tmpl.description}
                </div>
              </button>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
};
