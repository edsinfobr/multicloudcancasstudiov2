import React, { useState } from 'react';
import {
  X,
  DollarSign,
  Download,
  TrendingDown,
  RefreshCw,
  Coins,
  FileText,
  Code2,
  Layers,
  Scale,
  Server,
  Database,
  HardDrive,
  Network,
  Cpu,
  Search,
  CheckCircle2,
  Sparkles,
  Info,
  Building2,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  Award,
  AlertCircle,
  FileSpreadsheet
} from 'lucide-react';
import { DiagramState, DiagramNode, CloudProvider } from '../types';
import { calculateTotalCost } from '../utils/costCalculator';
import { exportCostReportToXlsx } from '../utils/spreadsheetExport';
import { useLanguage } from '../i18n/LanguageContext';

interface CostModalProps {
  diagram: DiagramState;
  setDiagram?: React.Dispatch<React.SetStateAction<DiagramState>>;
  onClose: () => void;
  onExportPdf?: (exchangeRate?: number) => void;
  theme?: 'dark' | 'light';
}

export const CostModal: React.FC<CostModalProps> = ({ diagram, onClose, onExportPdf, theme }) => {
  const { tr } = useLanguage();
  const isLight = theme === 'light';
  const [viewMode, setViewMode] = useState<'current' | 'comparison'>('current');
  const [currency, setCurrency] = useState<'USD' | 'BRL'>('BRL');
  const [exchangeRate, setExchangeRate] = useState<number>(5.60);

  // Filters for current architecture items
  const [resourceSearch, setResourceSearch] = useState('');
  const [providerFilter, setProviderFilter] = useState<'all' | CloudProvider>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const costReport = calculateTotalCost(diagram.nodes);

  const formatCost = (usdAmount: number): string => {
    const amount = currency === 'BRL' ? usdAmount * exchangeRate : usdAmount;
    if (currency === 'BRL') {
      return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }).format(amount);
    }
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  };

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'compute': return tr('Computação', 'Compute', 'Cómputo');
      case 'database': return tr('Bancos de Dados', 'Databases', 'Bases de Datos');
      case 'storage': return tr('Armazenamento', 'Storage', 'Almacenamiento');
      case 'networking': return tr('Rede & CDN', 'Network & CDN', 'Red y CDN');
      case 'ai': return tr('Inteligência Artificial', 'Artificial Intelligence', 'Inteligencia Artificial');
      case 'security': return tr('Segurança', 'Security', 'Seguridad');
      case 'analytics': return tr('Analytics / Dados', 'Analytics / Data', 'Analítica / Datos');
      default: return cat;
    }
  };

  const getProviderBadge = (provider: string) => {
    switch (provider) {
      case 'aws':
        return { label: 'AWS', bg: isLight ? 'bg-amber-100 text-amber-900 border-amber-300' : 'bg-amber-500/20 text-amber-300 border-amber-500/30', border: 'border-amber-500' };
      case 'azure':
        return { label: 'Azure', bg: isLight ? 'bg-sky-100 text-sky-900 border-sky-300' : 'bg-sky-500/20 text-sky-300 border-sky-500/30', border: 'border-sky-500' };
      case 'gcp':
        return { label: 'GCP', bg: isLight ? 'bg-emerald-100 text-emerald-900 border-emerald-300' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30', border: 'border-emerald-500' };
      case 'oci':
        return { label: 'OCI', bg: isLight ? 'bg-red-100 text-red-900 border-red-300' : 'bg-red-500/20 text-red-300 border-red-500/30', border: 'border-red-500' };
      case 'magalu':
        return { label: 'MGC', bg: isLight ? 'bg-sky-100 text-sky-900 border-sky-300' : 'bg-[#0086FF]/20 text-sky-300 border-[#0086FF]/40', border: 'border-[#0086FF]' };
      case 'huawei':
        return { label: 'Huawei', bg: isLight ? 'bg-rose-100 text-rose-900 border-rose-300' : 'bg-[#CF0A2C]/20 text-rose-300 border-[#CF0A2C]/40', border: 'border-[#CF0A2C]' };
      case 'alibaba':
        return { label: 'Alibaba', bg: isLight ? 'bg-orange-100 text-orange-900 border-orange-300' : 'bg-[#FF6A00]/20 text-orange-300 border-[#FF6A00]/40', border: 'border-[#FF6A00]' };
      default:
        return { label: tr('Genérico', 'Generic', 'Genérico'), bg: isLight ? 'bg-slate-100 text-slate-800 border-slate-300' : 'bg-slate-800 text-slate-300 border-slate-700', border: 'border-slate-500' };
    }
  };

  // Filter items for current architecture
  const filteredItems = costReport.items.filter((item) => {
    if (providerFilter !== 'all' && item.provider !== providerFilter) return false;
    if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
    if (resourceSearch.trim()) {
      const q = resourceSearch.toLowerCase();
      return (
        item.nodeName.toLowerCase().includes(q) ||
        item.details.toLowerCase().includes(q) ||
        item.serviceType.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const filteredTotalMonthly = filteredItems.reduce((acc, it) => acc + it.monthlyCost, 0);
  const filteredTotalAnnual = filteredTotalMonthly * 12;

  const handleExportXlsx = () => {
    exportCostReportToXlsx(diagram, { currency, exchangeRate });
  };

  const handleExportCsv = () => {
    const rate = currency === 'BRL' ? exchangeRate : 1;
    let csv = '';

    if (viewMode === 'current') {
      csv += `REPOSITÓRIO DE CUSTOS - ARQUITETURA ATUAL (${diagram.title || 'Untitled'})\n`;
      csv += `Moeda: ${currency} (Câmbio 1 USD = R$ ${exchangeRate.toFixed(2)})\n\n`;
      csv += `Node ID,Node Name,Provider,Category,Service Type,Monthly Cost (${currency}),Annual Cost (${currency}),Details\n`;
      costReport.items.forEach((item) => {
        const mCost = (item.monthlyCost * rate).toFixed(2);
        const aCost = (item.annualCost * rate).toFixed(2);
        const providerLabel = item.provider === 'magalu' ? 'MGC' : item.provider === 'huawei' ? 'HUAWEI CLOUD' : item.provider === 'alibaba' ? 'ALIBABA CLOUD' : item.provider.toUpperCase();
        csv += `"${item.nodeId}","${item.nodeName.replace(/"/g, '""')}","${providerLabel}","${item.category}","${item.serviceType}",${mCost},${aCost},"${item.details.replace(/"/g, '""')}"\n`;
      });
      const totM = (costReport.totalMonthly * rate).toFixed(2);
      const totA = (costReport.totalAnnual * rate).toFixed(2);
      csv += `\nTotal Monthly (${currency}),,,,,${totM},${totA},\n`;
    } else {
      csv += `COMPARATIVO DE PROVEDORES DE NUVEM - MULTI-CLOUD BENCHMARK (${diagram.title || 'Untitled'})\n`;
      csv += `Moeda: ${currency} (Câmbio 1 USD = R$ ${exchangeRate.toFixed(2)})\n\n`;
      csv += `Provedor,Classificação,Mensal On-Demand (${currency}),Anual On-Demand (${currency}),1 Ano Reservado (${currency}/mês),3 Anos Reservado (${currency}/mês),Diferença vs Atual (%)\n`;
      costReport.providerComparisons.forEach((p) => {
        const mCost = (p.monthlyCost * rate).toFixed(2);
        const aCost = (p.annualCost * rate).toFixed(2);
        const c1 = (p.commitment1YrMonthly * rate).toFixed(2);
        const c3 = (p.commitment3YrMonthly * rate).toFixed(2);
        csv += `"${p.name}","${p.badge}",${mCost},${aCost},${c1},${c3},"${p.diffPercentage > 0 ? '+' : ''}${p.diffPercentage}%"\n`;
      });

      csv += `\nBENCHMARK POR CATEGORIA DE SERVIÇO\n`;
      csv += `Categoria,Arquitetura Atual (${currency}),AWS (${currency}),Azure (${currency}),GCP (${currency}),OCI (${currency})\n`;
      costReport.categoryComparisons.forEach((c) => {
        csv += `"${c.label}",${(c.currentCost * rate).toFixed(2)},${(c.awsCost * rate).toFixed(2)},${(c.azureCost * rate).toFixed(2)},${(c.gcpCost * rate).toFixed(2)},${(c.ociCost * rate).toFixed(2)}\n`;
      });
    }

    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${(diagram.title || 'architecture').toLowerCase().replace(/\s+/g, '-')}-${viewMode}-cost-report-${currency.toLowerCase()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleExportJson = () => {
    const rate = currency === 'BRL' ? exchangeRate : 1;
    const jsonSummary = {
      viewExported: viewMode,
      architecture: {
        id: diagram.id,
        title: diagram.title || 'Untitled Architecture',
        exportedAt: new Date().toISOString(),
        currency: currency,
        exchangeRateApplied: currency === 'BRL' ? exchangeRate : 1.0,
        resourceCount: diagram.nodes.length,
        isMultiCloud: costReport.isMultiCloud,
        dominantProvider: costReport.dominantProvider,
        metadata: diagram.metadata || null
      },
      currentArchitectureCost: {
        totalMonthlyCostUSD: costReport.totalMonthly,
        totalAnnualCostUSD: costReport.totalAnnual,
        totalMonthlyCostSelectedCurrency: Math.round((costReport.totalMonthly * rate) * 100) / 100,
        totalAnnualCostSelectedCurrency: Math.round((costReport.totalAnnual * rate) * 100) / 100,
        formattedMonthlyCost: formatCost(costReport.totalMonthly),
        formattedAnnualCost: formatCost(costReport.totalAnnual),
        distributionByProvider: costReport.byProvider,
        distributionByCategory: costReport.byCategory,
        resources: costReport.items.map((item) => ({
          nodeId: item.nodeId,
          nodeName: item.nodeName,
          provider: item.provider,
          category: item.category,
          serviceType: item.serviceType,
          details: item.details,
          monthlyCostUSD: item.monthlyCost,
          annualCostUSD: item.annualCost,
          monthlyCostSelectedCurrency: Math.round((item.monthlyCost * rate) * 100) / 100,
          annualCostSelectedCurrency: Math.round((item.annualCost * rate) * 100) / 100,
          formattedMonthlyCost: formatCost(item.monthlyCost),
          formattedAnnualCost: formatCost(item.annualCost)
        }))
      },
      multiCloudComparison: {
        awsMonthlyCostUSD: costReport.multiCloudComparison.awsMonthly,
        azureMonthlyCostUSD: costReport.multiCloudComparison.azureMonthly,
        gcpMonthlyCostUSD: costReport.multiCloudComparison.gcpMonthly,
        ociMonthlyCostUSD: costReport.multiCloudComparison.ociMonthly,
        cheapestProvider: costReport.cheapestProvider.name,
        maxSavingsMonthlySelectedCurrency: Math.round((costReport.maxSavingsMonthly * rate) * 100) / 100,
        maxSavingsAnnualSelectedCurrency: Math.round((costReport.maxSavingsAnnual * rate) * 100) / 100,
        providers: costReport.providerComparisons.map((p) => ({
          providerKey: p.provider,
          name: p.name,
          badge: p.badge,
          bestFor: p.bestFor,
          monthlyCostUSD: p.monthlyCost,
          annualCostUSD: p.annualCost,
          monthlyCostSelectedCurrency: Math.round((p.monthlyCost * rate) * 100) / 100,
          annualCostSelectedCurrency: Math.round((p.annualCost * rate) * 100) / 100,
          formattedMonthlyCost: formatCost(p.monthlyCost),
          formattedAnnualCost: formatCost(p.annualCost),
          commitment1YrMonthlySelectedCurrency: Math.round((p.commitment1YrMonthly * rate) * 100) / 100,
          commitment3YrMonthlySelectedCurrency: Math.round((p.commitment3YrMonthly * rate) * 100) / 100,
          diffPercentageVsCurrent: p.diffPercentage,
          highlights: p.highlights
        })),
        categoryComparison: costReport.categoryComparisons
      }
    };

    const blob = new Blob([JSON.stringify(jsonSummary, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const safeTitle = (diagram.title || 'architecture').toLowerCase().replace(/\s+/g, '-');
    link.download = `${safeTitle}-${viewMode}-cost-summary-${currency.toLowerCase()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Find max monthly value for comparative bar scaling
  const maxComparisonVal = Math.max(
    costReport.totalMonthly,
    ...costReport.providerComparisons.map((p) => p.monthlyCost),
    1
  );

  return (
    <div className={`fixed inset-0 backdrop-blur-md z-50 flex items-center justify-center p-4 select-none ${
      isLight ? 'bg-slate-900/60' : 'bg-black/80'
    }`}>
      <div className={`border rounded-2xl w-full max-w-6xl h-[88vh] flex flex-col shadow-2xl overflow-hidden transition-colors ${
        isLight ? 'bg-white border-slate-200 text-slate-900' : 'bg-[#12141A] border-white/10 text-slate-200'
      }`}>
        {/* Modal Header */}
        <div className={`px-6 py-4 border-b flex flex-wrap items-center justify-between gap-3 ${
          isLight ? 'border-slate-200 bg-slate-50' : 'border-white/10 bg-black/20'
        }`}>
          <div className="flex items-center space-x-3">
            <div className={`p-2.5 rounded-xl ${
              isLight ? 'bg-amber-100 text-amber-700' : 'bg-amber-500/20 text-amber-400'
            }`}>
              <DollarSign className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className={`text-base font-bold ${isLight ? 'text-slate-950' : 'text-slate-100'}`}>
                  {tr('Calculadora de Custos de Nuvem', 'Cloud Cost Calculator', 'Calculadora de Costos en la Nube')}
                </h2>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                  viewMode === 'current'
                    ? isLight ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-blue-500/10 text-blue-400 border-blue-500/30'
                    : isLight ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                }`}>
                  {viewMode === 'current'
                    ? tr('Modo Normal', 'Standard Mode', 'Modo Normal')
                    : tr('Modo Comparativo', 'Comparison Mode', 'Modo Comparativo')}
                </span>
              </div>
              <p className={`text-xs ${isLight ? 'text-slate-600 font-medium' : 'text-slate-400'}`}>
                <span>
                  {viewMode === 'current'
                    ? tr('Exibindo exclusivamente os custos dos recursos da arquitetura atual.', 'Showing costs exclusively for resources in the current architecture.', 'Mostrando exclusivamente los costos de los recursos de la arquitectura actual.')
                    : tr('Comparativo de preços e dimensionamento equivalente entre AWS, Azure, GCP e OCI.', 'Equivalent pricing and sizing comparison across AWS, Azure, GCP, and OCI.', 'Comparativo de precios y dimensionamiento equivalente entre AWS, Azure, GCP y OCI.')}
                </span>
                <span className={`flex items-center gap-1.5 text-[11px] mt-1 ${isLight ? 'text-amber-800 font-semibold' : 'text-amber-400 font-medium'}`}>
                  <AlertCircle className="w-3.5 h-3.5 flex-shrink-0 text-amber-500" />
                  <span>{tr(
                    'Essa é uma estimativa e não representa o custo final. Taxas, impostos e a conversão do dólar podem influenciar no custo final.',
                    'This is an estimate and does not represent final pricing. Fees, taxes, and currency exchange rates may affect the final cost.',
                    'Esta es una estimación y no representa el costo final. Tasas, impuestos y la conversión de divisas pueden influir en el costo final.'
                  )}</span>
                </span>
              </p>
            </div>
          </div>

          {/* Center Tabs: Arquitetura Atual vs Comparativo de Provedores */}
          <div className={`inline-flex p-1 rounded-xl border ${
            isLight ? 'bg-slate-200/80 border-slate-300' : 'bg-white/5 border-white/10'
          }`}>
            <button
              type="button"
              onClick={() => setViewMode('current')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                viewMode === 'current'
                  ? isLight
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'bg-blue-600/30 text-blue-300 border border-blue-500/40 shadow-sm'
                  : isLight
                  ? 'text-slate-600 hover:text-slate-950 font-semibold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>{tr('Arquitetura Atual', 'Current Architecture', 'Arquitectura Actual')}</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                viewMode === 'current'
                  ? isLight ? 'bg-blue-100 text-blue-800' : 'bg-blue-500/30 text-blue-200'
                  : isLight ? 'bg-slate-300/70 text-slate-700' : 'bg-white/10 text-slate-400'
              }`}>
                {diagram.nodes.length} {tr('nós', 'nodes', 'nodos')}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('comparison')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                viewMode === 'comparison'
                  ? isLight
                    ? 'bg-white text-emerald-700 shadow-sm'
                    : 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 shadow-sm'
                  : isLight
                  ? 'text-slate-600 hover:text-slate-950 font-semibold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              <Scale className="w-4 h-4" />
              <span>{tr('Comparativo de Provedores', 'Provider Comparison', 'Comparativo de Proveedores')}</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                viewMode === 'comparison'
                  ? isLight ? 'bg-emerald-100 text-emerald-800' : 'bg-emerald-500/30 text-emerald-200'
                  : isLight ? 'bg-slate-300/70 text-slate-700' : 'bg-white/10 text-slate-400'
              }`}>
                {tr('4 Nuvens', '4 Clouds', '4 Nubes')}
              </span>
            </button>
          </div>

          {/* Action Toolbar */}
          <div className="flex items-center space-x-2.5">
            {/* Currency Switcher */}
            <div className={`flex items-center border p-0.5 rounded-xl space-x-1 ${
              isLight ? 'bg-slate-200/80 border-slate-300' : 'bg-white/5 border-white/10'
            }`}>
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all flex items-center space-x-1 ${
                  currency === 'USD'
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : isLight
                    ? 'text-slate-700 hover:text-slate-950 hover:bg-slate-300/60 font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`}
              >
                <span>USD ($)</span>
              </button>
              <button
                type="button"
                onClick={() => setCurrency('BRL')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all flex items-center space-x-1 ${
                  currency === 'BRL'
                    ? isLight
                      ? 'bg-emerald-600 text-white shadow-sm font-bold'
                      : 'bg-emerald-500 text-slate-950 shadow-sm'
                    : isLight
                    ? 'text-slate-700 hover:text-slate-950 hover:bg-slate-300/60 font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`}
              >
                <span>BRL (R$)</span>
              </button>
            </div>

            {/* Exchange Rate Adjustment Input when BRL selected */}
            {currency === 'BRL' && (
              <div className={`flex items-center space-x-1 border px-2 py-1 rounded-xl text-xs ${
                isLight ? 'bg-emerald-50 border-emerald-300 text-emerald-950 font-bold' : 'bg-emerald-950/40 border-emerald-500/30 text-emerald-300'
              }`}>
                <Coins className={`w-3.5 h-3.5 ${isLight ? 'text-emerald-700' : 'text-emerald-400'}`} />
                <span className={`text-[10px] font-semibold ${isLight ? 'text-emerald-900' : 'text-emerald-200/80'}`}>R$</span>
                <input
                  type="number"
                  step="0.05"
                  min="1.0"
                  max="20.0"
                  value={exchangeRate}
                  onChange={(e) => setExchangeRate(parseFloat(e.target.value) || 5.60)}
                  className={`w-12 border rounded px-1 py-0.5 text-xs font-bold outline-none text-center ${
                    isLight ? 'bg-white border-emerald-400 text-emerald-950' : 'bg-black/60 border-emerald-500/40 text-emerald-300 focus:border-emerald-400'
                  }`}
                  title={tr('Ajuste a cotação do Dólar para Real', 'Adjust USD to BRL exchange rate', 'Ajusta la tasa de cambio de Dólar a Real')}
                />
              </div>
            )}

            {onExportPdf && (
              <button
                onClick={() => onExportPdf(exchangeRate)}
                className={`flex items-center space-x-1.5 border px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all shadow-sm ${
                  isLight
                    ? 'bg-red-50 hover:bg-red-100 border-red-300 text-red-700'
                    : 'bg-red-500/10 hover:bg-red-500/20 border-red-500/30 text-red-300'
                }`}
                title={tr('Gerar e baixar relatório de custos da arquitetura atual em PDF', 'Generate and download current architecture cost report as PDF', 'Generar y descargar informe de costos de la arquitectura actual en PDF')}
              >
                <FileText className={`w-3.5 h-3.5 ${isLight ? 'text-red-600' : 'text-red-400'}`} />
                <span>{tr('Relatório PDF', 'PDF Report', 'Informe PDF')}</span>
              </button>
            )}

            <button
              id="btn-export-cost-xlsx"
              onClick={handleExportXlsx}
              className={`flex items-center space-x-1.5 border px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all shadow-sm ${
                isLight
                  ? 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-800'
                  : 'bg-emerald-500/10 hover:bg-emerald-500/20 border-emerald-500/30 text-emerald-300'
              }`}
              title={tr('Exportar planilha completa em Excel (.xlsx)', 'Export full spreadsheet to Excel (.xlsx)', 'Exportar hoja de cálculo completa a Excel (.xlsx)')}
            >
              <FileSpreadsheet className={`w-3.5 h-3.5 ${isLight ? 'text-emerald-600' : 'text-emerald-400'}`} />
              <span>Excel (.xlsx)</span>
            </button>

            <button
              id="btn-export-cost-csv"
              onClick={handleExportCsv}
              className={`flex items-center space-x-1.5 border px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all shadow-sm ${
                isLight
                  ? 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-800'
                  : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-200'
              }`}
              title={tr('Exportar dados em CSV (.csv)', 'Export data as CSV (.csv)', 'Exportar datos en CSV (.csv)')}
            >
              <Download className={`w-3.5 h-3.5 ${isLight ? 'text-emerald-600' : 'text-emerald-400'}`} />
              <span>CSV</span>
            </button>

            <button
              id="btn-export-cost-json"
              onClick={handleExportJson}
              className={`flex items-center space-x-1.5 border px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all shadow-sm ${
                isLight
                  ? 'bg-blue-50 hover:bg-blue-100 border-blue-300 text-blue-800'
                  : 'bg-blue-500/10 hover:bg-blue-500/20 border-blue-500/30 text-blue-300'
              }`}
              title={tr('Exportar dados estruturados em JSON', 'Export structured data as JSON', 'Exportar datos estructurados en JSON')}
            >
              <Code2 className={`w-3.5 h-3.5 ${isLight ? 'text-blue-600' : 'text-blue-400'}`} />
              <span>JSON</span>
            </button>

            <button
              onClick={onClose}
              className={`p-1.5 rounded-lg transition-colors ${
                isLight ? 'hover:bg-slate-200 text-slate-600 hover:text-slate-900' : 'hover:bg-white/10 text-slate-400 hover:text-slate-200'
              }`}
              title={tr('Fechar', 'Close', 'Cerrar')}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* =========================================================================
            OPTION 1: ARQUITETURA ATUAL (NORMAL)
           ========================================================================= */}
        {viewMode === 'current' && (
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Executive Cost Summary Cards for Current Architecture */}
            <div className={`p-5 border-b grid grid-cols-4 gap-4 ${
              isLight ? 'bg-slate-100/70 border-slate-200' : 'bg-black/30 border-white/10'
            }`}>
              <div className={`border rounded-xl p-3.5 ${
                isLight ? 'bg-white border-slate-200 shadow-sm' : 'bg-white/5 border-white/10'
              }`}>
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${
                    isLight ? 'text-slate-700' : 'text-slate-400'
                  }`}>
                    {tr('Custo Mensal da Arquitetura', 'Monthly Cost (Architecture)', 'Costo Mensual de la Arquitectura')}
                  </span>
                  <div className={`p-1 rounded ${isLight ? 'bg-amber-100 text-amber-700' : 'bg-amber-500/20 text-amber-400'}`}>
                    <DollarSign className="w-3.5 h-3.5" />
                  </div>
                </div>
                <span className={`text-2xl font-black mt-1 block ${
                  isLight ? 'text-amber-600' : 'text-amber-400'
                }`}>
                  {formatCost(costReport.totalMonthly)}
                </span>
                <span className={`text-[10px] block mt-0.5 ${
                  isLight ? 'text-slate-600 font-medium' : 'text-slate-500'
                }`}>
                  {currency === 'BRL'
                    ? tr(`Base 730h/mês (Câmbio R$ ${exchangeRate.toFixed(2)})`, `730 hrs/month baseline (Rate R$ ${exchangeRate.toFixed(2)})`, `Base 730h/mes (Cambio R$ ${exchangeRate.toFixed(2)})`)
                    : tr('Base 730 horas/mês', 'Based on 730 hrs/month baseline', 'Base de 730 horas/mes')}
                </span>
              </div>

              <div className={`border rounded-xl p-3.5 ${
                isLight ? 'bg-white border-slate-200 shadow-sm' : 'bg-white/5 border-white/10'
              }`}>
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${
                    isLight ? 'text-slate-700' : 'text-slate-400'
                  }`}>
                    {tr('Projeção Anual', 'Annual Projection', 'Proyección Anual')}
                  </span>
                  <div className={`p-1 rounded ${isLight ? 'bg-blue-100 text-blue-700' : 'bg-blue-500/20 text-blue-400'}`}>
                    <TrendingUp className="w-3.5 h-3.5" />
                  </div>
                </div>
                <span className={`text-2xl font-black mt-1 block ${
                  isLight ? 'text-slate-950' : 'text-slate-100'
                }`}>
                  {formatCost(costReport.totalAnnual)}
                </span>
                <span className={`text-[10px] block mt-0.5 ${
                  isLight ? 'text-slate-600 font-medium' : 'text-slate-500'
                }`}>
                  {tr('Estimativa de 12 meses acumulados', '12-month cumulative estimate', 'Estimación acumulada de 12 meses')}
                </span>
              </div>

              <div className={`border rounded-xl p-3.5 ${
                isLight ? 'bg-white border-slate-200 shadow-sm' : 'bg-white/5 border-white/10'
              }`}>
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${
                    isLight ? 'text-slate-700' : 'text-slate-400'
                  }`}>
                    {tr('Recursos Ativos', 'Active Resources', 'Recursos Activos')}
                  </span>
                  <div className={`p-1 rounded ${isLight ? 'bg-emerald-100 text-emerald-700' : 'bg-emerald-500/20 text-emerald-400'}`}>
                    <Server className="w-3.5 h-3.5" />
                  </div>
                </div>
                <span className={`text-2xl font-black mt-1 block ${
                  isLight ? 'text-emerald-700' : 'text-emerald-400'
                }`}>
                  {diagram.nodes.length} {tr('nós', 'nodes', 'nodos')}
                </span>
                <span className={`text-[10px] block mt-0.5 ${
                  isLight ? 'text-slate-600 font-medium' : 'text-slate-500'
                }`}>
                  {diagram.nodes.length - costReport.zeroCostCount} {tr('com custo', 'billable', 'con costo')} • {costReport.zeroCostCount} {tr('gratuitos (IAM/VPC)', 'free (IAM/VPC)', 'gratuitos (IAM/VPC)')}
                </span>
              </div>

              <div className={`border rounded-xl p-3.5 ${
                isLight ? 'bg-white border-slate-200 shadow-sm' : 'bg-white/5 border-white/10'
              }`}>
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${
                    isLight ? 'text-slate-700' : 'text-slate-400'
                  }`}>
                    {tr('Estrutura de Nuvem', 'Cloud Structure', 'Estructura de Nube')}
                  </span>
                  <div className={`p-1 rounded ${isLight ? 'bg-purple-100 text-purple-700' : 'bg-purple-500/20 text-purple-400'}`}>
                    <Building2 className="w-3.5 h-3.5" />
                  </div>
                </div>
                <span className={`text-lg font-black mt-1 block truncate ${
                  isLight ? 'text-purple-700' : 'text-purple-300'
                }`}>
                  {costReport.isMultiCloud
                    ? tr('Multi-Cloud Híbrida', 'Hybrid Multi-Cloud', 'Multi-Cloud Híbrida')
                    : tr(`Nuvem ${costReport.dominantProvider.toUpperCase()}`, `${costReport.dominantProvider.toUpperCase()} Cloud`, `Nube ${costReport.dominantProvider.toUpperCase()}`)}
                </span>
                <span className={`text-[10px] block mt-0.5 ${
                  isLight ? 'text-slate-600 font-medium' : 'text-slate-500'
                }`}>
                  {costReport.isMultiCloud
                    ? tr('Recursos distribuídos entre múltiplos provedores', 'Resources distributed across multiple providers', 'Recursos distribuidos entre múltiples proveedores')
                    : tr(`Cargas concentradas em ${costReport.dominantProvider.toUpperCase()}`, `Workloads concentrated in ${costReport.dominantProvider.toUpperCase()}`, `Cargas concentradas en ${costReport.dominantProvider.toUpperCase()}`)}
                </span>
              </div>
            </div>

            {/* Scrollable Body: Breakdown Panels & Itemized Table */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
              {/* Distribution Cards: By Provider & By Category in Current Architecture */}
              <div className="grid grid-cols-2 gap-5">
                {/* Panel 1: Custos por Provedor na Arquitetura Atual */}
                <div className={`border rounded-2xl p-4.5 ${
                  isLight ? 'bg-slate-50/80 border-slate-200' : 'bg-black/20 border-white/10'
                }`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <Building2 className={`w-4 h-4 ${isLight ? 'text-blue-600' : 'text-blue-400'}`} />
                      <h3 className={`text-xs font-bold uppercase tracking-wider ${
                        isLight ? 'text-slate-900' : 'text-slate-200'
                      }`}>
                        {tr('Custos por Provedor na Arquitetura', 'Costs by Provider in Architecture', 'Costos por Proveedor en la Arquitectura')}
                      </h3>
                    </div>
                    <span className={`text-[10px] font-semibold ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                      {tr('Fatia do Orçamento Atual', 'Share of Current Budget', 'Parte del Presupuesto Actual')}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {['aws', 'azure', 'gcp', 'oci', 'magalu', 'huawei', 'alibaba', 'generic'].map((prov) => {
                      const cost = costReport.byProvider[prov] || 0;
                      const count = costReport.byProviderCount[prov] || 0;
                      if (count === 0 && cost === 0) return null;
                      const pct = costReport.totalMonthly > 0
                        ? Math.round((cost / costReport.totalMonthly) * 100)
                        : 0;
                      const badge = getProviderBadge(prov);

                      return (
                        <div key={prov} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <div className="flex items-center space-x-2">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${badge.bg}`}>
                                {badge.label}
                              </span>
                              <span className={`text-[11px] font-medium ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                                {count} {count === 1 ? tr('recurso', 'resource', 'recurso') : tr('recursos', 'resources', 'recursos')}
                              </span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className={`font-bold ${isLight ? 'text-slate-900' : 'text-slate-100'}`}>
                                {formatCost(cost)}/{tr('mês', 'mo', 'mes')}
                              </span>
                              <span className={`text-[10px] font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                                ({pct}%)
                              </span>
                            </div>
                          </div>
                          <div className={`w-full h-2 rounded-full overflow-hidden ${
                            isLight ? 'bg-slate-200' : 'bg-white/10'
                          }`}>
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${
                                prov === 'aws' ? 'bg-amber-500' :
                                prov === 'azure' ? 'bg-sky-500' :
                                prov === 'gcp' ? 'bg-emerald-500' :
                                prov === 'oci' ? 'bg-red-500' :
                                prov === 'magalu' ? 'bg-[#0086FF]' :
                                prov === 'huawei' ? 'bg-[#CF0A2C]' :
                                prov === 'alibaba' ? 'bg-[#FF6A00]' : 'bg-purple-500'
                              }`}
                              style={{ width: `${Math.max(pct, cost > 0 ? 3 : 0)}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}

                    {diagram.nodes.length === 0 && (
                      <p className={`text-xs text-center py-3 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                        {tr('Nenhum recurso adicionado ao diagrama ainda.', 'No resources added to the diagram yet.', 'Aún no se han añadido recursos al diagrama.')}
                      </p>
                    )}
                  </div>
                </div>

                {/* Panel 2: Custos por Categoria de Serviço */}
                <div className={`border rounded-2xl p-4.5 ${
                  isLight ? 'bg-slate-50/80 border-slate-200' : 'bg-black/20 border-white/10'
                }`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <Cpu className={`w-4 h-4 ${isLight ? 'text-purple-600' : 'text-purple-400'}`} />
                      <h3 className={`text-xs font-bold uppercase tracking-wider ${
                        isLight ? 'text-slate-900' : 'text-slate-200'
                      }`}>
                        {tr('Custos por Categoria de Serviço', 'Costs by Service Category', 'Costos por Categoría de Servicio')}
                      </h3>
                    </div>
                    <span className={`text-[10px] font-semibold ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                      {tr('Camadas da Aplicação', 'Application Layers', 'Capas de la Aplicación')}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {Object.keys(costReport.byCategory).map((cat) => {
                      const cost = costReport.byCategory[cat] || 0;
                      const count = costReport.byCategoryCount[cat] || 0;
                      const pct = costReport.totalMonthly > 0
                        ? Math.round((cost / costReport.totalMonthly) * 100)
                        : 0;

                      return (
                        <div key={cat} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <div className="flex items-center space-x-2">
                              <span className={`text-xs font-bold capitalize ${isLight ? 'text-slate-800' : 'text-slate-200'}`}>
                                {getCategoryLabel(cat)}
                              </span>
                              <span className={`text-[10px] font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                                ({count} {tr('nós', 'nodes', 'nodos')})
                              </span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className={`font-bold ${isLight ? 'text-slate-900' : 'text-slate-100'}`}>
                                {formatCost(cost)}/{tr('mês', 'mo', 'mes')}
                              </span>
                              <span className={`text-[10px] font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                                ({pct}%)
                              </span>
                            </div>
                          </div>
                          <div className={`w-full h-2 rounded-full overflow-hidden ${
                            isLight ? 'bg-slate-200' : 'bg-white/10'
                          }`}>
                            <div
                              className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all duration-500"
                              style={{ width: `${Math.max(pct, cost > 0 ? 3 : 0)}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}

                    {Object.keys(costReport.byCategory).length === 0 && (
                      <p className={`text-xs text-center py-3 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                        {tr('Nenhuma categoria computada.', 'No categories computed.', 'Ninguna categoría calculada.')}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Itemized Resource Table for Current Architecture */}
              <div className={`border rounded-2xl p-5 ${
                isLight ? 'bg-white border-slate-200 shadow-sm' : 'bg-black/20 border-white/10'
              }`}>
                {/* Table Header & Controls */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div>
                    <h3 className={`text-xs font-bold uppercase tracking-wider ${
                      isLight ? 'text-slate-950' : 'text-slate-200'
                    }`}>
                      {tr('Detalhamento de Recursos e Custos da Arquitetura', 'Architecture Resource & Cost Breakdown', 'Detalle de Recursos y Costos de la Arquitectura')}
                    </h3>
                    <p className={`text-[11px] ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                      {tr(
                        `Listagem individual de todos os nós presentes no canvas (${filteredItems.length} de ${costReport.items.length} itens)`,
                        `Individual listing of all nodes on the canvas (${filteredItems.length} of ${costReport.items.length} items)`,
                        `Listado individual de todos los nodos presentes en el lienzo (${filteredItems.length} de ${costReport.items.length} elementos)`
                      )}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {/* Search */}
                    <div className={`flex items-center space-x-1.5 border px-2.5 py-1 rounded-lg text-xs ${
                      isLight ? 'bg-slate-50 border-slate-300 text-slate-800' : 'bg-white/5 border-white/10 text-slate-200'
                    }`}>
                      <Search className={`w-3.5 h-3.5 ${isLight ? 'text-slate-500' : 'text-slate-400'}`} />
                      <input
                        type="text"
                        placeholder={tr('Buscar recurso...', 'Search resource...', 'Buscar recurso...')}
                        value={resourceSearch}
                        onChange={(e) => setResourceSearch(e.target.value)}
                        className="bg-transparent outline-none text-xs w-32 placeholder:text-slate-400"
                      />
                      {resourceSearch && (
                        <button onClick={() => setResourceSearch('')} className="text-slate-400 hover:text-slate-200">
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </div>

                    {/* Filter Provider */}
                    <select
                      value={providerFilter}
                      onChange={(e) => setProviderFilter(e.target.value as any)}
                      className={`border rounded-lg px-2.5 py-1 text-xs outline-none font-semibold ${
                        isLight ? 'bg-slate-50 border-slate-300 text-slate-800' : 'bg-[#1a1d24] border-white/10 text-slate-200'
                      }`}
                    >
                      <option value="all">{tr('Todos Provedores', 'All Providers', 'Todos los Proveedores')}</option>
                      <option value="aws">AWS</option>
                      <option value="azure">Azure</option>
                      <option value="gcp">GCP</option>
                      <option value="oci">OCI</option>
                      <option value="magalu">MGC</option>
                      <option value="huawei">Huawei Cloud</option>
                      <option value="alibaba">Alibaba Cloud</option>
                      <option value="generic">{tr('Genérico', 'Generic', 'Genérico')}</option>
                    </select>

                    {/* Filter Category */}
                    <select
                      value={categoryFilter}
                      onChange={(e) => setCategoryFilter(e.target.value)}
                      className={`border rounded-lg px-2.5 py-1 text-xs outline-none font-semibold ${
                        isLight ? 'bg-slate-50 border-slate-300 text-slate-800' : 'bg-[#1a1d24] border-white/10 text-slate-200'
                      }`}
                    >
                      <option value="all">{tr('Todas Categorias', 'All Categories', 'Todas las Categorías')}</option>
                      <option value="compute">{tr('Computação', 'Compute', 'Cómputo')}</option>
                      <option value="database">{tr('Bancos de Dados', 'Databases', 'Bases de Datos')}</option>
                      <option value="storage">{tr('Armazenamento', 'Storage', 'Almacenamiento')}</option>
                      <option value="networking">{tr('Rede', 'Networking', 'Red')}</option>
                      <option value="ai">{tr('IA', 'AI', 'IA')}</option>
                      <option value="security">{tr('Segurança', 'Security', 'Seguridad')}</option>
                      <option value="analytics">{tr('Analytics', 'Analytics', 'Analítica')}</option>
                    </select>
                  </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                  <table className={`w-full text-left text-xs ${
                    isLight ? 'text-slate-800' : 'text-slate-300'
                  }`}>
                    <thead className={`font-bold uppercase text-[10px] border-b ${
                      isLight ? 'bg-slate-100 text-slate-800 border-slate-200' : 'bg-white/5 text-slate-400 border-white/10'
                    }`}>
                      <tr>
                        <th className="p-3">{tr('Recurso', 'Resource', 'Recurso')}</th>
                        <th className="p-3">{tr('Provedor', 'Provider', 'Proveedor')}</th>
                        <th className="p-3">{tr('Categoria', 'Category', 'Categoría')}</th>
                        <th className="p-3">{tr('Especificações & Dimensionamento', 'Specs & Sizing', 'Especificaciones y Dimensionamiento')}</th>
                        <th className="p-3 text-right">{tr('Custo Mensal', 'Monthly Cost', 'Costo Mensual')} ({currency})</th>
                        <th className="p-3 text-right">{tr('Custo Anual', 'Annual Cost', 'Costo Anual')} ({currency})</th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y ${
                      isLight ? 'divide-slate-200' : 'divide-white/5'
                    }`}>
                      {filteredItems.map((item) => {
                        const badge = getProviderBadge(item.provider);
                        return (
                          <tr key={item.nodeId} className={isLight ? 'hover:bg-slate-50' : 'hover:bg-white/5'}>
                            <td className="p-3 font-semibold">
                              <div className="flex items-center space-x-2">
                                <span className={isLight ? 'text-slate-950 font-bold' : 'text-slate-100'}>
                                  {item.nodeName}
                                </span>
                              </div>
                            </td>
                            <td className="p-3">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold border uppercase ${badge.bg}`}>
                                {item.provider === 'magalu' ? 'MGC' : item.provider === 'huawei' ? 'Huawei' : item.provider === 'alibaba' ? 'Alibaba' : item.provider}
                              </span>
                            </td>
                            <td className="p-3 uppercase text-[10px] font-semibold">
                              <span className={isLight ? 'text-slate-700' : 'text-slate-400'}>
                                {getCategoryLabel(item.category)}
                              </span>
                            </td>
                            <td className={`p-3 font-mono text-[11px] ${isLight ? 'text-slate-700 font-medium' : 'text-slate-400'}`}>
                              {item.details}
                            </td>
                            <td className={`p-3 font-bold text-right ${
                              item.monthlyCost === 0
                                ? isLight ? 'text-slate-400 font-normal' : 'text-slate-500 font-normal'
                                : isLight ? 'text-amber-700 font-black' : 'text-amber-400 font-bold'
                            }`}>
                              {formatCost(item.monthlyCost)}
                            </td>
                            <td className={`p-3 text-right ${
                              item.annualCost === 0
                                ? isLight ? 'text-slate-400' : 'text-slate-500'
                                : isLight ? 'text-slate-800 font-semibold' : 'text-slate-300'
                            }`}>
                              {formatCost(item.annualCost)}
                            </td>
                          </tr>
                        );
                      })}

                      {filteredItems.length === 0 && (
                        <tr>
                          <td colSpan={6} className={`text-center py-8 text-xs ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                            {tr('Nenhum recurso encontrado com os filtros aplicados.', 'No resources found matching the active filters.', 'No se encontraron recursos con los filtros aplicados.')}
                          </td>
                        </tr>
                      )}
                    </tbody>
                    {filteredItems.length > 0 && (
                      <tfoot className={`font-bold border-t ${
                        isLight ? 'bg-slate-100/90 border-slate-300 text-slate-900' : 'bg-white/5 border-white/10 text-slate-100'
                      }`}>
                        <tr>
                          <td colSpan={4} className="p-3 text-right uppercase text-[11px]">
                            {tr('Subtotal Itens Visíveis', 'Visible Items Subtotal', 'Subtotal Elementos Visibles')} ({filteredItems.length}):
                          </td>
                          <td className={`p-3 text-right font-black text-sm ${isLight ? 'text-amber-700' : 'text-amber-400'}`}>
                            {formatCost(filteredTotalMonthly)}
                          </td>
                          <td className="p-3 text-right font-bold text-sm">
                            {formatCost(filteredTotalAnnual)}
                          </td>
                        </tr>
                      </tfoot>
                    )}
                  </table>
                </div>

                {/* Footnote on methodology */}
                <div className={`mt-3 pt-3 border-t flex items-center space-x-2 text-[11px] ${
                  isLight ? 'border-slate-200 text-slate-500' : 'border-white/5 text-slate-500'
                }`}>
                  <Info className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {tr(
                      'Custos calculados com base On-Demand para 730 horas/mês contínuas. Recursos lógicos (ex: IAM Roles, VPC Peering, Subnets e Simuladores Locais) são calculados com custo zero.',
                      'Costs calculated on an On-Demand basis for 730 continuous hours/month. Logical resources (e.g., IAM Roles, VPC Peering, Subnets, and Local Simulators) are priced at zero.',
                      'Costos calculados en base On-Demand para 730 horas/mes continuas. Recursos lógicos (ej: IAM Roles, VPC Peering, Subredes y Simuladores Locales) tienen costo cero.'
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            OPTION 2: COMPARATIVO DE PROVEDORES (MULTI-CLOUD BENCHMARK)
           ========================================================================= */}
        {viewMode === 'comparison' && (
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Executive KPI Cards for Benchmark */}
            <div className={`p-5 border-b grid grid-cols-4 gap-4 ${
              isLight ? 'bg-slate-100/70 border-slate-200' : 'bg-black/30 border-white/10'
            }`}>
              {/* Campeão de Economia */}
              <div className={`border rounded-xl p-3.5 ${
                isLight ? 'bg-emerald-50/60 border-emerald-200 shadow-sm' : 'bg-emerald-950/20 border-emerald-500/30'
              }`}>
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${
                    isLight ? 'text-emerald-900' : 'text-emerald-400'
                  }`}>
                    🏆 {tr('Provedor Mais Econômico', 'Most Cost-Effective Provider', 'Proveedor Más Económico')}
                  </span>
                  <div className={`p-1 rounded ${isLight ? 'bg-emerald-200 text-emerald-800' : 'bg-emerald-500/20 text-emerald-300'}`}>
                    <Award className="w-3.5 h-3.5" />
                  </div>
                </div>
                <span className={`text-xl font-black mt-1 block truncate ${
                  isLight ? 'text-emerald-800' : 'text-emerald-300'
                }`}>
                  {costReport.cheapestProvider.name}
                </span>
                <span className={`text-[10px] block mt-0.5 font-bold ${
                  isLight ? 'text-emerald-700' : 'text-emerald-400'
                }`}>
                  {formatCost(costReport.cheapestProvider.monthlyCost)}/{tr('mês', 'mo', 'mes')} ({tr('~24% menor que a média', '~24% below average', '~24% menor que el promedio')})
                </span>
              </div>

              {/* Melhor Custo-Benefício p/ IA & Cloud Native */}
              <div className={`border rounded-xl p-3.5 ${
                isLight ? 'bg-blue-50/60 border-blue-200 shadow-sm' : 'bg-blue-950/20 border-blue-500/30'
              }`}>
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${
                    isLight ? 'text-blue-900' : 'text-blue-400'
                  }`}>
                    ⚡ {tr('Melhor p/ IA & Modern Apps', 'Best for AI & Modern Apps', 'Mejor para IA y Apps Modernas')}
                  </span>
                  <div className={`p-1 rounded ${isLight ? 'bg-blue-200 text-blue-800' : 'bg-blue-500/20 text-blue-300'}`}>
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                </div>
                <span className={`text-xl font-black mt-1 block truncate ${
                  isLight ? 'text-blue-800' : 'text-blue-300'
                }`}>
                  Google Cloud Platform (GCP)
                </span>
                <span className={`text-[10px] block mt-0.5 ${
                  isLight ? 'text-blue-700' : 'text-blue-400'
                }`}>
                  {formatCost(costReport.multiCloudComparison.gcpMonthly)}/{tr('mês', 'mo', 'mes')} • Scale-to-Zero & Gemini
                </span>
              </div>

              {/* Economia Potencial Máxima */}
              <div className={`border rounded-xl p-3.5 ${
                isLight ? 'bg-white border-slate-200 shadow-sm' : 'bg-white/5 border-white/10'
              }`}>
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${
                    isLight ? 'text-slate-700' : 'text-slate-400'
                  }`}>
                    {tr('Economia Potencial Máxima', 'Max Potential Savings', 'Ahorro Potencial Máximo')}
                  </span>
                  <div className={`p-1 rounded ${isLight ? 'bg-purple-100 text-purple-700' : 'bg-purple-500/20 text-purple-400'}`}>
                    <TrendingDown className="w-3.5 h-3.5" />
                  </div>
                </div>
                <span className={`text-2xl font-black mt-1 block ${
                  isLight ? 'text-purple-700' : 'text-purple-400'
                }`}>
                  {formatCost(costReport.maxSavingsMonthly)}/{tr('mês', 'mo', 'mes')}
                </span>
                <span className={`text-[10px] block mt-0.5 ${
                  isLight ? 'text-slate-600 font-medium' : 'text-slate-500'
                }`}>
                  {tr(
                    `Até ${formatCost(costReport.maxSavingsAnnual)} de economia por ano`,
                    `Up to ${formatCost(costReport.maxSavingsAnnual)} in annual savings`,
                    `Hasta ${formatCost(costReport.maxSavingsAnnual)} de ahorro anual`
                  )}
                </span>
              </div>

              {/* Média de Mercado */}
              <div className={`border rounded-xl p-3.5 ${
                isLight ? 'bg-white border-slate-200 shadow-sm' : 'bg-white/5 border-white/10'
              }`}>
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${
                    isLight ? 'text-slate-700' : 'text-slate-400'
                  }`}>
                    {tr('Média de Mercado', 'Market Average', 'Promedio de Mercado')}
                  </span>
                  <div className={`p-1 rounded ${isLight ? 'bg-slate-100 text-slate-700' : 'bg-white/10 text-slate-300'}`}>
                    <Scale className="w-3.5 h-3.5" />
                  </div>
                </div>
                <span className={`text-2xl font-black mt-1 block ${
                  isLight ? 'text-slate-900' : 'text-slate-100'
                }`}>
                  {formatCost(
                    Math.round(
                      ((costReport.multiCloudComparison.awsMonthly +
                        costReport.multiCloudComparison.azureMonthly +
                        costReport.multiCloudComparison.gcpMonthly +
                        costReport.multiCloudComparison.ociMonthly) /
                        4) *
                        100
                    ) / 100
                  )}
                </span>
                <span className={`text-[10px] block mt-0.5 ${
                  isLight ? 'text-slate-600 font-medium' : 'text-slate-500'
                }`}>
                  {tr('Custo médio das 4 clouds para este porte', 'Average cost across 4 clouds for this size', 'Costo promedio de las 4 nubes para este tamaño')}
                </span>
              </div>
            </div>

            {/* Scrollable Body: Comparison Cards, Visual Bar Chart, Category Comparison, Commitments */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
              {/* Context Banner */}
              <div className={`p-4 rounded-xl border flex items-center justify-between ${
                isLight ? 'bg-blue-50/70 border-blue-200 text-blue-900' : 'bg-blue-950/30 border-blue-500/20 text-blue-300'
              }`}>
                <div className="flex items-center space-x-3">
                  <Info className="w-5 h-5 shrink-0" />
                  <p className="text-xs leading-relaxed">
                    <strong>{tr('Simulação de Carga Equivalente:', 'Equivalent Workload Simulation:', 'Simulación de Carga Equivalente:')}</strong>{' '}
                    {tr(
                      `Comparamos o custo de provisionar a mesma especificação (vCPUs, memória, discos, bancos e redes) da sua arquitetura em cada provedor. O valor da sua Arquitetura Atual é de ${formatCost(costReport.totalMonthly)}/mês.`,
                      `We compare the cost of provisioning the same specs (vCPUs, memory, disks, databases, and networks) of your architecture on each provider. Your Current Architecture is ${formatCost(costReport.totalMonthly)}/mo.`,
                      `Comparamos el costo de aprovisionar la misma especificación (vCPUs, memoria, discos, bases y redes) de tu arquitectura en cada proveedor. Tu Arquitectura Actual cuesta ${formatCost(costReport.totalMonthly)}/mes.`
                    )}
                  </p>
                </div>
                <span className={`px-2 py-1 rounded-md text-[10px] font-bold shrink-0 border ml-3 ${
                  isLight ? 'bg-white text-blue-800 border-blue-300' : 'bg-black/40 text-blue-200 border-blue-500/30'
                }`}>
                  {tr('Benchmark 100% Automatizado', '100% Automated Benchmark', 'Benchmark 100% Automatizado')}
                </span>
              </div>

              {/* 4 Provider Comparison Cards Side by Side */}
              <div className="grid grid-cols-4 gap-4">
                {costReport.providerComparisons.map((p) => {
                  const isCheapest = p.provider === costReport.cheapestProvider.provider;
                  const borderClass =
                    p.provider === 'aws'
                      ? 'border-amber-500'
                      : p.provider === 'azure'
                      ? 'border-sky-500'
                      : p.provider === 'gcp'
                      ? 'border-emerald-500'
                      : 'border-red-500';

                  const badgeBg =
                    p.provider === 'aws'
                      ? isLight ? 'bg-amber-100 text-amber-900 border-amber-300' : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                      : p.provider === 'azure'
                      ? isLight ? 'bg-sky-100 text-sky-900 border-sky-300' : 'bg-sky-500/20 text-sky-300 border-sky-500/30'
                      : p.provider === 'gcp'
                      ? isLight ? 'bg-emerald-100 text-emerald-900 border-emerald-300' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                      : isLight ? 'bg-red-100 text-red-900 border-red-300' : 'bg-red-500/20 text-red-300 border-red-500/30';

                  return (
                    <div
                      key={p.provider}
                      className={`border-t-4 ${borderClass} border-x border-b rounded-2xl p-4 flex flex-col justify-between ${
                        isLight ? 'bg-white border-slate-200 shadow-sm' : 'bg-black/25 border-white/10'
                      }`}
                    >
                      <div>
                        {/* Header */}
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className={`text-sm font-bold ${isLight ? 'text-slate-950' : 'text-slate-100'}`}>
                              {p.name.split(' ')[0]}
                            </h4>
                            <span className={`text-[10px] font-semibold ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                              {p.name}
                            </span>
                          </div>
                          {isCheapest && (
                            <span className="text-[10px] bg-emerald-500 text-slate-950 font-black px-1.5 py-0.5 rounded shadow">
                              {tr('ECONÔMICO', 'BEST VALUE', 'ECONÓMICO')}
                            </span>
                          )}
                        </div>

                        {/* Badge / Subtitle */}
                        <div className="mt-2">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border inline-block ${badgeBg}`}>
                            {p.badge}
                          </span>
                        </div>

                        {/* Main Pricing */}
                        <div className="mt-3.5 pt-3 border-t border-slate-200/60 dark:border-white/10">
                          <span className={`text-[10px] uppercase font-bold tracking-wider block ${
                            isLight ? 'text-slate-500' : 'text-slate-400'
                          }`}>
                            {tr('Mensal On-Demand', 'Monthly On-Demand', 'Mensual On-Demand')}
                          </span>
                          <span className={`text-2xl font-black mt-0.5 block ${
                            p.provider === 'aws' ? (isLight ? 'text-amber-700' : 'text-amber-400') :
                            p.provider === 'azure' ? (isLight ? 'text-sky-700' : 'text-sky-400') :
                            p.provider === 'gcp' ? (isLight ? 'text-emerald-700' : 'text-emerald-400') :
                            (isLight ? 'text-red-700' : 'text-red-400')
                          }`}>
                            {formatCost(p.monthlyCost)}
                          </span>
                          <span className={`text-[10px] block ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                            {formatCost(p.annualCost)} / {tr('ano', 'yr', 'año')}
                          </span>
                        </div>

                        {/* Comparison with Current Architecture */}
                        <div className={`mt-2.5 px-2.5 py-1.5 rounded-lg text-[11px] flex items-center justify-between ${
                          p.diffPercentage < 0
                            ? isLight ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-emerald-950/40 text-emerald-300 border border-emerald-500/20'
                            : p.diffPercentage > 0
                            ? isLight ? 'bg-amber-50 text-amber-800 border border-amber-200' : 'bg-amber-950/40 text-amber-300 border border-amber-500/20'
                            : isLight ? 'bg-slate-100 text-slate-700' : 'bg-white/5 text-slate-300'
                        }`}>
                          <span className="font-medium">{tr('vs Arquitetura Atual:', 'vs Current Architecture:', 'vs Arquitectura Actual:')}</span>
                          <span className="font-bold">
                            {p.diffPercentage === 0 ? tr('Equivalente', 'Equivalent', 'Equivalente') : `${p.diffPercentage > 0 ? '+' : ''}${p.diffPercentage}%`}
                          </span>
                        </div>

                        {/* Highlights */}
                        <div className="mt-3 space-y-1.5">
                          <span className={`text-[10px] font-bold uppercase tracking-wider block ${
                            isLight ? 'text-slate-600' : 'text-slate-400'
                          }`}>
                            {tr('Diferenciais:', 'Highlights:', 'Diferenciales:')}
                          </span>
                          {p.highlights.map((h, idx) => (
                            <div key={idx} className="flex items-start space-x-1.5 text-[11px] leading-tight">
                              <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                                p.provider === 'aws' ? 'text-amber-500' :
                                p.provider === 'azure' ? 'text-sky-500' :
                                p.provider === 'gcp' ? 'text-emerald-500' : 'text-red-500'
                              }`} />
                              <span className={isLight ? 'text-slate-700' : 'text-slate-300'}>
                                {h}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Best for footer */}
                      <div className={`mt-4 pt-3 border-t text-[11px] rounded-lg p-2 ${
                        isLight ? 'bg-slate-50 border-slate-200 text-slate-600' : 'bg-white/5 border-white/10 text-slate-400'
                      }`}>
                        <span className="font-bold block text-[10px] uppercase text-slate-400">{tr('Ideal Para:', 'Best For:', 'Ideal Para:')}</span>
                        <span className="line-clamp-2">{p.bestFor}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Visual Comparative Bar Chart */}
              <div className={`border rounded-2xl p-5 ${
                isLight ? 'bg-white border-slate-200 shadow-sm' : 'bg-black/20 border-white/10'
              }`}>
                <div className="flex items-center space-x-2 mb-4">
                  <TrendingDown className={`w-4 h-4 ${isLight ? 'text-emerald-600' : 'text-emerald-400'}`} />
                  <h3 className={`text-xs font-bold uppercase tracking-wider ${
                    isLight ? 'text-slate-900' : 'text-slate-200'
                  }`}>
                    {tr('Comparativo Visual de Preço Mensal (Proporcional)', 'Visual Monthly Price Comparison (Proportional)', 'Comparativo Visual de Precio Mensual (Proporcional)')}
                  </h3>
                </div>

                <div className="space-y-3.5">
                  {/* Current Architecture Row */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className={`font-bold flex items-center space-x-1.5 ${
                        isLight ? 'text-slate-900' : 'text-slate-100'
                      }`}>
                        <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block"></span>
                        <span>{tr('Arquitetura Atual (Configurada no Canvas)', 'Current Architecture (Configured on Canvas)', 'Arquitectura Actual (Configurada en el Lienzo)')}</span>
                      </span>
                      <span className={`font-black ${isLight ? 'text-blue-700' : 'text-blue-400'}`}>
                        {formatCost(costReport.totalMonthly)} / {tr('mês', 'mo', 'mes')}
                      </span>
                    </div>
                    <div className={`w-full h-3 rounded-full overflow-hidden ${
                      isLight ? 'bg-slate-100' : 'bg-white/5'
                    }`}>
                      <div
                        className="h-full bg-blue-500 rounded-full transition-all duration-500"
                        style={{
                          width: `${Math.min(100, Math.max(5, (costReport.totalMonthly / maxComparisonVal) * 100))}%`
                        }}
                      />
                    </div>
                  </div>

                  {/* Provider rows */}
                  {costReport.providerComparisons.map((p) => {
                    const pct = Math.min(100, Math.max(5, (p.monthlyCost / maxComparisonVal) * 100));
                    const barColor =
                      p.provider === 'aws'
                        ? 'bg-amber-500'
                        : p.provider === 'azure'
                        ? 'bg-sky-500'
                        : p.provider === 'gcp'
                        ? 'bg-emerald-500'
                        : 'bg-red-500';

                    return (
                      <div key={p.provider} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className={`font-bold flex items-center space-x-1.5 ${
                            isLight ? 'text-slate-800' : 'text-slate-200'
                          }`}>
                            <span className={`w-2.5 h-2.5 rounded-full ${barColor} inline-block`}></span>
                            <span>{p.name}</span>
                          </span>
                          <span className={`font-black ${
                            p.provider === 'aws' ? (isLight ? 'text-amber-700' : 'text-amber-400') :
                            p.provider === 'azure' ? (isLight ? 'text-sky-700' : 'text-sky-400') :
                            p.provider === 'gcp' ? (isLight ? 'text-emerald-700' : 'text-emerald-400') :
                            (isLight ? 'text-red-700' : 'text-red-400')
                          }`}>
                            {formatCost(p.monthlyCost)} / {tr('mês', 'mo', 'mes')}
                          </span>
                        </div>
                        <div className={`w-full h-3 rounded-full overflow-hidden ${
                          isLight ? 'bg-slate-100' : 'bg-white/5'
                        }`}>
                          <div
                            className={`h-full ${barColor} rounded-full transition-all duration-500`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Category-by-Category Benchmark Table */}
              <div className={`border rounded-2xl p-5 ${
                isLight ? 'bg-white border-slate-200 shadow-sm' : 'bg-black/20 border-white/10'
              }`}>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className={`text-xs font-bold uppercase tracking-wider ${
                      isLight ? 'text-slate-950' : 'text-slate-200'
                    }`}>
                      {tr('Benchmark Categoria a Categoria', 'Category-by-Category Benchmark', 'Benchmark Categoría por Categoría')}
                    </h3>
                    <p className={`text-[11px] ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                      {tr('Estimativa de custo por tipo de serviço comparando os provedores', 'Cost estimate by service type comparing providers', 'Estimación de costo por tipo de servicio comparando proveedores')}
                    </p>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className={`w-full text-left text-xs ${
                    isLight ? 'text-slate-800' : 'text-slate-300'
                  }`}>
                    <thead className={`font-bold uppercase text-[10px] border-b ${
                      isLight ? 'bg-slate-100 text-slate-800 border-slate-200' : 'bg-white/5 text-slate-400 border-white/10'
                    }`}>
                      <tr>
                        <th className="p-3">{tr('Categoria de Serviço', 'Service Category', 'Categoría de Servicio')}</th>
                        <th className="p-3 text-right">{tr('Atual', 'Current', 'Actual')} ({currency})</th>
                        <th className="p-3 text-right text-amber-600">AWS ({currency})</th>
                        <th className="p-3 text-right text-sky-600">Azure ({currency})</th>
                        <th className="p-3 text-right text-emerald-600">GCP ({currency})</th>
                        <th className="p-3 text-right text-red-600">OCI ({currency})</th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y ${
                      isLight ? 'divide-slate-200' : 'divide-white/5'
                    }`}>
                      {costReport.categoryComparisons.map((c) => (
                        <tr key={c.category} className={isLight ? 'hover:bg-slate-50' : 'hover:bg-white/5'}>
                          <td className={`p-3 font-semibold ${isLight ? 'text-slate-900' : 'text-slate-100'}`}>
                            {getCategoryLabel(c.category)}
                          </td>
                          <td className="p-3 text-right font-mono font-bold">
                            {formatCost(c.currentCost)}
                          </td>
                          <td className="p-3 text-right font-mono text-amber-600 font-semibold">
                            {formatCost(c.awsCost)}
                          </td>
                          <td className="p-3 text-right font-mono text-sky-600 font-semibold">
                            {formatCost(c.azureCost)}
                          </td>
                          <td className="p-3 text-right font-mono text-emerald-600 font-semibold">
                            {formatCost(c.gcpCost)}
                          </td>
                          <td className="p-3 text-right font-mono text-red-600 font-bold">
                            {formatCost(c.ociCost)}
                          </td>
                        </tr>
                      ))}

                      {costReport.categoryComparisons.length === 0 && (
                        <tr>
                          <td colSpan={6} className={`text-center py-6 text-xs ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                            {tr('Adicione recursos no diagrama para gerar o benchmark por categoria.', 'Add resources to the diagram to generate the category benchmark.', 'Añade recursos al diagrama para generar el benchmark por categoría.')}
                          </td>
                        </tr>
                      )}
                    </tbody>
                    <tfoot className={`font-bold border-t ${
                      isLight ? 'bg-slate-100 text-slate-900 border-slate-300' : 'bg-white/5 text-slate-100 border-white/10'
                    }`}>
                      <tr>
                        <td className="p-3 uppercase text-[11px]">{tr('Total Mensal Estimado:', 'Estimated Monthly Total:', 'Total Mensual Estimado:')}</td>
                        <td className="p-3 text-right font-black">{formatCost(costReport.totalMonthly)}</td>
                        <td className="p-3 text-right font-black text-amber-600">{formatCost(costReport.multiCloudComparison.awsMonthly)}</td>
                        <td className="p-3 text-right font-black text-sky-600">{formatCost(costReport.multiCloudComparison.azureMonthly)}</td>
                        <td className="p-3 text-right font-black text-emerald-600">{formatCost(costReport.multiCloudComparison.gcpMonthly)}</td>
                        <td className="p-3 text-right font-black text-red-600">{formatCost(costReport.multiCloudComparison.ociMonthly)}</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>

              {/* TCO Commitments Table (Savings Plans / Reserved Instances) */}
              <div className={`border rounded-2xl p-5 ${
                isLight ? 'bg-white border-slate-200 shadow-sm' : 'bg-black/20 border-white/10'
              }`}>
                <div className="flex items-center space-x-2 mb-2">
                  <ShieldCheck className={`w-4 h-4 ${isLight ? 'text-blue-600' : 'text-blue-400'}`} />
                  <h3 className={`text-xs font-bold uppercase tracking-wider ${
                    isLight ? 'text-slate-900' : 'text-slate-200'
                  }`}>
                    {tr('Simulação de Compromissos de Longo Prazo (Savings Plans & Reserved Instances)', 'Long-Term Commitment Simulation (Savings Plans & Reserved Instances)', 'Simulación de Compromisos a Largo Plazo (Savings Plans y Reserved Instances)')}
                  </h3>
                </div>
                <p className={`text-[11px] mb-4 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                  {tr('Economia obtida ao assumir compromissos contratuais de 1 ou 3 anos com cada provedor', 'Savings achieved by committing to 1-year or 3-year contracts with each provider', 'Ahorro obtenido al asumir compromisos contractuales de 1 o 3 años con cada proveedor')}
                </p>

                <div className="grid grid-cols-4 gap-4">
                  {costReport.providerComparisons.map((p) => (
                    <div
                      key={p.provider}
                      className={`border rounded-xl p-3.5 ${
                        isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/10'
                      }`}
                    >
                      <span className={`text-xs font-bold block ${isLight ? 'text-slate-900' : 'text-slate-200'}`}>
                        {p.name.split(' ')[0]}
                      </span>

                      <div className="mt-2.5 space-y-2 text-xs">
                        <div className="flex justify-between">
                          <span className={isLight ? 'text-slate-600' : 'text-slate-400'}>On-Demand:</span>
                          <span className="font-bold">{formatCost(p.monthlyCost)}</span>
                        </div>
                        <div className="flex justify-between text-emerald-600 font-bold">
                          <span>{tr('1 Ano (~30% desc):', '1 Year (~30% off):', '1 Año (~30% desc):')}</span>
                          <span>{formatCost(p.commitment1YrMonthly)}</span>
                        </div>
                        <div className="flex justify-between text-emerald-700 font-black">
                          <span>{tr('3 Anos (~55% desc):', '3 Years (~55% off):', '3 Años (~55% desc):')}</span>
                          <span>{formatCost(p.commitment3YrMonthly)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
