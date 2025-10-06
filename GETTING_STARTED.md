# 🚀 Guia de Início Rápido

Este guia te ajudará a configurar e executar o Financial Analysis SaaS em poucos minutos.

## ⚡ Início Rápido (5 minutos)

### 1. Pré-requisitos
- **Node.js 18+** ([Download](https://nodejs.org/))
- **PostgreSQL 14+** ([Download](https://www.postgresql.org/download/))
- **Git** ([Download](https://git-scm.com/))

### 2. Configuração Automática

```bash
# Clone o repositório
git clone <repository-url>
cd financial-analysis-saas

# Execute o script de configuração
chmod +x scripts/setup.sh
./scripts/setup.sh
```

### 3. Configurar Banco de Dados

```bash
# Criar banco PostgreSQL
createdb financial_analysis

# Ou via psql:
psql -U postgres
CREATE DATABASE financial_analysis;
\q
```

### 4. Configurar Variáveis de Ambiente

Edite o arquivo `.env`:

```env
DATABASE_URL="postgresql://seu_usuario:sua_senha@localhost:5432/financial_analysis"
JWT_SECRET="sua-chave-secreta-aqui"
```

### 5. Executar o Projeto

```bash
# Modo desenvolvimento (frontend + backend)
./scripts/dev.sh

# Ou manualmente:
npm run dev
```

### 6. Acessar a Aplicação

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **Health Check**: http://localhost:3001/health

## 🎯 Primeiros Passos

### 1. Criar um Projeto
1. Acesse http://localhost:3000
2. Clique em "Novo Projeto"
3. Preencha os dados básicos

### 2. Inserir Dados DRE
1. Vá para "Inserção de Dados"
2. Selecione seu projeto
3. Preencha os dados DRE (Demonstração de Resultado do Exercício)

### 3. Inserir Fluxo de Caixa
1. Na mesma página, vá para a aba "Fluxo de Caixa"
2. Preencha os dados de entrada e saída de caixa

### 4. Analisar Viabilidade
1. Volte ao Dashboard
2. Selecione seu projeto
3. Vá para a aba "Viabilidade"
4. Configure os parâmetros e calcule

## 📊 Exemplo de Dados

### DRE (Baseado no exemplo "Algas Brasil")

```json
{
  "year": 2024,
  "grossRevenue": 2835998,
  "taxesOnSales": 469920,
  "netRevenue": 2366079,
  "costOfGoodsSold": 764464,
  "administrativeExpenses": 99546,
  "depreciation": 74794,
  "operatingExpenses": 201136,
  "fixedCosts": 397922,
  "financialRevenue": 0,
  "incomeTax": 56255
}
```

### Fluxo de Caixa

```json
{
  "year": 2024,
  "initialAvailability": 0,
  "operationalInflows": 2366079,
  "operationalOutflows": 1519323,
  "financialResult": 0,
  "incomeTax": 56255,
  "investments": 763176
}
```

### Parâmetros de Viabilidade

```json
{
  "discountRate": 22.23,
  "growthRate": 0,
  "initialInvestment": 1000000
}
```

## 🔧 Comandos Úteis

```bash
# Desenvolvimento
npm run dev                 # Frontend + Backend
npm run build              # Build de produção
npm run lint               # Verificar código

# Banco de Dados
npm run db:generate        # Gerar cliente Prisma
npm run db:push           # Aplicar mudanças no banco
npm run db:studio         # Interface visual do banco

# Docker (opcional)
docker-compose up          # Executar com Docker
docker-compose down        # Parar containers
```

## 🐛 Solução de Problemas

### Erro de Conexão com Banco
```bash
# Verificar se PostgreSQL está rodando
pg_ctl status

# Reiniciar PostgreSQL
brew services restart postgresql  # macOS
sudo systemctl restart postgresql # Linux
```

### Erro de Porta em Uso
```bash
# Verificar processos nas portas
lsof -i :3000  # Frontend
lsof -i :3001  # Backend

# Matar processo
kill -9 <PID>
```

### Erro de Dependências
```bash
# Limpar cache e reinstalar
rm -rf node_modules package-lock.json
npm install
```

## 📚 Próximos Passos

1. **Explorar Funcionalidades**: Teste todos os recursos do dashboard
2. **Personalizar**: Adapte os cálculos para suas necessidades
3. **Integrar**: Conecte com outros sistemas
4. **Deploy**: Configure para produção

## 🆘 Precisa de Ajuda?

- **Documentação**: README.md
- **Issues**: GitHub Issues
- **Comunidade**: [Link para comunidade]

---

**🎉 Parabéns! Seu Financial Analysis SaaS está rodando!**
