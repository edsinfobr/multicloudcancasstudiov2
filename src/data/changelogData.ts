export interface ChangelogEntry {
  version: string;
  date: string;
  title: string;
  highlight: string;
  added: string[];
  changed: string[];
  security?: string[];
}

export const CHANGELOG_DATA: ChangelogEntry[] = [
  {
    version: 'v2.0.0',
    date: '24/12/2026',
    title: 'Huawei Cloud & Alibaba Cloud, Internacionalização Completa (PT / EN / ES) & Inicialização Rápida do Servidor',
    highlight: 'Expansão para 7 nuvens globais e brasileiras com inclusão completa de Huawei Cloud e Alibaba Cloud, tradução integral da plataforma em Português, Inglês e Espanhol, além de inicialização instantânea e estável do servidor.',
    added: [
      'Huawei Cloud: 14 serviços oficiais (ECS, CCE, FunctionGraph, OBS, EVS, RDS, GaussDB, DCS Redis, VPC, ELB, WAF, CDN, ModelArts, GaussDB DWS), regiões LATAM/globais (sa-brazil-1, la-south-2, ap-southeast-3, eu-west-101), 2 templates prontos, FinOps e Terraform (huaweicloud/huaweicloud)',
      'Alibaba Cloud: 14 serviços oficiais (ECS, ACK, Function Compute, OSS, NAS, ApsaraDB RDS, PolarDB, Tair/Redis, VPC/VSwitch, ALB/SLB, WAF, CDN, PAI/Qwen, MaxCompute), regiões globais (ap-southeast-1, eu-central-1, us-east-1, cn-hangzhou), 2 templates prontos, FinOps e Terraform (aliyun/alicloud)',
      'Internacionalização 100% completa em 3 idiomas (Português PT-BR, English EN e Español ES) em todos os 28 componentes, menus, modais, Mapa Global, Calculadora FinOps, Documentação e Changelog',
      'Seletor de idioma dinâmico (LanguageSelector) na Navbar e na tela de autenticação com persistência da preferência do usuário'
    ],
    changed: [
      'Reposicionamento e destaque visual do nome do projeto no cabeçalho da tela de autenticação (AuthScreen)',
      'Inicialização não-bloqueante do servidor Express/Vite na porta 3000, desativação de WebSockets/watchers desnecessários e encerramento imediato de conexões keep-alive para máxima estabilidade'
    ]
  },
  {
    version: 'v1.15.0',
    date: '10/12/2026',
    title: 'Exportação em Planilhas (.xlsx / .csv), Visão de Mapa Global & DR e Edição de Arquitetura via Prompt com IA',
    highlight: 'Novas ferramentas de produtividade e engenharia global: exportação estruturada em Excel multi-abas e CSV, mapa-múndi interativo para arquiteturas globais e Disaster Recovery, e alteração incremental do diagrama por linguagem natural com Gemini.',
    added: [
      'Exportação em Planilha Excel (.xlsx) multi-abas (Resumo, Recursos, Redes e Containers, Conexoes e Comparativo Custos) com ajuste automático de colunas',
      'Exportação em CSV UTF-8 com BOM compatível com Excel, Google Sheets, Power BI e Python/pandas, além de exportação FinOps multi-abas na Calculadora de Custos',
      'Visão de Mapa Global & DR (GlobalMapView): mapa-múndi vetorial interativo com presets de câmera (Mundo, Brasil, Américas, Europa, APAC), cálculo de distância (km) e latência estimada (RTT em ms)',
      'Simulador de estratégias de Disaster Recovery (Active-Active, Warm Standby, Pilot Light, Active-Passive) com RTO/RPO, simulação de failover regional, templates globais/DR e exportação do mapa em PNG',
      'Alteração de Arquitetura via Prompt com IA (AiModifyBar): peça mudanças em linguagem natural diretamente no canvas com diff visual de itens adicionados/modificados/removidos, histórico de alterações, normalização automática de layout e Undo instantâneo'
    ],
    changed: [
      'Integração direta do Mapa Global e da barra Alterar com IA na barra de navegação principal e no fluxo de histórico Undo/Redo'
    ],
    security: [
      'Proteção contra Formula Injection (CSV/Excel Injection) sanitizando automaticamente campos textuais exportados em .xlsx e .csv'
    ]
  },
  {
    version: 'v1.14.0',
    date: '28/11/2026',
    title: 'Suporte Nativo à Magalu Cloud (MGC) — Nuvem Brasileira, Templates & Terraform',
    highlight: 'Integração completa da Magalu Cloud (MGC) com catálogo oficial, regiões brasileiras (br-se1 e br-ne1), 4 templates prontos de produção e LGPD, cálculo FinOps e geração de código Terraform.',
    added: [
      'Catálogo Magalu Cloud (MGC): Virtual Machines, Kubernetes MKS, Container Registry, Block Storage NVMe, Object Storage S3, VPC e Databases DBaaS',
      '4 Templates Prontos MGC: Cloud-Native Microservices (MKS), 3-Tier Web App HA, Data Lake & DR Multi-Região (br-se1 → br-ne1) e Multi-Cloud Soberania de Dados LGPD (MGC + AWS)',
      'Geração de código Infrastructure as Code com o provedor oficial Terraform magalucloud/mgc e regiões br-se1 / br-ne1'
    ],
    changed: [
      'Calculadora de Custos FinOps e Comparador Multi-Cloud ampliados para incluir a Magalu Cloud (MGC)'
    ]
  },
  {
    version: 'v1.13.0',
    date: '10/11/2026',
    title: 'Cloud Deploy Live, Motor Terraform CLI, Enterprise Architecture (C4 / ArchiMate / TOGAF) & On-Premises',
    highlight: 'Evolução para plataforma completa de arquitetura corporativa e operações reais em nuvem: autenticação live em AWS/GCP/Azure/OCI, execução assíncrona de Terraform CLI, catálogos C4/ArchiMate/TOGAF/On-Premises e Modo Apresentação.',
    added: [
      'Cloud Deploy Live: conexão autenticada via APIs oficiais de AWS, GCP, Azure e OCI (credenciais mantidas apenas em RAM no servidor), descoberta/importação de recursos reais e controle Start / Stop / Reboot',
      'Motor Terraform CLI: execução assíncrona real de init, validate, plan, apply, refresh, destroy e ações direcionadas por recurso com status ao vivo no canvas',
      'Enterprise Architecture: catálogos e templates oficiais para C4 Model (Context/Container/Component), ArchiMate 3.2 e TOGAF ADM',
      'Catálogo On-Premises & Híbrido: ícones dedicados para VMware vSphere/vCenter, Nutanix AHV, Hyper-V, servidores físicos, datacenters e firewalls locais',
      'Modo Apresentação em tela cheia (PresentationHud), Detector de Nós Órfãos (OrphanNodesModal) e normalização automática anti-sobreposição de templates',
      'Expansão massiva do catálogo AWS em módulos dedicados (Compute, Containers, Databases, Networking, Security, AI/ML, Analytics, DevTools, Media, Migration, Blockchain, Braket e WorkSpaces)'
    ],
    changed: [
      'Engine de roteamento de conexões e posicionamento automático de templates aprimorados para diagramas corporativos de grande porte'
    ],
    security: [
      'Credenciais de Cloud Deploy armazenadas exclusivamente em sessão efêmera na memória RAM do backend sem persistência em disco ou cliente'
    ]
  },
  {
    version: 'v1.12.0',
    date: '19/10/2026',
    title: 'Novos Ícones AWS: Landing Zone, Governança & Segurança (Control Tower, IAM Identity Center, GuardDuty, Config, S3 Log Archive & Network Firewall)',
    highlight: 'Adição dos 6 serviços essenciais para arquiteturas multi-conta e AWS Security Reference Architecture (AWS SRA), com suporte a Terraform IaC, cálculo FinOps e novo template corporativo.',
    added: [
      'AWS Control Tower: setup automatizado de Landing Zone multi-conta com guardrails preventivos/detectivos e governança de contas',
      'IAM Identity Center: autenticação unificada, Single Sign-On (SSO) corporativo e federação SAML 2.0 / OIDC multi-conta',
      'Central Log Archive (S3): bucket S3 imutável com Object Lock e criptografia KMS CMK dedicado à auditoria e retenção segura de logs',
      'Amazon GuardDuty: detecção inteligente contínua de ameaças e anomalias com ML em DNS, VPC Flow Logs, CloudTrail e EKS',
      'AWS Config: inventário contínuo de recursos, histórico detalhado de mudanças e avaliação de conformidade de regras',
      'AWS Network Firewall: firewall com inspeção profunda de pacotes (DPI) e prevenção contra invasões (IPS) com regras Suricata na VPC',
      'Novo Template Oficial: AWS Landing Zone & Security Architecture (SRA) demonstrando a integração completa dos novos serviços',
      'Geração de IaC Terraform: suporte a declaração de recursos para todos os novos serviços com configurações recomendadas',
      'Cálculo de Custos FinOps: estimativas precisas de custo mensal para cada serviço no canvas',
      'Auto-Layout Inteligente de Arquitetura: novo botão com 1 clique no canvas e na navbar que organiza toda a arquitetura, eliminando sobreposições de ícones e contêineres',
      'Rótulos de Conexão Orientados & Compactos: rótulos de protocolo/porta acompanham dinamicamente o fluxo horizontal ou vertical das linhas com tipografia compacta e legível'
    ],
    changed: [
      'Catálogo lateral e busca em tempo real atualizados com tags de governança e segurança corporativa AWS',
      'Espaçamento otimizado entre nós para desobstruir crachás de protocolos e linhas de fluxo'
    ]
  },
  {
    version: 'v1.11.0',
    date: '17/10/2026',
    title: 'Templates Corporativos de IA: OpenAI, Anthropic Claude, Google Gemini e Meta Llama',
    highlight: 'Adição de templates prontos de arquitetura para as soluções de IA generativa mais famosas do mundo (OpenAI, Claude, Gemini e Meta), com busca rápida e filtro por abas no catálogo de templates.',
    added: [
      'Template OpenAI Enterprise Platform: arquitetura completa com GPT-4o, Assistants API, Pinecone Vector DB para RAG, LangChain, cache semântico Redis e S3',
      'Template Anthropic Claude Agentic Swarm: enxame de agentes autônomos com Claude 3.5 & 3.7 Sonnet no AWS Bedrock, orquestração CrewAI, Qdrant e DynamoDB',
      'Template Google Gemini Multimodal AI: processamento de áudio, vídeo 4K e 1M+ tokens de contexto com Gemini 2.0 Flash e 1.5 Pro, Vertex AI Search e BigQuery',
      'Template Meta Llama 3.3 Private Cloud: inferência soberana e privada de Llama 3.3 (70B/405B) com cluster GPU NVIDIA H100 vLLM, ChromaDB e Llama Guard',
      'Template Multi-LLM Enterprise Gateway: roteador central unificado com failover automático e balanceamento de custos/latência integrando OpenAI, Claude, Gemini e Meta',
      'Aba de Filtro "Soluções de IA" e Campo de Busca em Tempo Real no modal de seleção de templates arquiteturais'
    ],
    changed: [
      'Galeria de templates aprimorada com badges coloridos por provedor de IA e tags de componentes-chave'
    ]
  },
  {
    version: 'v1.10.0',
    date: '06/10/2026',
    title: 'Calculadora de Custos com Modos Separados: Arquitetura Atual & Comparativo de Provedores',
    highlight: 'Divisão formal da calculadora de custos em duas visões dedicadas: modo Normal (apenas os custos da arquitetura atual no canvas) e modo Comparativo de Provedores (benchmark multi-cloud entre AWS, Azure, GCP e OCI).',
    added: [
      'Seletor por abas no topo da calculadora: alternância instantânea entre "Arquitetura Atual (Normal)" e "Comparativo de Provedores"',
      'Modo Normal (Arquitetura Atual): painéis visuais de distribuição por provedor ativo na arquitetura e por categoria de serviço',
      'Modo Normal: busca em tempo real e filtros avançados por Provedor e Categoria na tabela de recursos',
      'Modo Comparativo de Provedores: benchmark multi-cloud simultâneo para AWS, Microsoft Azure, Google Cloud (GCP) e Oracle Cloud (OCI)',
      'Modo Comparativo: cálculo automático do Provedor Mais Econômico com percentual de economia frente à média',
      'Modo Comparativo: destaque do Melhor Custo-Benefício para Cloud Native e IA (Google Cloud com Cloud Run scale-to-zero e Gemini)',
      'Modo Comparativo: gráfico de barras visual proporcional de custos mensais',
      'Modo Comparativo: benchmark categoria a categoria (computação, banco de dados, storage, rede e IA)',
      'Modo Comparativo: simulação de compromissos de longo prazo (Savings Plans e Instâncias Reservadas para 1 ano e 3 anos)',
      'Suporte completo a temas (Claro e Escuro) no menu e modal de integração do Google Drive, harmonizando a interface com o tema ativo do MultiCloud Canvas Studio',
      'Aviso legal financeiro adicionado na calculadora e relatório PDF: "Essa é uma estimativa e não representa o custo final. Taxas, impostos e a conversão do dólar podem influenciar no custo final."',
      'Opções dedicadas de Subnets multi-cloud: adição de Subnets para Azure (VNet Subnet), OCI (VCN Subnet) e GCP (VPC Subnetwork), com menu seletor rápido no botão de Subnet, identificação visual por nuvem e código Terraform correspondente',
      'Novas opções de Regiões de Nuvem (Cloud Regions): AWS Region (us-east-1), Azure Region (East US), GCP Region (us-central1) e OCI Region (us-ashburn-1), com seletor integrado, categorização visual por nuvem, dimensões amplas para encapsular VPCs/Subnets e exportação Terraform',
      'Novo Catálogo e Ícones de Inteligência Artificial: adição dos principais serviços e modelos de IA do mercado (OpenAI GPT-4o, Anthropic Claude 3.5/3.7, Google Gemini 2.0/1.5, DeepSeek R1/V3, Meta Llama 3.3, Mistral AI, Cohere, Perplexity AI, Groq LPU, Hugging Face, Midjourney, Stability AI, ElevenLabs, Pinecone, Qdrant, Chroma DB, Ollama, CrewAI, LangChain e NVIDIA NIM) com agrupamento estruturado por categorias funcionais de IA e novo container delimitador AI / GenAI Stack'
    ],
    changed: [
      'Relatório PDF de Custos atualizado para considerar estritamente a arquitetura atual: remoção de menções a provedores externos (ex: OCI alternativo e matriz comparativa multi-cloud), exibindo apenas os recursos, custos e categorias presentes no diagrama',
      'Exportação CSV e JSON atualizada para gerar relatórios contextualizados tanto da arquitetura atual quanto do benchmark multi-cloud',
      'Cálculo de TCO aprimorado no utilitário de FinOps com métricas de economia anual máxima e distinção de recursos sem custo direto (ex: IAM e simuladores)'
    ]
  },
  {
    version: 'v1.9.0',
    date: '13/09/2026',
    title: 'Novos Escopos e Grupos de Container: On-Premise, Cluster, App, Genérico, ASG, AWS Account, Azure RG & Azure Subscription',
    highlight: 'Adição de novos tipos de containers de isolamento e agrupamento visual no catálogo lateral, no canvas e no painel de propriedades com geração IaC Terraform.',
    added: [
      'Menu suspenso em lista no catálogo na posição de Compartment com 9 opções estruturadas',
      'Container Azure Subscription: delimitação formal de assinatura Microsoft Azure para faturamento, RBAC e segregação de recursos',
      'Container On-Premise: representação de redes locais e datacenters físicos com suporte a CIDR privado (ex: 192.168.0.0/16)',
      'Container Cluster: fronteira para clusters Kubernetes (K8s, EKS, AKS, GKE) ou ECS',
      'Container App: fronteira lógica de escopo de aplicação e serviços acoplados',
      'Container Genérico: agrupador visual livre totalmente customizável para qualquer cenário de arquitetura',
      'Container Auto Scaling Group (ASG): grupo de escalabilidade elástica com geração automática de recurso aws_autoscaling_group em Terraform',
      'Container AWS Account: fronteira delimitadora de conta ou Unidade Organizacional (OU)',
      'Container Azure Resource Group: grupo de recursos gerenciados no ecossistema Microsoft Azure',
      'Opções de tipos de container estendidas no seletor do Painel de Propriedades (PropertyPanel)',
      'Renderização de ícones e badges com tipografia aprimorada no cabeçalho dos containers no Canvas'
    ],
    changed: [
      'O botão de Compartment agora funciona como um seletor dinâmico em lista exibindo os 9 escopos com badges e descrições detalhadas',
      'Gerador de código Terraform atualizado para gerar blocos de ASG, Clusters, redes On-Premise e fronteiras de conta/assinatura'
    ]
  },
  {
    version: 'v1.8.0',
    date: '10/09/2026',
    title: 'Preferências do Perfil, Carimbo Padrão & Sincronização de Menus',
    highlight: 'Central de preferências em nuvem com carimbo de identificação padrão do arquiteto, tema pessoal e sincronização do estado dos menus laterais.',
    added: [
      'Modal de Preferências do Perfil (ProfilePreferencesModal) acessível diretamente pela barra superior',
      'Configuração persistente do Carimbo Padrão do Diagrama (Autor, Cargo, Empresa e exibição inicial)',
      'Herança automática do carimbo ao criar uma nova arquitetura no estúdio ("Novo Projeto")',
      'Prévia em tempo real do carimbo de arquitetura no painel de preferências',
      'Botões de sincronização rápida no modal de metadados ("Usar Padrão do Perfil" e "Definir como Padrão")',
      'Configuração do comportamento de abertura dos menus laterais (Catálogo e Inspetor recolhidos ou expandidos)',
      'Novo campo corporativo "Empresa / Organização" nos metadados e no carimbo do canvas'
    ],
    changed: [
      'Alternância dos menus laterais no canvas agora sincroniza dinamicamente com o perfil do usuário no Firestore',
      'Tema Claro/Escuro salvo na nuvem com restauração em qualquer dispositivo ou navegador logado',
      'Menu de usuário na barra superior expandido com atalho para preferências do perfil'
    ],
    security: [
      'Regras Firestore atualizadas com validação estrita de tipos e sanitização de dados do perfil'
    ]
  },
  {
    version: 'v1.7.0',
    date: '07/09/2026',
    title: 'Autenticação Inicial Obrigatória & Assistente Firebase Console',
    highlight: 'Introdução da Tela de Autenticação como primeiro acesso obrigatório antes do estúdio e auto-recuperação do erro auth/operation-not-allowed do Firebase.',
    added: [
      'Tela de Autenticação Inicial (AuthScreen) exibida obrigatoriamente antes do canvas',
      'Abas de Entrar, Cadastrar-se com senha segura e Redefinir Senha por e-mail',
      'Login social rápido com Google SSO',
      'Modo Convidado ("Continuar como Convidado") para acesso offline imediato',
      'Card orientativo e atalho direto para o Firebase Console quando o método E-mail/senha não estiver ativado',
      'Alternador de tema Claro e Escuro diretamente na tela de login',
      'Tela de Splash animada de verificação de sessão Firebase'
    ],
    changed: [
      'Desconexão de conta (logout) redireciona imediatamente para a tela de autenticação',
      'Barra superior agora exibe distintivo "Modo Convidado" quando não conectado',
      'Sincronização imediata de preferências do arquiteto no Firestore'
    ]
  },
  {
    version: 'v1.6.0',
    date: '06/09/2026',
    title: 'Persistência em Nuvem no Firestore & Autenticação de Usuários',
    highlight: 'Integração completa com Firebase Authentication e Cloud Firestore para salvar projetos na nuvem e sincronizar em qualquer dispositivo.',
    added: [
      'Autenticação de usuários via Firebase Auth (E-mail/Senha e Google SSO)',
      'Salvamento e sincronização em tempo real de arquiteturas no Cloud Firestore',
      'Modal "Minhas Arquiteturas Salvas" para gerenciar projetos salvos na nuvem',
      'Auto-save a cada 30 segundos com indicador de última sincronização',
      'Sincronização das preferências do arquiteto (tema e cloud padrão)'
    ],
    changed: [
      'Menu de perfil de usuário na barra superior com status de nuvem ativa',
      'Fallback transparente para armazenamento local em caso de instabilidade'
    ],
    security: [
      'Regras de segurança firestore.rules isolando dados estritamente por UID do usuário autenticado'
    ]
  },
  {
    version: 'v1.5.0',
    date: '04/09/2026',
    title: 'Integração Google Workspace & Central de Feedback',
    highlight: 'Conectividade direta com Google Drive para salvar/abrir projetos e envio formatado de feedbacks técnicos.',
    added: [
      'Integração com Google Drive para salvar e abrir arquivos de arquitetura .json',
      'Compartilhamento de resumos de arquitetura diretamente via Gmail',
      'Central de Feedback interativa com suporte a relato de bugs, sugestões e elogios para edsinfobr@gmail.com',
      'Diagnóstico técnico automatizado anexado aos chamados de suporte'
    ],
    changed: [
      'Gerenciamento seguro de tokens OAuth com escopo drive.file'
    ]
  },
  {
    version: 'v1.4.0',
    date: '02/09/2026',
    title: 'Propostas Comerciais (Word/Docx & PDF) & Abas de Versões',
    highlight: 'Geração automatizada de propostas executivas para Microsoft Word (.docx) e controle de versões de arquitetura no canvas.',
    added: [
      'Gerador de Propostas Técnicas em Word (.docx) com cabeçalhos corporativos, tabelas e snapshot do diagrama',
      'Suporte a propostas de Nova Implementação e Migração Cloud (Rehost, Replatform, Refactor)',
      'Cálculo de orçamento estimado em BRL, SLA corporativo e cronograma em semanas',
      'Barra de Abas de Versões (VersionTabsBar) no rodapé para criar v1.0, v1.1 e ramificar cenários',
      'Duplicação de versões ativas com 1 clique para comparação de arquiteturas'
    ],
    changed: [
      'Exportação de documentos formatados com paleta de cores corporativa'
    ]
  },
  {
    version: 'v1.3.0',
    date: '28/08/2026',
    title: 'Assistente IA Gemini & Linter de Segurança Cloud',
    highlight: 'Geração e auditoria de arquiteturas com Inteligência Artificial Google Gemini e auditor de segurança em tempo real.',
    added: [
      'Assistente de IA Google Gemini via backend seguro Express para geração a partir de linguagem natural',
      'Auditoria arquitetural por IA com notas de Alta Disponibilidade, Segurança e FinOps',
      'Cloud Security & Best Practice Linter modal com validações instantâneas (SPOF, portas públicas, Multi-AZ)',
      'Carimbo de Metadados / Selo de Arquitetura no canvas (Projeto, Autor, Cargo, Data)'
    ],
    changed: [
      'Proxy seguro no backend Node.js para isolamento da chave GEMINI_API_KEY'
    ]
  },
  {
    version: 'v1.2.0',
    date: '20/08/2026',
    title: 'Suporte OCI (Oracle Cloud) & Biblioteca de Templates Oficiais',
    highlight: 'Expansão do catálogo para Oracle Cloud Infrastructure (OCI) e biblioteca com mais de 12 templates prontos de nível empresarial.',
    added: [
      'Catálogo oficial de serviços Oracle Cloud (OCI): VCN, Compute Shapes, FastConnect, Autonomous DB, Exadata, OKE, HeatWave',
      '12+ Templates prontos para AWS, Azure, GCP e OCI (3-Tier IaaS, Microservices PaaS, DevOps GitOps)',
      'Template Multi-Cloud Enterprise distribuído integrando as 4 principais nuvens',
      'Modal de navegação e instanciação de templates com pré-visualização'
    ],
    changed: [
      'Classificação por cores e identificadores Terraform nativos de OCI'
    ]
  },
  {
    version: 'v1.1.0',
    date: '10/08/2026',
    title: 'Calculadora FinOps Multicloud & Gerador Terraform IaC',
    highlight: 'Estimativas orçamentárias mensais/anuais em tempo real e exportação de código Infrastructure as Code em HCL.',
    added: [
      'Calculadora FinOps em tempo real para AWS, Azure, GCP e OCI com estimativas mensais e anuais',
      'Comparador de custos Multi-Cloud direto no painel de propriedades',
      'Exportação de planilha financeira em CSV e Relatório de Custos em PDF',
      'Gerador de código Terraform (.tf) pronto para execução em AWS, Azure e GCP',
      'Painéis retráteis ergonômicos (Catálogo e Inspector) com atalhos de minimização',
      'Suporte automático à preferência de tema escuro/claro do sistema operacional'
    ],
    changed: [
      'Otimização de layout para telas de alta resolução'
    ]
  },
  {
    version: 'v1.0.0',
    date: '01/08/2026',
    title: 'Lançamento Inicial da Plataforma',
    highlight: 'Primeira versão do MultiCloud Canvas Studio com motor vetorial e suporte a AWS, Azure e GCP.',
    added: [
      'Canvas vetorial interativo com arrastar e soltar (Drag & Drop), zoom e pan suave',
      'Contêineres de rede: VPC, Subredes Públicas/Privadas com cálculo de CIDR, Resource Groups e Compartimentos',
      'Conexões inteligentes com inferência automática de protocolo (HTTPS, gRPC, TCP, JDBC, Redis, AMQP)',
      'Exportação de diagramas em PNG, JPG transparente, SVG e PDF',
      'Importação e exportação de projetos em JSON',
      'Mecanismo de Desfazer e Refazer (Undo/Redo) com histórico completo'
    ],
    changed: [
      'Estrutura modular em React 18, TypeScript e Tailwind CSS'
    ]
  }
];

export const LATEST_APP_VERSION = CHANGELOG_DATA[0]?.version || 'v1.10.0';
