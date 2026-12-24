# ☁️ MultiCloud Canvas Studio

Uma plataforma web interativa para modelagem, documentação, estimativa de custos, geração de código **Terraform (IaC)** e **deploy/controle de infraestrutura real em nuvem** (**AWS, Azure, GCP, OCI, Magalu Cloud (MGC), Huawei Cloud, Alibaba Cloud, On-Premises, IA e Frameworks Corporativos**).

🌐 **Acesse online:** [https://multicloudcanvas.com](https://multicloudcanvas.com) · 📖 [Documentação Oficial](./DOCUMENTACAO.md) · 📝 [Histórico de Versões (v2.0.0)](./CHANGELOG.md)

![Version](https://img.shields.io/badge/version-v2.0.0-6366f1.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-19.x-61dafb.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6.svg)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.x-38bdf8.svg)
![i18n](https://img.shields.io/badge/i18n-PT--BR%20%7C%20EN%20%7C%20ES-10b981.svg)
![Terraform](https://img.shields.io/badge/IaC-Terraform%20CLI-7B42BC.svg)
![MGC](https://img.shields.io/badge/Cloud-Magalu%20Cloud%20(MGC)-0086FF.svg)
![Huawei Cloud](https://img.shields.io/badge/Cloud-Huawei%20Cloud-CF0A2C.svg)
![Alibaba Cloud](https://img.shields.io/badge/Cloud-Alibaba%20Cloud-FF6A00.svg)
![Gemini AI](https://img.shields.io/badge/AI-Google%20Gemini-4285f4.svg)
![Firebase](https://img.shields.io/badge/Cloud-Firebase%20%26%20Firestore-FFCA28.svg)

---

## 🚀 Visão Geral

O **MultiCloud Canvas Studio** permite que arquitetos de soluções, engenheiros DevOps e desenvolvedores desenhem diagramas de arquitetura completos, validem segurança e resiliência, calculem custos comparativos entre provedores, gerem código **Terraform** pronto para produção e executem **provisionamento e controle real** (**Start / Stop / Reboot**) diretamente em contas **AWS, GCP, Azure e OCI**.

A ferramenta também conta com **Assistente de IA integrado (Google Gemini)**, geração de **Propostas Técnicas em DOCX**, versionamento de diagramas e integração com **Firebase**, **Google Drive** e **Gmail**.

---

## ⭐ Tabela de Recursos em Destaque

| Categoria | Recurso | Descrição e Capacidades |
| :--- | :--- | :--- |
| 🎨 **Canvas & Modelagem** | **Editor Visual Drag & Drop** | Canvas interativo com zoom, pan, minimapa, grade magnética (*snap-to-grid*), *Auto-Layout*, Undo/Redo, painéis retráteis e carimbo técnico de projeto (*Metadata Stamp*). |
| 🧩 **Catálogo Multi-Cloud** | **7 Clouds Globais & Brasil** | Biblioteca extensa de serviços de Compute, Containers, Storage, Bancos de Dados, Redes, Segurança, Analytics e IA para **AWS, Azure, GCP, OCI, Magalu Cloud (MGC), Huawei Cloud e Alibaba Cloud**. |
| 🇧🇷 **Magalu Cloud (MGC)** | **Serviços, Templates & Terraform** | Suporte nativo à nuvem brasileira (**Virtual Machines**, **Kubernetes MKS**, **Container Registry**, **Block Storage**, **Object Storage**, **VPC** e **Databases DBaaS**), 4 templates prontos, regiões `br-se1`/`br-ne1` e geração de código **Terraform (`magalucloud/mgc`)**. |
| 🔴 **Huawei Cloud** | **14 Serviços, LATAM DR & Terraform** | Catálogo dedicado (**ECS**, **CCE**, **FunctionGraph**, **OBS**, **EVS**, **RDS**, **GaussDB**, **DCS Redis**, **VPC**, **ELB**, **WAF**, **CDN**, **ModelArts** e **GaussDB DWS**), regiões LATAM/globais (`sa-brazil-1`, `la-south-2`, `ap-southeast-3`, `eu-west-101`), templates prontos e **Terraform (`huaweicloud/huaweicloud`)**. |
| 🟠 **Alibaba Cloud** | **14 Serviços, Global GDN & Terraform** | Catálogo completo (**ECS**, **ACK**, **Function Compute**, **OSS**, **NAS**, **ApsaraDB RDS**, **PolarDB**, **Tair/Redis**, **VPC/VSwitch**, **ALB/SLB**, **WAF**, **CDN**, **PAI/Qwen** e **MaxCompute**), regiões globais (`ap-southeast-1`, `eu-central-1`, `us-east-1`, `cn-hangzhou`), templates prontos e **Terraform (`aliyun/alicloud`)**. |
| 🏢 **On-Premises & Híbrido** | **Datacenter & Virtualização** | Ícones dedicados para **VMware (vSphere/vCenter)**, **Nutanix AHV**, **Hyper-V**, servidores Web, Aplicação, Banco de Dados, Firewalls e redes locais. |
| 📐 **Enterprise Architecture** | **C4 Model, ArchiMate & TOGAF** | Suporte nativo a fronteiras, elementos e templates corporativos para modelagem **C4 (Context/Container/Component)**, **ArchiMate 3.2** e **TOGAF ADM**. |
| 🌍 **Mapa Global & DR** | **Topologia Geográfica & Failover** | Visualização em mapa-múndi interativo das regiões de **todas as 7 nuvens**, latência estimada (RTT), simulação de failover/DR (RTO/RPO) e cobertura global por provedor. |
| 🔗 **Conexões Inteligentes** | **Protocolos & Animação de Fluxo** | Inferência automática de protocolos (HTTPS, gRPC, SQL, Redis, Kafka, AMQP, Peering), múltiplos roteamentos, detector de nós órfãos e animação de fluxo nas setas. |
| 🚀 **Cloud Deploy (Live)** | **Conexão Real AWS / GCP / Azure / OCI** | Autenticação real via API oficial (credenciais mantidas apenas em RAM no servidor), descoberta e importação de recursos existentes e controle direto **Start / Stop / Reboot**. |
| ⚙️ **Motor Terraform CLI** | **Execução Real de IaC** | Execução assíncrona de `init`, `validate`, `plan` (com resumo visual de mudanças), `apply`, `refresh`, `destroy` e ações por recurso com status ao vivo nos nós do canvas. |
| 🏗️ **Gerador Terraform** | **Exportação `.tf` & `.tfvars`** | Geração automática de `providers.tf`, `main.tf`, `variables.tf`, `terraform.tfvars` e `outputs.tf` para **AWS, Azure, GCP, OCI, MGC, Huawei Cloud (`huaweicloud`) e Alibaba Cloud (`alicloud`)**. |
| 🤖 **IA com Google Gemini** | **Criação, Edição & Auditoria** | Criação e **alteração incremental da arquitetura por linguagem natural**, migração entre provedores e auditoria automática com notas de Alta Disponibilidade (HA), Segurança e Custos. |
| 🛡️ **Segurança & Qualidade** | **Cloud Security Linter** | Inspeção automatizada do diagrama para identificar exposição pública indevida, portas críticas, ausência de redundância (*SPOF*) e boas práticas. |
| 💰 **FinOps & Custos** | **Estimador, Planilhas & Comparador** | Cálculo mensal/anual em tempo real por nó para todas as 7 nuvens, comparativo multi-cloud e exportação em **Excel (`.xlsx`)**, **CSV** e relatórios **PDF**. |
| 📄 **Documentação & Propostas** | **Exportação DOCX, PDF & SVG/PNG** | Geração de propostas técnicas/comerciais editáveis em **DOCX**, documentação arquitetural, exportação visual em **PNG, JPG, SVG, PDF, JSON** e envio por **Gmail**. |
| 💾 **Nuvem & Versionamento** | **Firebase, Google Drive & Versões** | Autenticação e persistência no **Firestore**, abas de **versionamento** no mesmo projeto, histórico local automático e salvamento no **Google Drive**. |
| 🎭 **Experiência & Idiomas** | **Apresentação, Temas & i18n** | **Modo Apresentação** em tela cheia (HUD), biblioteca de **Templates prontos** (com normalização automática anti-sobreposição), tema **Dark / Light** automático e interface em **PT-BR, EN e ES**. |

---

## ✨ Funcionalidades e Recursos Detalhados

### 🎨 Canvas Interativo & Catálogo Multicloud
- **Arrastar e Soltar (Drag & Drop):** Adicione nós e serviços das **7 nuvens suportadas (AWS, Azure, GCP, OCI, Magalu Cloud / MGC, Huawei Cloud e Alibaba Cloud)**, On-Premises, IA Generativa, Enterprise Architecture (C4, ArchiMate, TOGAF) e genéricos de infraestrutura/redes.
- **Serviços Magalu Cloud (MGC):** Catálogo dedicado com identidade visual oficial da MGC incluindo **Virtual Machines** (`mgc_virtual_machine_instances`), **Kubernetes MKS** (`mgc_kubernetes_cluster`), **Container Registry** (`mgc_container_registry`), **Block Storage** (`mgc_block_storage_volumes`), **Object Storage** (`mgc_object_storage_buckets`), **VPC** (`mgc_network_vpcs`) e **Databases DBaaS** (`mgc_dbaas_instances`).
- **Serviços Huawei Cloud & Alibaba Cloud:** 28 novos serviços oficiais (14 por provedor) cobrindo Compute, Containers (CCE/ACK), Serverless (FunctionGraph/FC), Storage (OBS/EVS/OSS/NAS), Databases (GaussDB/PolarDB/RDS/Redis), Networking (VPC/ELB/ALB/WAF/CDN) e AI/Analytics (ModelArts/PAI Qwen/DWS/MaxCompute).
- **Grupos & Camadas de Rede (Boundaries):** Agrupe componentes em VPCs, Subredes públicas/privadas (com campo CIDR dedicado exibido abaixo do nome), Regiões globais e brasileiras (`br-se1`, `br-ne1`, `sa-brazil-1`), Contas/Assinaturas, Clusters, Auto Scaling Groups e Zonas de Disponibilidade.
- **Conexões Inteligentes:** Crie links direcionais entre serviços com inferência automática de protocolo (HTTPS, gRPC, JDBC, PostgreSQL, Redis, AMQP, S3/Object Storage, etc.), rótulos orientados e animação de fluxo.
- **Modo Grade, Auto-Layout & Apresentação:** Canvas com navegação suave (Zoom, Pan, Minimapa), Auto-Layout com 1 clique, detector de nós órfãos e Modo Apresentação em tela cheia.

### 📐 Templates Prontos de Arquitetura (AWS, Azure, GCP, OCI, MGC, Huawei, Alibaba, IA & Global DR)
- **AWS:**
  - **AWS High Availability 3-Tier Web App (IaaS):** Web app de 3 camadas em Multi-AZ com ALB, EC2 Auto Scaling e Multi-AZ RDS PostgreSQL.
  - **AWS Serverless & Event-Driven Microservices (PaaS):** Arquitetura orientada a eventos com Route 53, CloudFront, API Gateway, Lambda, DynamoDB, EventBridge, SQS e SNS.
  - **AWS EKS Container DevOps & GitOps CI/CD:** Pipeline de DevOps completo com GitHub, CodePipeline, SonarQube, ECR, EKS Cluster e ArgoCD GitOps.
- **Azure:**
  - **Azure PaaS Web Application & Microservices:** Stack PaaS gerenciada com Front Door CDN, App Gateway (WAF), App Service, Azure Functions, Cosmos DB e Key Vault.
  - **Azure Enterprise IaaS Landing Zone & Hybrid Network:** Rede híbrida com ExpressRoute, Hub-and-Spoke VNet, Azure Firewall, Load Balancers e Azure SQL.
- **GCP (Google Cloud):**
  - **GCP Modern Microservices & Vertex AI Pipeline (PaaS):** Cloud Run, GKE, Vertex AI endpoints, Cloud SQL PostgreSQL e BigQuery.
  - **GCP Real-Time Streaming & BigQuery Analytics (PaaS):** Ingestão streaming com Cloud Pub/Sub, Dataflow, Cloud Storage, BigQuery ML e Vertex AI.
  - **GCP GKE Native DevOps & GitOps CI/CD:** Pipeline de entrega contínua com Cloud Build, Artifact Registry, GKE Cluster, ArgoCD e Cloud Logging.
- **OCI (Oracle Cloud Infrastructure):**
  - **OCI Enterprise High-Performance IaaS Network:** Conexão FastConnect, VCN, Load Balancer, instâncias de Compute com Block Volumes e Exadata DB.
  - **OCI Cloud-Native PaaS & Microservices Stack:** OCI API Gateway, OCI Functions, OCI OKE (Kubernetes), MySQL HeatWave, Streaming e Vault.
  - **OCI DevOps CI/CD & OKE GitOps Pipeline:** Pipeline de CI/CD automatizado no OCI com Repositórios de Código, Build Pipelines, Artifact Registry e OKE.
- **MGC (Magalu Cloud):**
  - **MGC Cloud-Native Microservices (MKS + Container Registry + DBaaS):** Arquitetura em produção na região `br-se1` com MGC VPC segmentada em sub-redes pública e privada, Ingress Load Balancer, Kubernetes gerenciado (MKS), Container Registry privado com CI/CD, PostgreSQL DBaaS e Object Storage S3.
  - **MGC 3-Tier Web App Alta Disponibilidade (VMs + NVMe + DBaaS):** Topologia tradicional de 3 camadas (Public, App e Data Subnets) com WAF, Load Balancer, clusters de Virtual Machines (`BV4-8-40` e `BV2-4-20`), volumes NVMe Block Storage, DBaaS gerenciado e Object Storage.
  - **MGC Data Lake & Disaster Recovery Multi-Região (`br-se1` → `br-ne1`):** Pipeline analítico com ingestão via VMs, Data Lake S3 (camadas Bronze/Gold), processamento ETL em MKS com Block Storage NVMe e replicação de Disaster Recovery para `br-ne1`.
  - **MGC + AWS Multi-Cloud Soberania de Dados (LGPD Brasil):** Arquitetura híbrida mantendo dados sensíveis, DBaaS, Object Storage e APIs principais na MGC no Brasil (`br-se1`) integrados à borda global e analytics anonimizados na AWS (CloudFront, WAF, S3 e EKS).
- **Huawei Cloud:**
  - **Huawei Cloud CCE Microservices & GaussDB (`sa-brazil-1`):** Arquitetura cloud-native em São Paulo com CDN, WAF, Elastic Load Balance (ELB), Cloud Container Engine (CCE), DCS Redis, GaussDB HA e Object Storage Service (OBS).
  - **Huawei Cloud LATAM Multi-Region DR (`sa-brazil-1` ↔ `la-south-2`):** Topologia Warm Standby entre São Paulo (Brasil) e Santiago (Chile) com replicação assíncrona de GaussDB e OBS Cross-Region.
- **Alibaba Cloud:**
  - **Alibaba Cloud ACK Microservices & PAI GenAI (`ap-southeast-1`):** Plataforma cloud-native e IA com Alibaba CDN, WAF, ALB/SLB, Container Service for Kubernetes (ACK), PAI/Qwen, Tair Redis, PolarDB e OSS.
  - **Alibaba Cloud Global Multi-Region GDN (`ap-southeast-1` ↔ `eu-central-1` ↔ `us-east-1`):** Arquitetura global distribuída conectando Singapura, Frankfurt e Virgínia via PolarDB Global Database Network (GDN) e OSS CRR.
- **Multi-Cloud:**
  - **Multi-Cloud Enterprise Setup:** Arquitetura distribuída combinando AWS (Edge & Compute), Azure (OpenAI), GCP (BigQuery AI) e OCI (Autonomous Database).

### 📐 Painéis Retráteis Ergonômicos
- **Canvas Tools & Catálogo (Esquerda):** Painel dobrável para a esquerda para maximizar a área útil do canvas.
- **Inspector de Propriedades e Recursos (Direita):** Detalhes e especificações do nó selecionado, dobrável para a direita com 1 clique.

### 🌓 Suporte Automático ao Tema do Sistema (Dark / Light)
- Detecta e segue automaticamente a preferência de cor (Dark Mode / Light Mode) do Sistema Operacional do usuário (`prefers-color-scheme`).
- Alternância manual disponível diretamente na barra de navegação.

### 📄 Carimbo de Arquitetura (Metadata Stamp)
- Suporte a carimbo de identificação técnica contendo **Projeto**, **Autor**, **Papel/Cargo** e **Data**.
- Ativável sob demanda no painel de detalhes (desativado por padrão no canvas para manter o visual limpo).

### 🌍 Visão de Mapa Global & Disaster Recovery (DR)
- **Mapa-Múndi Vetorial Interativo:** Visualização geográfica (`d3-geo` + `world-atlas`) das regiões ativas nas **7 nuvens**, com presets de câmera (**Mundo**, **Brasil**, **Américas**, **Europa** e **APAC**).
- **Latência & Simulador de Failover:** Cálculo automático de distância (km) e latência estimada (RTT em ms), simulação de estratégias de DR (**Active-Active**, **Warm Standby**, **Pilot Light**, **Active-Passive**) com métricas de **RTO / RPO**, simulação de falha regional e exportação do mapa em PNG.

### 🤖 Assistente de IA com Google Gemini
- **Gerador de Arquitetura por Prompt:** Descreva um cenário (ex: *"Arquitetura serverless microsserviços AWS com Lambda, DynamoDB e API Gateway"*) e receba o diagrama montado automaticamente.
- **Alteração Incremental via Prompt (`Alterar com IA`):** Barra dedicada no canvas para pedir alterações em linguagem natural sobre a arquitetura existente (ex: *"adicione WAF e failover multi-região"*, *"inclua cache Redis"* ou *"migre para Huawei Cloud"*), com resumo visual de mudanças (*diff*), normalização automática de layout e **Undo** instantâneo.
- **Análise & Auditoria de Arquitetura:** Avaliação automática do diagrama quanto a Single Points of Failure (SPOF), melhores práticas de segurança e oportunidades de redução de custos.

### 💰 Estimador de Custos FinOps & Exportação em Planilhas (`.xlsx` / `.csv`)
- **Cálculo em Tempo Real & Comparador Multi-Cloud:** Estimativa mensal e anual em **USD** e **BRL** (câmbio configurável) com modos separados para **Arquitetura Atual** e **Comparativo entre Provedores**.
- **Exportação em Planilha Excel Multi-Abas (`.xlsx`):** Workbook estruturado contendo **Resumo**, **Recursos**, **Redes e Containers**, **Conexoes** e **Comparativo Custos**, com ajuste automático de colunas e proteção contra *Formula Injection*.
- **Exportação CSV & PDF:** Arquivo **CSV UTF-8 (BOM)** pronto para Excel, Google Sheets, Power BI e Python/pandas, além de **Relatório Executivo em PDF**.

### 🏗️ Gerador de Código Infrastructure as Code (Terraform)
- Transforma visualmente seu diagrama em código **Terraform (`.tf`)** limpo e estruturado para **AWS, Azure, GCP, OCI, Magalu Cloud (`magalucloud/mgc`), Huawei Cloud (`huaweicloud/huaweicloud`) e Alibaba Cloud (`aliyun/alicloud`)**.
- Copie o código gerado ou faça o download direto dos arquivos `providers.tf`, `main.tf`, `variables.tf`, `terraform.tfvars` e `outputs.tf`, ou execute `init`, `validate`, `plan`, `apply` e `destroy` pelo motor **Terraform CLI** integrado.

### 🌐 Internacionalização Completa (PT-BR, EN & ES)
- Troca instantânea e integral de todos os menus, painéis, modais, Mapa Global, Calculadora FinOps, Documentação e Changelog entre **Português (Brasil)**, **English** e **Español**, com persistência da preferência do usuário.

### 💾 Armazenamento, Documentação & Nuvem
- **Cloud Firestore & Autenticação:** Persistência em nuvem isolada por UID (`Firebase Auth` + `firestore.rules`), preferências de perfil sincronizadas e fallback offline (`localStorage`).
- **Integração com Google Workspace:** Salve e abra arquivos `.json` diretamente no **Google Drive** e envie resumos executivos via **Gmail**.
- **Propostas Word & Exportação Visual:** Gere propostas comerciais editáveis em **DOCX**, além de exportar diagramas em **PNG**, **JPG**, **SVG**, **PDF** e **JSON**.

---

## 🛠️ Arquitetura do Projeto & Tecnologias

A aplicação utiliza uma estrutura full-stack moderna com React no frontend e Express no backend para proxear chamadas seguras à API do Google Gemini.

```
                    ┌─────────────────────────────────────────┐
                    │               Navegador                 │
                    │   React 19 + TypeScript + Tailwind CSS  │
                    └────────────────────┬────────────────────┘
                                         │
                                   HTTP / REST
                                         │
                    ┌────────────────────▼────────────────────┐
                    │            Servidor Node.js             │
                    │         (Express.js + Vite App)         │
                    └──────┬───────────────────────────┬──────┘
                           │                           │
                     @google/genai           Cloud APIs / Terraform CLI
                           │                           │
            ┌──────────────▼──────────┐    ┌───────────▼──────────────┐
            │    Google Gemini API    │    │ AWS / GCP / Azure / OCI  │
            └─────────────────────────┘    └──────────────────────────┘
```

### Principais Bibliotecas Utilizadas
- **React 19 & TypeScript 5:** Framework de interface e tipagem estática rigorosa.
- **Tailwind CSS 4:** Estilização utilitária, temas Claro/Escuro e design responsivo.
- **@google/genai:** SDK oficial do Google Gemini para geração, edição incremental e auditoria arquitetural no backend.
- **Firebase & Cloud Firestore:** Autenticação (E-mail/Senha e Google SSO) e persistência sincronizada em nuvem.
- **SheetJS (`xlsx`), `docx`, `html-to-image` & `jsPDF`:** Exportação de planilhas Excel multi-abas (`.xlsx`), CSV, propostas Word (`.docx`), PNG/SVG e relatórios PDF.
- **D3 Geo (`d3-geo`), `topojson-client` & `world-atlas`:** Renderização vetorial do Mapa Global & Disaster Recovery.
- **Lucide React & Motion:** Biblioteca de ícones e animações fluidas de interface.

---

## 📁 Estrutura de Pastas

```
├── public/                     # Assets estáticos
├── server/                     # Módulos backend (Cloud Deploy & Terraform Engine)
│   ├── cloudAuthVerifier.ts        # Verificação, descoberta e controle AWS/GCP/Azure/OCI
│   ├── cloudSessionStore.ts        # Sessões efêmeras de credenciais em RAM
│   └── terraformEngine.ts          # Execução assíncrona de Terraform CLI
├── src/
│   ├── components/             # 28 Componentes React (100% traduzidos em PT/EN/ES)
│   │   ├── Canvas.tsx              # Área de desenho vetorial interativa
│   │   ├── GlobalMapView.tsx       # Mapa-múndi interativo & simulador de DR
│   │   ├── AiModifyBar.tsx         # Edição incremental da arquitetura via prompt IA
│   │   ├── AiPromptModal.tsx       # Gerador e auditor arquitetural Gemini
│   │   ├── CloudDeployModal.tsx    # Conexão live e controle real em nuvem
│   │   ├── CostModal.tsx           # Calculadora FinOps, comparador e exportação
│   │   ├── TerraformModal.tsx      # Gerador e executor IaC Terraform
│   │   ├── ProposalModal.tsx       # Gerador de propostas comerciais DOCX
│   │   ├── LanguageSelector.tsx    # Seletor de idiomas (PT-BR, EN, ES)
│   │   ├── PropertyPanel.tsx       # Inspetor de propriedades (Direita)
│   │   ├── SidebarCatalog.tsx      # Catálogo multi-cloud & ferramentas (Esquerda)
│   │   ├── Navbar.tsx              # Barra superior de navegação e ações
│   │   └── ...
│   ├── data/                   # Catálogos de 7 nuvens, regiões, templates e changelog
│   │   ├── cloudIcons.ts / cloudLogos.ts / cloudRegions.ts
│   │   ├── magaluIcons.ts / mgcTemplates.ts
│   │   ├── huaweiIcons.ts / alibabaIcons.ts / huaweiAlibabaTemplates.ts
│   │   ├── c4Icons.ts / archimateIcons.ts / togafIcons.ts / onPremisesIcons.ts
│   │   ├── globalDrTemplates.ts / enterpriseTemplates.ts / templates.ts
│   │   └── changelogData.ts        # Histórico de versões sincronizado com CHANGELOG.md
│   ├── i18n/                   # Internacionalização completa (PT-BR, EN, ES)
│   │   ├── LanguageContext.tsx
│   │   └── translations.ts
│   ├── utils/                  # Motores de custo, planilhas, DOCX, IaC e layout
│   │   ├── costCalculator.ts
│   │   ├── spreadsheetExport.ts    # Exportação Excel (.xlsx) multi-abas e CSV
│   │   ├── proposalDocxGenerator.ts
│   │   ├── terraformGenerator.ts
│   │   ├── autoLayout.ts / templateLayout.ts / linkRouting.ts
│   │   └── exportUtils.ts / protocolInfer.ts / storageUtils.ts
│   ├── types.ts                # Definições de tipos TypeScript do projeto
│   ├── App.tsx                 # Componente raiz da aplicação
│   └── main.tsx                # Ponto de entrada React
├── server.ts                   # Servidor Express + Vite middleware + proxy Gemini
├── CHANGELOG.md                # Histórico completo de versões (v1.0.0 → v2.0.0)
├── DOCUMENTACAO.md             # Manual oficial detalhado do produto
├── AWS_DEPLOY_GUIDE.md         # Guia de deploy em AWS
├── GCP_DEPLOY_GUIDE.md         # Guia de deploy em Google Cloud
├── .env.example                # Exemplo de variáveis de ambiente
├── package.json                # Dependências e scripts do projeto
└── tsconfig.json               # Configuração do TypeScript
```

---

## 📦 Como Executar o Projeto Localmente

### Pré-requisitos
- **Node.js** (versão 18 ou superior)
- **npm** ou **bun**

### Passo a Passo

1. **Clonar o repositório:**
   ```bash
   git clone https://github.com/edsinfobr/multicloudcancasstudiov2.git
   cd multicloudcancasstudiov2
   ```

2. **Instalar as dependências:**
   ```bash
   npm install
   ```

3. **Configurar as Variáveis de Ambiente:**
   Crie um arquivo `.env` baseado no `.env.example`:
   ```bash
   cp .env.example .env
   ```
   Adicione sua chave de API do Google Gemini no arquivo `.env`:
   ```env
   GEMINI_API_KEY=sua_chave_aqui
   ```

4. **Iniciar o Servidor de Desenvolvimento:**
   ```bash
   npm run dev
   ```
   Abra o seu navegador e acesse `http://localhost:3000`.

---

## ⚡ Scripts Disponíveis

- `npm run dev`: Inicia o servidor de desenvolvimento Express + Vite.
- `npm run build`: Compila o código frontend e o backend em pacotes para produção (`dist/`).
- `npm run start`: Executa o servidor compilado em modo de produção.
- `npm run lint`: Executa a verificação estática de tipos com o TypeScript (`tsc --noEmit`).

---

## 📚 Documentação & Guias do Repositório

- 📝 **[Histórico de Versões (`CHANGELOG.md`)](./CHANGELOG.md)** — Registro completo de todas as releases desde a `v1.0.0` até a `v2.0.0`.
- 📖 **[Manual do Produto (`DOCUMENTACAO.md`)](./DOCUMENTACAO.md)** — Guia completo de recursos, provedores, Mapa Global, IA, FinOps, Terraform, Cloud Deploy e atalhos.
- ☁️ **[Guia de Deploy AWS (`AWS_DEPLOY_GUIDE.md`)](./AWS_DEPLOY_GUIDE.md)** — Instruções para publicação em ambiente AWS.
- ☁️ **[Guia de Deploy GCP (`GCP_DEPLOY_GUIDE.md`)](./GCP_DEPLOY_GUIDE.md)** — Instruções para publicação no Google Cloud Run / GCP.

---

## 💬 Feedback, Sugestões e Suporte

Sua opinião e colaboração são muito importantes para o aprimoramento contínuo do **MultiCloud Canvas Studio**!

Se você encontrou algum erro (bug), tem ideias de novas funcionalidades, dicas de melhoria de usabilidade ou gostaria de enviar um elogio:

- **E-mail de Contato Directo:** [`edsinfobr@gmail.com`](mailto:edsinfobr@gmail.com)
- **Atalho no App:** Clique no botão **"Feedback"** na barra superior (Navbar) ou no link de rodapé da aplicação para abrir a janela interativa de envio formatado com opções para:
  - 🐛 **Reportar Erros e Bugs**
  - 💡 **Sugerir Novas Funcionalidades e Ícones**
  - 🧠 **Compartilhar Dicas de UX e Produtividade**
  - ❤️ **Enviar Elogios e Avaliações Gerais**

---

## 👨‍💻 Autor e Mantenedor

Desenvolvido e mantido com 💙 por [**@edsinfobr**](https://github.com/edsinfobr).

---

## 📄 Licença

Este projeto está licenciado sob a Licença **MIT**. Sinta-se à vontade para modificar e distribuir conforme necessário.
