import * as XLSX from 'xlsx';
import { DiagramState } from '../types';
import { calculateTotalCost } from './costCalculator';

export interface SpreadsheetExportOptions {
  currency?: 'USD' | 'BRL';
  exchangeRate?: number;
}

const DEFAULT_EXCHANGE_RATE = 5.6;

const formatProviderLabel = (provider?: string): string => {
  if (!provider) return 'GENERIC';
  const norm = provider.toLowerCase();
  if (norm === 'magalu') return 'MGC';
  if (norm === 'huawei') return 'HUAWEI CLOUD';
  if (norm === 'alibaba') return 'ALIBABA CLOUD';
  if (norm === 'onprem') return 'ON-PREMISE';
  return provider.toUpperCase();
};

const sanitizeFilename = (title?: string): string => {
  const base = (title || 'arquitetura-multicloud')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return base || 'arquitetura-multicloud';
};

/**
 * Prevents spreadsheet formula injection (CSV/Excel injection) on user-authored text fields
 * while preserving numeric values untouched.
 */
const safeCellText = (value: unknown): string => {
  if (value === null || value === undefined) return '';
  const str = String(value);
  if (/^[=+\-@\t\r]/.test(str)) {
    return `'${str}`;
  }
  return str;
};

const csvEscape = (value: unknown): string => {
  if (value === null || value === undefined) return '""';
  if (typeof value === 'number') {
    return Number.isFinite(value) ? String(value) : '0';
  }
  const safe = safeCellText(value).replace(/"/g, '""');
  return `"${safe}"`;
};

const round2 = (n: number): number => Math.round(n * 100) / 100;

/**
 * Auto-sizes columns for an XLSX worksheet based on header & cell content length.
 */
const autoFitColumns = (rows: Record<string, unknown>[]): XLSX.ColInfo[] => {
  if (rows.length === 0) return [];
  const headers = Object.keys(rows[0]);
  return headers.map((header) => {
    let maxLen = header.length;
    for (const row of rows) {
      const val = row[header];
      const len = val === null || val === undefined ? 0 : String(val).length;
      if (len > maxLen) maxLen = len;
    }
    return { wch: Math.min(Math.max(maxLen + 3, 12), 48) };
  });
};

const buildArchitectureRows = (diagram: DiagramState, exchangeRate: number) => {
  const costReport = calculateTotalCost(diagram.nodes);
  const costByNodeId = new Map(costReport.items.map((item) => [item.nodeId, item]));
  const containerById = new Map((diagram.containers || []).map((c) => [c.id, c]));
  const nodeById = new Map((diagram.nodes || []).map((n) => [n.id, n]));

  // 1. Resumo rows (key-value + breakdown)
  const summaryRows: Array<Record<string, string | number>> = [
    { Secao: 'Projeto', Campo: 'Título da Arquitetura', Valor: safeCellText(diagram.title || 'Sem Título') },
    { Secao: 'Projeto', Campo: 'Versão', Valor: safeCellText(diagram.version || 'v1.0') },
    { Secao: 'Projeto', Campo: 'Descrição', Valor: safeCellText(diagram.description || '') },
    { Secao: 'Projeto', Campo: 'Provedor Principal', Valor: formatProviderLabel(diagram.primaryProvider) },
    { Secao: 'Metadados', Campo: 'Projeto', Valor: safeCellText(diagram.metadata?.project || '') },
    { Secao: 'Metadados', Campo: 'Autor', Valor: safeCellText(diagram.metadata?.author || '') },
    { Secao: 'Metadados', Campo: 'Cargo / Papel', Valor: safeCellText(diagram.metadata?.role || '') },
    { Secao: 'Metadados', Campo: 'Empresa', Valor: safeCellText(diagram.metadata?.company || '') },
    { Secao: 'Metadados', Campo: 'Data', Valor: safeCellText(diagram.metadata?.date || '') },
    { Secao: 'Exportação', Campo: 'Exportado em', Valor: new Date().toISOString() },
    { Secao: 'Totais', Campo: 'Total de Recursos (Nós)', Valor: diagram.nodes.length },
    { Secao: 'Totais', Campo: 'Total de Redes / Containers', Valor: (diagram.containers || []).length },
    { Secao: 'Totais', Campo: 'Total de Conexões', Valor: (diagram.links || []).length },
    { Secao: 'Custos', Campo: 'Custo Mensal Total (USD)', Valor: round2(costReport.totalMonthly) },
    { Secao: 'Custos', Campo: 'Custo Anual Total (USD)', Valor: round2(costReport.totalAnnual) },
    { Secao: 'Custos', Campo: 'Taxa de Câmbio (USD → BRL)', Valor: round2(exchangeRate) },
    { Secao: 'Custos', Campo: 'Custo Mensal Total (BRL)', Valor: round2(costReport.totalMonthly * exchangeRate) },
    { Secao: 'Custos', Campo: 'Custo Anual Total (BRL)', Valor: round2(costReport.totalAnnual * exchangeRate) }
  ];

  Object.entries(costReport.byProvider).forEach(([prov, monthlyUsd]) => {
    summaryRows.push({
      Secao: 'Resumo por Provedor',
      Campo: `${formatProviderLabel(prov)} (${costReport.byProviderCount[prov] || 0} recursos) — Mensal (USD)`,
      Valor: round2(monthlyUsd)
    });
  });

  Object.entries(costReport.byCategory).forEach(([cat, monthlyUsd]) => {
    summaryRows.push({
      Secao: 'Resumo por Categoria',
      Campo: `${cat.toUpperCase()} (${costReport.byCategoryCount[cat] || 0} recursos) — Mensal (USD)`,
      Valor: round2(monthlyUsd)
    });
  });

  // 2. Recursos (Nodes + Specs + Costs)
  const resourceRows = diagram.nodes.map((node) => {
    const cost = costByNodeId.get(node.id);
    const container = node.containerId ? containerById.get(node.containerId) : undefined;
    const monthlyUsd = round2(cost?.monthlyCost || 0);
    const annualUsd = round2(cost?.annualCost || 0);
    const tagsStr = node.tags
      ? Object.entries(node.tags)
          .map(([k, v]) => `${k}=${v}`)
          .join('; ')
      : '';

    return {
      'ID do Recurso': node.id,
      'Nome': safeCellText(node.name),
      'Provedor': formatProviderLabel(node.provider),
      'Categoria': node.category.toUpperCase(),
      'Tipo Terraform': safeCellText(node.resourceType || node.iconKey),
      'Container / Rede': safeCellText(container?.name || ''),
      'CIDR do Container': safeCellText(container?.cidrBlock || ''),
      'Tipo de Instância': safeCellText(node.specs?.instanceType || ''),
      'Quantidade': node.specs?.count ?? 1,
      'Região': safeCellText(node.specs?.region || node.liveState?.region || ''),
      'Armazenamento (GB)': node.specs?.storageGb ?? 0,
      'Transferência (GB)': node.specs?.transferGb ?? 0,
      'Horas/Mês': node.specs?.hoursPerMonth ?? 730,
      'Acesso Público': node.specs?.isPublic ? 'Sim' : 'Não',
      'Engine / Tier': safeCellText(node.specs?.engine || node.specs?.tier || node.specs?.volumeType || ''),
      'Custo Mensal (USD)': monthlyUsd,
      'Custo Anual (USD)': annualUsd,
      'Custo Mensal (BRL)': round2(monthlyUsd * exchangeRate),
      'Custo Anual (BRL)': round2(annualUsd * exchangeRate),
      'Detalhes do Custo': safeCellText(cost?.details || ''),
      'Status Live': safeCellText(node.liveState?.status || 'unprovisioned'),
      'IP Público': safeCellText(node.liveState?.publicIp || ''),
      'IP Privado': safeCellText(node.liveState?.privateIp || ''),
      'Tags': safeCellText(tagsStr),
      'Notas': safeCellText(node.notes || '')
    };
  });

  // 3. Redes e Containers
  const containerRows = (diagram.containers || []).map((c) => {
    const innerNodesCount = diagram.nodes.filter((n) => n.containerId === c.id).length;
    const parent = c.parentContainerId ? containerById.get(c.parentContainerId) : undefined;
    return {
      'ID do Container': c.id,
      'Nome': safeCellText(c.name),
      'Tipo': c.type.toUpperCase(),
      'Provedor': formatProviderLabel(c.provider),
      'Bloco CIDR': safeCellText(c.cidrBlock || ''),
      'Sub-rede Pública': c.type === 'subnet' ? (c.isPublicSubnet ? 'Sim' : 'Não') : '',
      'Container Pai': safeCellText(parent?.name || ''),
      'Recursos Internos': innerNodesCount,
      'Estilo da Borda': c.borderStyle || 'dashed',
      'Cor': c.color || ''
    };
  });

  // 4. Conexões / Fluxo de Dados
  const linkRows = (diagram.links || []).map((l) => {
    const fromNode = nodeById.get(l.from);
    const toNode = nodeById.get(l.to);
    return {
      'ID da Conexão': l.id,
      'Origem': safeCellText(fromNode?.name || l.from),
      'Provedor Origem': formatProviderLabel(fromNode?.provider),
      'Destino': safeCellText(toNode?.name || l.to),
      'Provedor Destino': formatProviderLabel(toNode?.provider),
      'Rótulo': safeCellText(l.label || ''),
      'Protocolo': safeCellText(l.protocol || ''),
      'Porta': safeCellText(l.port !== undefined ? String(l.port) : ''),
      'Estilo': l.style || 'solid',
      'Direção': l.arrowHead || 'end',
      'Relacionamento': safeCellText(l.relationshipType || '')
    };
  });

  // 5. Comparativo Multi-Cloud
  const benchmarkRows = costReport.providerComparisons.map((p) => ({
    'Provedor': safeCellText(p.name),
    'Classificação': safeCellText(p.badge),
    'Mensal On-Demand (USD)': round2(p.monthlyCost),
    'Anual On-Demand (USD)': round2(p.annualCost),
    '1 Ano Reservado (USD/mês)': round2(p.commitment1YrMonthly),
    '3 Anos Reservado (USD/mês)': round2(p.commitment3YrMonthly),
    'Mensal On-Demand (BRL)': round2(p.monthlyCost * exchangeRate),
    'Anual On-Demand (BRL)': round2(p.annualCost * exchangeRate),
    'Diferença vs Atual (%)': `${p.diffPercentage > 0 ? '+' : ''}${p.diffPercentage}%`
  }));

  return {
    costReport,
    summaryRows,
    resourceRows,
    containerRows,
    linkRows,
    benchmarkRows
  };
};

/**
 * Exports the entire architecture (Summary, Resources + Costs, Networks/Containers,
 * Connections, and Multi-Cloud Cost Benchmark) as a multi-sheet Excel (.xlsx) workbook.
 */
export const exportArchitectureToXlsx = (
  diagram: DiagramState,
  options: SpreadsheetExportOptions = {}
) => {
  const exchangeRate = options.exchangeRate || DEFAULT_EXCHANGE_RATE;
  const { summaryRows, resourceRows, containerRows, linkRows, benchmarkRows } =
    buildArchitectureRows(diagram, exchangeRate);

  const workbook = XLSX.utils.book_new();

  const appendSheet = (name: string, rows: Record<string, unknown>[], emptyFallback: Record<string, unknown>) => {
    const safeRows = rows.length > 0 ? rows : [emptyFallback];
    const sheet = XLSX.utils.json_to_sheet(safeRows);
    sheet['!cols'] = autoFitColumns(safeRows);
    XLSX.utils.book_append_sheet(workbook, sheet, name);
  };

  appendSheet('Resumo', summaryRows, { Secao: 'Projeto', Campo: 'Status', Valor: 'Sem dados' });
  appendSheet('Recursos', resourceRows, { 'ID do Recurso': '', Nome: 'Nenhum recurso no diagrama' });
  appendSheet('Redes e Containers', containerRows, { 'ID do Container': '', Nome: 'Nenhum container no diagrama' });
  appendSheet('Conexoes', linkRows, { 'ID da Conexão': '', Origem: 'Nenhuma conexão no diagrama' });
  appendSheet('Comparativo Custos', benchmarkRows, { Provedor: 'Sem dados comparativos' });

  const fileName = `${sanitizeFilename(diagram.title)}-inventario.xlsx`;
  XLSX.writeFile(workbook, fileName);
};

/**
 * Exports the architecture resource inventory (with network/CIDR, specs, and USD/BRL costs)
 * as a UTF-8 BOM CSV file ready for Excel, Google Sheets, Power BI, and Python/pandas.
 */
export const exportArchitectureToCsv = (
  diagram: DiagramState,
  options: SpreadsheetExportOptions = {}
) => {
  const exchangeRate = options.exchangeRate || DEFAULT_EXCHANGE_RATE;
  const { resourceRows } = buildArchitectureRows(diagram, exchangeRate);

  const headers = resourceRows.length > 0
    ? Object.keys(resourceRows[0])
    : [
        'ID do Recurso',
        'Nome',
        'Provedor',
        'Categoria',
        'Tipo Terraform',
        'Container / Rede',
        'CIDR do Container',
        'Tipo de Instância',
        'Quantidade',
        'Região',
        'Armazenamento (GB)',
        'Transferência (GB)',
        'Horas/Mês',
        'Acesso Público',
        'Engine / Tier',
        'Custo Mensal (USD)',
        'Custo Anual (USD)',
        'Custo Mensal (BRL)',
        'Custo Anual (BRL)',
        'Detalhes do Custo',
        'Status Live',
        'IP Público',
        'IP Privado',
        'Tags',
        'Notas'
      ];

  const lines: string[] = [];
  lines.push(headers.map((h) => csvEscape(h)).join(','));

  for (const row of resourceRows) {
    const values = headers.map((h) => csvEscape((row as Record<string, unknown>)[h]));
    lines.push(values.join(','));
  }

  // Add UTF-8 BOM so Microsoft Excel preserves Portuguese accents cleanly
  const csvContent = `\uFEFF${lines.join('\r\n')}`;
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${sanitizeFilename(diagram.title)}-inventario.csv`;
  link.click();
  URL.revokeObjectURL(url);
};

/**
 * Exports the FinOps CostModal view (Current Architecture Costs + Multi-Cloud Benchmark
 * + Category Breakdown) as a multi-sheet Excel (.xlsx) workbook using the user's selected currency.
 */
export const exportCostReportToXlsx = (
  diagram: DiagramState,
  options: { currency: 'USD' | 'BRL'; exchangeRate: number }
) => {
  const { currency, exchangeRate } = options;
  const rate = currency === 'BRL' ? exchangeRate : 1;
  const costReport = calculateTotalCost(diagram.nodes);
  const workbook = XLSX.utils.book_new();

  // Sheet 1: Custos por Recurso
  const resourceCostRows = costReport.items.map((item) => ({
    'ID do Recurso': item.nodeId,
    'Recurso': safeCellText(item.nodeName),
    'Provedor': formatProviderLabel(item.provider),
    'Categoria': item.category.toUpperCase(),
    'Tipo de Serviço': safeCellText(item.serviceType),
    [`Custo Mensal (${currency})`]: round2(item.monthlyCost * rate),
    [`Custo Anual (${currency})`]: round2(item.annualCost * rate),
    'Detalhes e Dimensionamento': safeCellText(item.details)
  }));

  resourceCostRows.push({
    'ID do Recurso': 'TOTAL',
    'Recurso': `Total (${costReport.items.length} recursos)`,
    'Provedor': costReport.isMultiCloud ? 'MULTI-CLOUD' : formatProviderLabel(costReport.dominantProvider),
    'Categoria': 'TODAS',
    'Tipo de Serviço': '',
    [`Custo Mensal (${currency})`]: round2(costReport.totalMonthly * rate),
    [`Custo Anual (${currency})`]: round2(costReport.totalAnnual * rate),
    'Detalhes e Dimensionamento': `Moeda: ${currency}${currency === 'BRL' ? ` (1 USD = R$ ${exchangeRate.toFixed(2)})` : ''}`
  });

  const wsResources = XLSX.utils.json_to_sheet(resourceCostRows);
  wsResources['!cols'] = autoFitColumns(resourceCostRows);
  XLSX.utils.book_append_sheet(workbook, wsResources, 'Custos por Recurso');

  // Sheet 2: Comparativo Multi-Cloud
  const comparisonRows = costReport.providerComparisons.map((p) => ({
    'Provedor': safeCellText(p.name),
    'Classificação': safeCellText(p.badge),
    [`Mensal On-Demand (${currency})`]: round2(p.monthlyCost * rate),
    [`Anual On-Demand (${currency})`]: round2(p.annualCost * rate),
    [`1 Ano Reservado (${currency}/mês)`]: round2(p.commitment1YrMonthly * rate),
    [`3 Anos Reservado (${currency}/mês)`]: round2(p.commitment3YrMonthly * rate),
    'Diferença vs Atual (%)': `${p.diffPercentage > 0 ? '+' : ''}${p.diffPercentage}%`
  }));

  const wsCompare = XLSX.utils.json_to_sheet(comparisonRows);
  wsCompare['!cols'] = autoFitColumns(comparisonRows);
  XLSX.utils.book_append_sheet(workbook, wsCompare, 'Comparativo Provedores');

  // Sheet 3: Custos por Categoria
  const categoryRows = costReport.categoryComparisons.map((c) => ({
    'Categoria': safeCellText(c.label),
    [`Arquitetura Atual (${currency})`]: round2(c.currentCost * rate),
    [`AWS (${currency})`]: round2(c.awsCost * rate),
    [`Azure (${currency})`]: round2(c.azureCost * rate),
    [`GCP (${currency})`]: round2(c.gcpCost * rate),
    [`OCI (${currency})`]: round2(c.ociCost * rate)
  }));

  const safeCatRows = categoryRows.length > 0 ? categoryRows : [{ Categoria: 'Sem recursos com custo' }];
  const wsCat = XLSX.utils.json_to_sheet(safeCatRows);
  wsCat['!cols'] = autoFitColumns(safeCatRows);
  XLSX.utils.book_append_sheet(workbook, wsCat, 'Benchmark Categorias');

  const fileName = `${sanitizeFilename(diagram.title)}-custos-${currency.toLowerCase()}.xlsx`;
  XLSX.writeFile(workbook, fileName);
};
