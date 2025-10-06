# F5 Estratégia - Sistema de Cases e Geração de Copy

Sistema desenvolvido para a F5 Estratégia de Odontologia para gerenciar cases de sucesso e gerar copys de marketing personalizadas usando inteligência artificial.

## 🎯 Objetivo

Este sistema permite:
- **Coletar dados de cases de sucesso** com métricas detalhadas de performance
- **Armazenar referências de copy** que funcionaram bem
- **Gerar copys personalizadas** usando IA baseada nas referências
- **Exportar relatórios em PDF** com templates para criação de arte
- **Visualizar métricas** em dashboards interativos

## 🚀 Funcionalidades

### 📊 Gestão de Cases
- Formulário completo para coleta de dados de cases
- Métricas de performance (leads, conversões, ROI, etc.)
- Histórico de evolução por períodos
- Status de acompanhamento dos cases

### 📝 Referências de Copy
- Armazenamento de copys que funcionaram
- Categorização por tipo (Post, Carrossel, Roteiro de Vídeo, etc.)
- Metadados (público-alvo, tom, contexto)
- Análise de elementos-chave (storytelling, métricas)

### 🤖 Geração de Copy com IA
- Análise automática das referências
- Geração de copys personalizadas por tipo
- Adaptação para o ICP: executivos dentistas donos de clínicas
- Manutenção do tom e storytelling das referências
- Sistema de confiança baseado na qualidade das referências

### 📄 Relatórios e Exportação
- PDF com copys geradas organizadas por tipo
- Templates visuais para criação de arte
- Instruções de design e paleta de cores
- Métricas detalhadas do case

### 📈 Dashboard Interativo
- Visualização de KPIs principais
- Comparação de performance entre períodos
- Análise de tendências e crescimento
- Interface intuitiva para navegação

## 🛠️ Tecnologias Utilizadas

- **Frontend**: React + TypeScript + Tailwind CSS
- **Backend**: Node.js + Express + TypeScript
- **Banco de Dados**: PostgreSQL + Prisma ORM
- **Geração de PDF**: jsPDF + autoTable
- **UI Components**: Radix UI + shadcn/ui
- **Estado**: TanStack Query (React Query)
- **Build**: Vite + Turbo (Monorepo)

## 📁 Estrutura do Projeto

```
├── apps/
│   ├── web/                 # Frontend React
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── cases/   # Componentes específicos de cases
│   │   │   │   └── ui/      # Componentes de UI reutilizáveis
│   │   │   ├── pages/       # Páginas principais
│   │   │   ├── lib/         # Utilitários e geradores
│   │   │   └── data/        # Dados mockados
│   │   └── package.json
│   └── api/                 # Backend API
├── packages/
│   ├── database/            # Schema Prisma
│   └── shared/              # Tipos compartilhados
└── README.md
```

## 🗄️ Modelo de Dados

### Case
- Informações básicas (título, clínica, dentista)
- Status de acompanhamento
- Relacionamentos com métricas e referências

### CaseMetrics
- Dados de performance por período
- Métricas de marketing (leads, CPL, agendamentos)
- Métricas financeiras (faturamento, ROI, ticket médio)
- Métricas de performance (taxa comparecimento, conversão)

### CopyReference
- Conteúdo da copy de referência
- Tipo e metadados
- Público-alvo e tom
- Elementos-chave identificados

### GeneratedCopy
- Copy gerada pela IA
- Metadados da geração (prompt, confiança)
- Status e feedback do usuário

## 🎨 Design System

