#!/bin/bash

# Financial Analysis SaaS - Development Script
echo "🚀 Iniciando Financial Analysis SaaS em modo desenvolvimento..."

# Verificar se .env existe
if [ ! -f .env ]; then
    echo "❌ Arquivo .env não encontrado. Execute ./scripts/setup.sh primeiro."
    exit 1
fi

# Função para limpar processos ao sair
cleanup() {
    echo ""
    echo "🛑 Parando serviços..."
    kill $(jobs -p) 2>/dev/null
    exit 0
}

# Capturar Ctrl+C
trap cleanup SIGINT

echo "📦 Instalando dependências..."
npm install

echo ""
echo "🗄️  Iniciando banco de dados..."
echo "   Certifique-se de que PostgreSQL está rodando"

echo ""
echo "🔧 Gerando cliente Prisma..."
cd packages/database
npx prisma generate
cd ../..

echo ""
echo "🌐 Iniciando serviços..."

# Iniciar backend
echo "   Backend (API) - porta 3001..."
cd apps/api
npm run dev &
API_PID=$!
cd ../..

# Aguardar um pouco para o backend inicializar
sleep 3

# Iniciar frontend
echo "   Frontend (Web) - porta 3000..."
cd apps/web
npm run dev &
WEB_PID=$!
cd ../..

echo ""
echo "✅ Serviços iniciados!"
echo ""
echo "🌐 URLs disponíveis:"
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:3001"
echo "   Health:   http://localhost:3001/health"
echo ""
echo "📊 Para acessar o Prisma Studio:"
echo "   cd packages/database && npx prisma studio"
echo ""
echo "🛑 Pressione Ctrl+C para parar todos os serviços"

# Aguardar indefinidamente
wait
