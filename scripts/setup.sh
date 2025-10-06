#!/bin/bash

# Financial Analysis SaaS - Setup Script
echo "🚀 Configurando Financial Analysis SaaS..."

# Verificar se Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não encontrado. Por favor, instale Node.js 18+ primeiro."
    exit 1
fi

# Verificar versão do Node.js
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js versão 18+ é necessária. Versão atual: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) encontrado"

# Verificar se PostgreSQL está instalado
if ! command -v psql &> /dev/null; then
    echo "⚠️  PostgreSQL não encontrado. Certifique-se de que está instalado e rodando."
    echo "   macOS: brew install postgresql"
    echo "   Ubuntu: sudo apt-get install postgresql"
    echo "   Windows: https://www.postgresql.org/download/windows/"
fi

# Instalar dependências
echo "📦 Instalando dependências..."
npm install

# Configurar variáveis de ambiente
echo "⚙️  Configurando variáveis de ambiente..."
if [ ! -f .env ]; then
    cp env.example .env
    echo "📝 Arquivo .env criado. Por favor, edite com suas configurações."
    echo "   Especialmente importante: DATABASE_URL"
else
    echo "✅ Arquivo .env já existe"
fi

# Configurar banco de dados
echo "🗄️  Configurando banco de dados..."
cd packages/database

# Gerar cliente Prisma
echo "   Gerando cliente Prisma..."
npx prisma generate

# Aplicar migrações
echo "   Aplicando migrações do banco..."
npx prisma db push

cd ../..

# Verificar se tudo está funcionando
echo "🔍 Verificando configuração..."

# Testar conexão com banco
echo "   Testando conexão com banco de dados..."
cd packages/database
if npx prisma db pull --force > /dev/null 2>&1; then
    echo "✅ Conexão com banco de dados OK"
else
    echo "❌ Erro na conexão com banco de dados"
    echo "   Verifique se PostgreSQL está rodando e as configurações no .env"
fi

cd ../..

echo ""
echo "🎉 Configuração concluída!"
echo ""
echo "📋 Próximos passos:"
echo "   1. Edite o arquivo .env com suas configurações"
echo "   2. Execute: npm run dev"
echo ""
echo "🌐 URLs:"
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:3001"
echo "   API Docs: http://localhost:3001/api/v1"
echo ""
echo "📚 Documentação completa: README.md"