### Paleta de Cores
- **Primária**: Laranja (#F97316) - F5 Estratégia
- **Secundária**: Verde (#10B981) - Sucesso/Performance
- **Neutras**: Tons de cinza para textos e backgrounds

### Tipografia
- **Títulos**: Fontes bold, sans-serif
- **Corpo**: Fontes regulares, legíveis
- **Destaques**: Cores contrastantes para métricas importantes

### Componentes
- Cards com bordas arredondadas
- Badges para status e categorias
- Botões com estados de loading
- Tabelas responsivas
- Modais e tooltips informativos

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+
- PostgreSQL
- pnpm

### Instalação
```bash
# Instalar dependências
pnpm install

# Configurar banco de dados
cp env.example .env
# Editar .env com suas credenciais

# Executar migrações
pnpm db:push

# Gerar cliente Prisma
pnpm db:generate

# Executar em desenvolvimento
pnpm dev
```

### Scripts Disponíveis
```bash
pnpm dev          # Executar em desenvolvimento
pnpm build        # Build para produção
pnpm lint         # Verificar código
pnpm format       # Formatar código
pnpm db:studio    # Interface do banco
```

## 📋 Formulário de Coleta

O formulário está estruturado em 3 abas:

### 1. Informações Básicas
- Título do case
- Nome da clínica
- Nome do dentista
- Descrição do contexto

### 2. Métricas
- Dados por período (mês/ano)
- Métricas de marketing e financeiras
- Observações contextuais
- Cálculos automáticos de ROI

### 3. Referências de Copy
- Conteúdo das copys que funcionaram
- Categorização por tipo
- Metadados de público e tom
- Contexto e descrição

## 🤖 Sistema de IA

### Análise de Referências
- Identificação de padrões de sucesso
- Extração de elementos-chave
- Análise de tom e público-alvo
- Cálculo de confiança baseado na qualidade

### Geração de Copy
- Adaptação por tipo de conteúdo
- Manutenção do storytelling
- Foco em métricas e transformação
- Personalização para o ICP

### Tipos Suportados
- **Post Estático**: Para redes sociais
- **Carrossel**: Relatórios de performance
- **Roteiro de Vídeo**: Estrutura temporal
- **Story**: Formato vertical
- **Reel**: Conteúdo dinâmico

## 📊 Dashboard

### KPIs Principais
- Total de cases cadastrados
- Faturamento total dos cases
- ROI médio
- Total de leads gerados

### Visualização de Cases
- Seleção de case específico
- Métricas detalhadas por período
- Referências de copy organizadas
- Copys geradas pela IA

### Análise de Performance
- Gráficos de evolução
- Comparação entre períodos
- Identificação de tendências
- Insights automáticos

## 📄 Relatórios PDF

### Estrutura do Relatório
1. **Capa e Sumário Executivo**
2. **Métricas Detalhadas** (tabelas)
3. **Referências de Copy** (organizadas)
4. **Copys Geradas** (com confiança)
5. **Templates para Arte** (instruções visuais)

### Templates Visuais
- Paleta de cores F5 Estratégia
- Instruções de design por tipo
- Elementos visuais recomendados
- Estrutura de layout

## 🎯 ICP e Público-Alvo

### Perfil do Cliente
- **Executivos dentistas** donos de clínicas
- Buscam **escalabilidade** e **previsibilidade**
- Valorizam **métricas claras** e **resultados**
- Precisam de **estratégia** e **execução**

### Elementos de Copy
- **Storytelling**: Narrativa de transformação
- **Métricas**: Números concretos e ROI
- **Urgência**: Call-to-actions persuasivos
- **Credibilidade**: Foco em estratégia e especialização

## 🔮 Próximos Passos

### Melhorias Planejadas
- [ ] Integração com APIs de IA reais (OpenAI, Claude)
- [ ] Sistema de feedback e aprendizado
- [ ] Templates visuais automáticos
- [ ] Integração com redes sociais
- [ ] Analytics de performance das copys
- [ ] Sistema de A/B testing

### Funcionalidades Avançadas
- [ ] Geração de imagens com IA
- [ ] Agendamento automático de posts
- [ ] Análise de sentimento das copys
- [ ] Otimização baseada em performance
- [ ] Integração com CRMs odontológicos

## 📞 Suporte

Para dúvidas ou sugestões sobre o sistema, entre em contato com a equipe de desenvolvimento da F5 Estratégia.

---

**F5 Estratégia de Odontologia** - Transformando clínicas através de estratégia e execução.