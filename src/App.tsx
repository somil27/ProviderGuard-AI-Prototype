import { useState } from "react";
import { Button } from "./components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { 
  LayoutDashboard, 
  Users, 
  BarChart3, 
  ListChecks, 
  Brain, 
  Shield,
  Sparkles
} from "lucide-react";
import { Dashboard } from "./components/Dashboard";
import { ProviderTable } from "./components/ProviderTable";
import { Analytics } from "./components/Analytics";
import { ReviewQueue } from "./components/ReviewQueue";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600">
                <Brain className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl">ProviderGuard AI</h1>
                <p className="text-sm text-muted-foreground">Intelligent Provider Directory Management</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-900">
                <Sparkles className="h-4 w-4 text-green-600" />
                <span className="text-sm text-green-700 dark:text-green-400">4 Agents Active</span>
              </div>
              <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-900">
                <Shield className="h-4 w-4 text-blue-600" />
                <span className="text-sm text-blue-700 dark:text-blue-400">94.5% Accuracy</span>
              </div>
              </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full max-w-2xl grid-cols-4 mx-auto">
            <TabsTrigger value="dashboard" className="flex items-center gap-2">
              <LayoutDashboard className="h-4 w-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="providers" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span className="hidden sm:inline">Providers</span>
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              <span className="hidden sm:inline">Analytics</span>
            </TabsTrigger>
            <TabsTrigger value="review" className="flex items-center gap-2">
              <ListChecks className="h-4 w-4" />
              <span className="hidden sm:inline">Review Queue</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl">System Overview</h2>
                <p className="text-muted-foreground mt-1">
                  Real-time monitoring of agentic AI workflows
                </p>
              </div>
               </div>
            <Dashboard />
          </TabsContent>

          <TabsContent value="providers" className="space-y-6">
            <div>
              <h2 className="text-3xl">Provider Directory</h2>
              <p className="text-muted-foreground mt-1">
                200 provider profiles validated and enriched by AI agents
              </p>
            </div>
            <ProviderTable />
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div>
              <h2 className="text-3xl">Analytics & Insights</h2>
              <p className="text-muted-foreground mt-1">
                Data quality metrics and network adequacy analysis
              </p>
            </div>
            <Analytics />
          </TabsContent>

          <TabsContent value="review" className="space-y-6">
            <div>
              <h2 className="text-3xl">Manual Review Queue</h2>
              <p className="text-muted-foreground mt-1">
                Gamified workflow for high-priority provider validations
              </p>
            </div>
            <ReviewQueue />
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t mt-16">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              Developed By • Team TechnoWizards • ProviderGuard AI 2025
            </p>
            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-600 animate-pulse" />
                <span className="text-muted-foreground">System Online</span>
              </div>
              <span className="text-muted-foreground">Processing Time: 24.3 mins</span>
              <span className="text-muted-foreground">Cost Savings: $83,200/year</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
