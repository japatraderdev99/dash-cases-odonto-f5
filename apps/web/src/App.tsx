import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { Toaster } from 'sonner'
import { useState } from 'react'
import Dashboard from './pages/dashboard'
import DataEntry from './pages/data-entry'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { BarChart3, Database, PieChart } from 'lucide-react'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 1,
    },
  },
})

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  return (
    <QueryClientProvider client={queryClient}>
      <div className="dark min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border/40 bg-card/30 backdrop-blur-xl sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                {/* LOGO PLACEHOLDER - Insira o logo da sua empresa aqui */}
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 border border-primary/20">
                  <span className="text-2xl font-bold text-primary">F5</span>
                </div>
                <div>
                  <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-orange-500 bg-clip-text text-transparent">
                    F5 Estratégia
                  </h1>
                  <p className="text-xs text-muted-foreground">Cases & Copy Generator</p>
                </div>
              </div>
              <nav>
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList>
                    <TabsTrigger value="dashboard" className="flex items-center space-x-2">
                      <BarChart3 className="h-4 w-4" />
                      <span>Dashboard</span>
                    </TabsTrigger>
                    <TabsTrigger value="data-entry" className="flex items-center space-x-2">
                      <Database className="h-4 w-4" />
                      <span>Formulário de Case</span>
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </nav>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsContent value="dashboard">
              <Dashboard />
            </TabsContent>
            <TabsContent value="data-entry">
              <DataEntry />
            </TabsContent>
          </Tabs>
        </main>

        {/* Toast Notifications */}
        <Toaster position="top-right" />
        
        {/* React Query Devtools */}
        <ReactQueryDevtools initialIsOpen={false} />
      </div>
    </QueryClientProvider>
  )
}

export default App
