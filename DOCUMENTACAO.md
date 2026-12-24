# 📖 Documentação Oficial — MultiCloud Canvas Studio (`v2.0.0`)

Bem-vindo à documentação oficial do **MultiCloud Canvas Studio**, a plataforma web moderna e especializada em **desenho, mapa global & Disaster Recovery, governança FinOps, geração/execução de Terraform e deploy real para arquiteturas multi-cloud**.

---

## 📑 Sumário

1. [Visão Geral & Proposta de Valor](#1-visão-geral--proposta-de-valor)
2. [Guia de Início Rápido (Quickstart)](#2-guia-de-início-rápido-quickstart)
3. [Provedores & Catálogo de Serviços (7 Nuvens + Enterprise)](#3-provedores--catálogo-de-serviços-7-nuvens--enterprise)
4. [Contêineres de Rede & Conexões Inteligentes](#4-contêineres-de-rede--conexões-inteligentes)
5. [Visão de Mapa Global & Disaster Recovery (DR)](#5-visão-de-mapa-global--disaster-recovery-dr)
6. [Inteligência Artificial (Google Gemini — Geração, Edição & Auditoria)](#6-inteligência-artificial-google-gemini--geração-edição--auditoria)
7. [FinOps, Calculadora de Custos & Planilhas (.xlsx / .csv)](#7-finops-calculadora-de-custos--planilhas-xlsx--csv)
8. [Infraestrutura como Código (Terraform IaC & Cloud Deploy Live)](#8-infraestrutura-como-código-terraform-iac--cloud-deploy-live)
9. [Gerador de Propostas Comerciais em Word (.docx)](#9-gerador-de-propostas-comerciais-em-word-docx)
10. [Linter de Segurança & Melhores Práticas](#10-linter-de-segurança--melhores-práticas)
11. [Sistema de Versionamento de Arquiteturas](#11-sistema-de-versionamento-de-arquiteturas)
12. [Persistência em Nuvem, Google Workspace & Idiomas (PT / EN / ES)](#12-persistência-em-nuvem-google-workspace--idiomas-pt--en--es)
13. [Atalhos de Teclado (Cheat Sheet)](#13-atalhos-de-teclado-cheat-sheet)
14. [Perguntas Frequentes (FAQ)](#14-perguntas-frequentes-faq)

---

## 1. Visão Geral & Proposta de Valor

O **MultiCloud Canvas Studio** foi concebido para atender arquitetos de soluções, engenheiros de nuvem, consultores técnicos e líderes de tecnologia (CTOs/Tech Leads) que precisam modelar sistemas complexos com rapidez, precisão visual e rigor técnico.

### Principais Diferenciais:
- **Abordagem Real Multi-Cloud (7 Nuvens)**: Trabalhe simultaneamente com **AWS, Microsoft Azure, Google Cloud (GCP), Oracle Cloud (OCI), Magalu Cloud (MGC), Huawei Cloud, Alibaba Cloud**, **Kubernetes**, **On-Premises** e frameworks corporativos (**C4 Model, ArchiMate 3.2 e TOGAF ADM**) no mesmo diagrama.
- **Além do Desenho Estático**: O diagrama é um modelo computacional vivo. Cada nó possui metadados de computação, rede, região geográfica, custo mensal e tipos de recursos compatíveis com Terraform e planilhas `.xlsx`/`.csv`.
- **Mapa Global & Simulação de DR**: Visualize sua topologia em um mapa-múndi interativo com cálculo de latência (RTT) e simulação de failover regional (RTO/RPO).
- **Inteligência Artificial Nativa**: Assistente de IA acoplado com modelos Google Gemini para gerar arquiteturas do zero, **editar diagramas existentes via prompt em linguagem natural** e auditar pontos cegos.
- **Orientado a Negócios & Vendas**: Gere propostas técnicas e comerciais formatadas para Microsoft Word (`.docx`) e planilhas Excel multi-abas (`.xlsx`) em segundos.
- **Totalmente Internacionalizado**: Interface 100% traduzida em **Português (PT-BR)**, **English (EN)** e **Español (ES)**.

---

## 2. Guia de Início Rápido (Quickstart)

### 2.1 Modos de Acesso
Ao acessar a plataforma, você pode:
- **Entrar com E-mail e Senha**: Para salvar suas arquiteturas na nuvem e acessá-las de qualquer navegador.
- **Continuar com o Google**: Login instantâneo com autenticação federada (Google SSO).
- **Acessar como Convidado (Modo Offline)**: Comece a desenhar imediatamente sem necessidade de cadastro prévio.

### 2.2 Navegando no Canvas
- **Adicionar Nós**: Abra o catálogo na barra lateral esquerda (`SidebarCatalog`), selecione o provedor desejado e arraste o serviço para a grade.
- **Mover e Posicionar**: Clique e arraste nós individualmente ou faça uma caixa de seleção para mover múltiplos componentes.
- **Zoom & Pan**:
  - Zoom: Utilize a roda do mouse (*Scroll*) ou os botões `+` e `-` na barra superior.
  - Pan (Arrastar Tela): Segure a tecla `Espaço` e arraste com o mouse, ou clique com o botão do meio do mouse.
  - Ajustar à Tela (*Fit*): Clique no botão de centralização na Navbar para enquadrar todos os elementos perfeitamente.
- **Painel de Propriedades**: Selecione qualquer nó para inspecionar nome, tipo de instância, vCPU, memória, portas e custo estimado no painel direito.

---

## 3. Provedores & Catálogo de Serviços (7 Nuvens + Enterprise)

A plataforma conta com centenas de **serviços oficiais categorizados** cobrindo **7 nuvens globais e brasileiras**, On-Premises, IA Generativa e frameworks de arquitetura corporativa:

| Provedor / Catálogo | Cores Oficiais | Principais Serviços Suportados |
| :--- | :--- | :--- |
| **AWS** | Laranja (`#FF9900`) | EC2, Lambda, ECS, EKS, S3, RDS, DynamoDB, VPC, ALB/NLB, CloudFront, Route53, SQS, SNS, WAF, Control Tower, GuardDuty, Network Firewall |
| **Microsoft Azure** | Azul (`#0078D4`) | Virtual Machines, App Service, Functions, AKS, Blob Storage, Azure SQL, Cosmos DB, VNet, App Gateway, Front Door, Key Vault |
| **Google Cloud (GCP)** | Azul/Verde (`#4285F4`) | Compute Engine, Cloud Run, Cloud Functions, GKE, Cloud Storage, Cloud SQL, BigQuery, VPC, Cloud Armor, Vertex AI, Pub/Sub |
| **Oracle Cloud (OCI)** | Vermelho (`#C74634`) | Compute Instances, OKE, Autonomous Database, Exadata, Object Storage, VCN, MySQL HeatWave, FastConnect, Vault |
| **Magalu Cloud (MGC)** | Azul (`#0086FF`) | Virtual Machines, Kubernetes MKS, Container Registry, Block Storage NVMe, Object Storage S3, VPC, Databases DBaaS (`br-se1`, `br-ne1`) |
| **Huawei Cloud** | Vermelho (`#CF0A2C`) | ECS, CCE, FunctionGraph, OBS, EVS, RDS, GaussDB, DCS Redis, VPC, ELB, WAF, CDN, ModelArts, GaussDB DWS (`sa-brazil-1`, `la-south-2`) |
| **Alibaba Cloud** | Laranja (`#FF6A00`) | ECS, ACK, Function Compute, OSS, NAS, ApsaraDB RDS, PolarDB, Tair/Redis, VPC/VSwitch, ALB/SLB, WAF, CDN, PAI/Qwen, MaxCompute |
| **Kubernetes & On-Premises** | Azul/Grafite (`#326CE5`) | Pod, Deployment, Ingress, PVC, VMware vSphere/vCenter, Nutanix AHV, Hyper-V, Firewalls e Datacenters locais |
| **IA & Enterprise** | Índigo/Roxo (`#6366F1`) | OpenAI, Claude, Gemini, Llama, DeepSeek, Vector DBs, **C4 Model**, **ArchiMate 3.2** e **TOGAF ADM** |

---

## 4. Contêineres de Rede & Conexões Inteligentes

### 4.1 Limites de Rede (Network Enclosures)
Estruture sua topologia criando zonas lógicas isoladas:
- **VPC / VNet / VCN**: Redes virtuais de nuvem com definição de blocos CIDR (ex: `10.0.0.0/16`).
- **Subredes Públicas (DMZ)**: Zonas com acesso à Internet para Load Balancers, NAT Gateways e APIs públicas.
- **Subredes Privadas**: Zonas isoladas para microsserviços, workers e bancos de dados.
- **Resource Groups & Compartimentos**: Agrupamentos corporativos para governança e faturamento.

### 4.2 Conexões Inteligentes & Protocolos
Ao ligar dois serviços por uma linha conectora, o estúdio infere automaticamente o protocolo e a porta de rede mais provável:
- **Web/API**: `HTTPS (443)` ou `HTTP (80)`
- **Microsserviços Modernos**: `gRPC / HTTP/2 (50051)`
- **Bancos de Dados Relacionais**: `PostgreSQL (5432)`, `MySQL (3306)`, `Oracle SQL (1521)`, `SQL Server (1433)`
- **Caches & Mensageria**: `Redis (6379)`, `Kafka / AMQP (9092 / 5672)`
- **Roteamento Interno**: Roteamento ortogonal, reto, curvo ou em arco com controle de estilo e espessura.

---

## 5. Visão de Mapa Global & Disaster Recovery (DR)

Acesse a visualização geográfica diretamente pelo botão **Mapa Global** na barra superior para planejar arquiteturas multi-região e estratégias de continuidade de negócios:
- **Mapa-Múndi Vetorial Interativo**: Renderizado com `d3-geo` e `world-atlas`, exibindo os sites/regiões ativos das **7 nuvens** com presets de câmera (**Mundo**, **Brasil**, **Américas**, **Europa** e **APAC**) e zoom/pan fluidos.
- **Distância & Latência (RTT)**: Cálculo automático da distância geodésica em quilômetros e estimativa de latência (ms) entre regiões primárias e secundárias.
- **Simulador de Estratégias de DR**: Avalie e simule **Active-Active**, **Warm Standby**, **Pilot Light** e **Active-Passive** com métricas de **RTO / RPO** e simulação de falha regional (*Failover*).
- **Templates Globais & Exportação PNG**: Carregue templates multi-região prontos (MGC Brasil, Huawei LATAM DR, Alibaba Global GDN, Multi-Cloud Active-Active e Transatlântico) e exporte o mapa em PNG de alta resolução.

---

## 6. Inteligência Artificial (Google Gemini — Geração, Edição & Auditoria)

O estúdio integra a API oficial `@google/genai` (executada em proxy backend seguro no servidor Express) para elevar a produtividade técnica:

### 6.1 Geração de Arquitetura por Prompt
Descreva sua necessidade em linguagem natural:
> *"Crie uma arquitetura na AWS altamente disponível para e-commerce com ALB, Auto Scaling de instâncias em 2 zonas, RDS PostgreSQL Multi-AZ, Redis para cache e S3 com CloudFront."*

A IA interpreta a solicitação, calcula o posicionamento espacial relativo, organiza as subredes e conecta os serviços com os protocolos corretos.

### 6.2 Alteração Incremental da Arquitetura via Prompt (`Alterar com IA`)
Diretamente sobre o canvas, abra a barra **Alterar com IA** para evoluir um diagrama existente usando linguagem natural:
> *"Adicione um WAF na frente do Load Balancer, inclua réplica de banco em outra região para DR e conecte com cache Redis."*

O estúdio preserva os metadados do projeto, exibe um resumo visual (*diff*) dos elementos adicionados, modificados ou removidos, aplica normalização automática anti-sobreposição de layout e permite reverter tudo em 1 clique (**Desfazer / Undo**).

### 6.3 Auditoria Arquitetural Automatizada
A IA analisa o diagrama desenhado e fornece:
- **Nota de Alta Disponibilidade (HA)**: Avaliação de redundância e zonas de disponibilidade.
- **Nota de Segurança**: Exposição pública de portas sensíveis e falta de firewalls/WAF.
- **Nota FinOps**: Recomendações de escalabilidade e economia de custos.
- **Plano de Melhorias**: Ações sugeridas em formato de checklist de engenharia.

---

## 7. FinOps, Calculadora de Custos & Planilhas (`.xlsx` / `.csv`)

Compreenda o impacto financeiro das decisões arquiteturais antes de subir um único recurso:
- **Dois Modos Dedicados**: Alterne entre **Arquitetura Atual (Normal)** (foco 100% nos nós do canvas) e **Comparativo de Provedores** (benchmark multi-cloud simultâneo com compromissos 1 ano / 3 anos).
- **Moedas USD & BRL**: Conversão em tempo real com taxa de câmbio configurável.
- **Exportação em Planilha Excel Multi-Abas (`.xlsx`)**: Baixe um workbook completo com 5 abas formatadas e colunas auto-ajustadas (**Resumo**, **Recursos**, **Redes e Containers**, **Conexoes** e **Comparativo Custos**), com proteção integrada contra *Formula Injection*.
- **Exportação CSV & PDF**:
  - **CSV UTF-8 (BOM)**: Inventário completo de recursos, redes, CIDRs, especificações e custos pronto para Excel, Google Sheets, Power BI e Python/pandas.
  - **Relatório PDF de Custos**: Documento formal executivo com gráficos de distribuição por categoria (Compute, Storage, Database, Network).

---

## 8. Infraestrutura como Código (Terraform IaC & Cloud Deploy Live)

O MultiCloud Canvas Studio não é apenas uma ferramenta gráfica, ele é um compilador de topologia e painel operacional:
- **Geração Automática Multi-Cloud**: Gere arquivos `providers.tf`, `main.tf`, `variables.tf`, `terraform.tfvars` e `outputs.tf` para **AWS (`aws`)**, **Azure (`azurerm`)**, **GCP (`google`)**, **OCI (`oci`)**, **Magalu Cloud (`magalucloud/mgc`)**, **Huawei Cloud (`huaweicloud/huaweicloud`)** e **Alibaba Cloud (`aliyun/alicloud`)**.
- **Cloud Deploy Live (AWS, GCP, Azure e OCI)**: Autentique-se via API oficial com credenciais efêmeras mantidas apenas na memória RAM do servidor, descubra/importe recursos reais para o canvas e execute controles diretos **Start / Stop / Reboot**.
- **Motor Terraform CLI**: Execute de forma assíncrona `init`, `validate`, `plan`, `apply`, `refresh` e `destroy` acompanhando o status ao vivo nos nós do diagrama.

---

## 9. Gerador de Propostas Comerciais em Word (.docx)

Uma das ferramentas mais poderosas para pré-vendas e consultoria:
- **Formato Nativo Word (`.docx`)**: Arquivo perfeitamente editável, sem dependências externas, compatível com Microsoft Word, LibreOffice e Google Docs.
- **Dois Modos Especializados**:
  1. **Proposta de Nova Implementação**: Focada em soluções Green-field, modernização de microsserviços, PoCs e MVPs.
  2. **Proposta de Migração para a Nuvem**: Baseada no framework de **7 Rs da AWS/Gartner** (*Rehost, Replatform, Refactor, Repurchase, Retain, Retire, Relocate*), com plano de cutover e mitigação de riscos de indisponibilidade.
- **Conteúdo Gerado Automaticamente**:
  - Capa executiva com paleta corporativa elegante.
  - Sumário Executivo contextualizado com a volumetria do diagrama.
  - Inventário completo de serviços organizados em tabelas de especificação.
  - Snapshot visual em alta resolução da arquitetura inserido diretamente no documento.
  - Estimativa de custos operacionais e cronograma sugerido em semanas.

---

## 10. Linter de Segurança & Melhores Práticas

Localizado no menu **Linter**, este módulo executa uma bateria de verificações automáticas:
- ❌ **Single Point of Failure (SPOF)**: Identifica bancos de dados ou servidores essenciais sem réplica ou zonas secundárias.
- ❌ **Portas de Gestão Abertas**: Alerta caso portas sensíveis (`SSH 22`, `RDP 3389`, `Telnet 23`, `Banco 5432/3306`) estejam ligadas a redes públicas.
- ⚠️ **Falta de WAF / Proteção de Borda**: Avisa caso APIs públicas não possuam Cloud Armor, AWS WAF ou Application Gateway.
- ⚠️ **Ausência de HTTPS**: Detecta links de front-end operando em texto plano HTTP.

---

## 11. Sistema de Versionamento de Arquiteturas

No rodapé inferior do estúdio encontra-se a barra de **Abas de Versão (`VersionTabsBar`)**:
- **Criação de Versões**: Inicie com a `v1.0 (Atual)` e crie novas versões para planejar a fase seguinte (`v1.1`, `v2.0`).
- **Ramificação & Duplicação**: Duplique a versão ativa com 1 clique para testar um cenário alternativo (ex: *"Cenário Serverless vs Cenário Kubernetes"*).
- **Isolamento de Histórico**: Cada aba mantém seu próprio conjunto de nós, links, contêineres e custos, permitindo comparações instantâneas durante reuniões com clientes.

---

## 12. Persistência em Nuvem, Google Workspace & Idiomas (PT / EN / ES)

### 12.1 Cloud Firestore
- Projetos vinculados à sua conta de usuário são salvos automaticamente no Firestore.
- Gerencie seus diagramas salvos no modal **"Minhas Arquiteturas Salvas"** com busca, data de alteração e prévia.
- Isolamento criptográfico estrito por UID de usuário garantido por `firestore.rules`.

### 12.2 Google Drive & Gmail
- **Google Drive**: Salve o diagrama diretamente no seu Drive pessoal ou abra arquivos `.json` salvos anteriormente.
- **Gmail**: Envie um e-mail formatado com sumário da arquitetura, métricas de FinOps e link do projeto para stakeholders em um clique.

### 12.3 Preferências do Perfil de Usuário & Carimbo Padrão
Acesse o menu do usuário na barra superior e clique em **"Preferências do Perfil"** para configurar preferências persistentes na nuvem:
- **Tema Visual**: Escolha entre Modo Escuro (*Dark Mode*) ou Modo Claro (*Light Mode*). Sua escolha é salva no Firestore e restaurada em qualquer dispositivo ou navegador logado.
- **Menus Laterais**: Defina se o Catálogo de Serviços (lado esquerdo) e/ou o Painel de Propriedades (lado direito) devem iniciar recolhidos (*collapsed*) ou expandidos. Toggles feitos no canvas também sincronizam com o perfil automaticamente.
- **Carimbo Padrão do Diagrama**: Defina os dados oficiais de assinatura (Nome do Autor, Cargo/Posição, Empresa/Organização e flag de exibição no Canvas).

### 12.4 Troca Dinâmica de Idioma (PT-BR, EN, ES)
Use o seletor de idiomas na barra superior (ou na tela inicial de autenticação) para alternar instantaneamente toda a interface — incluindo menus, catálogo, Mapa Global, Calculadora FinOps, modais de IA, propostas, documentação e changelog — entre **Português**, **English** e **Español**.

---

## 13. Atalhos de Teclado (Cheat Sheet)

| Atalho | Ação |
| :--- | :--- |
| `Ctrl + Z` / `Cmd + Z` | Desfazer última alteração (Undo) |
| `Ctrl + Y` / `Cmd + Y` | Refazer alteração (Redo) |
| `Delete` / `Backspace` | Remover nó, link ou contêiner selecionado |
| `Espaço + Arrastar` | Modo Pan (Navegação livre pelo canvas) |
| `Roda do Mouse` | Controle dinâmico de Zoom |
| `Ctrl + S` | Salvar arquitetura no Firestore / Nuvem |
| `F` | Ajustar diagrama à tela (*Fit to screen*) |
| `Esc` | Limpar seleções e fechar modais ativos |

---

## 14. Perguntas Frequentes (FAQ)

### P: Meus dados e diagramas são compartilhados publicamente?
**R:** Não. Todas as regras de segurança do banco de dados Firestore garantem que apenas a sua conta autenticada tem permissão de leitura, alteração e exclusão sobre os seus diagramas. Se você utilizar o modo Convidado, os dados ficam apenas na memória local do seu navegador.

### P: Os ícones e serviços são oficiais?
**R:** Sim. Todos os ícones, nomes e códigos de serviços seguem rigorosamente os padrões visuais e especificações de arquitetura dos provedores suportados (**AWS, Microsoft Azure, Google Cloud, Oracle Cloud, Magalu Cloud, Huawei Cloud, Alibaba Cloud**, Kubernetes, C4 Model, ArchiMate e TOGAF).

### P: Posso editar o código Terraform gerado ou exportar para Excel/BI?
**R:** Sim! O código gerado segue o padrão HashiCorp HCL (pronto para Git e CI/CD) e você também pode exportar todo o inventário de arquitetura e custos em planilhas **Excel multi-abas (`.xlsx`)** ou **CSV UTF-8** para manipulação posterior em Excel, Google Sheets, Power BI ou Python.

### P: Como posso enviar sugestões ou reportar problemas?
**R:** Basta clicar no link de **Feedback** no rodapé ou na barra superior. Seus comentários são enviados diretamente para a equipe técnica responsável (`edsinfobr@gmail.com`).
