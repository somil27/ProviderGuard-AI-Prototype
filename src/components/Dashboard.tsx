import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Activity, CheckCircle2, AlertTriangle, TrendingUp, Settings, Play } from "lucide-react";
import { motion } from "framer-motion";
import { agentStatuses as initialAgents, qualityMetrics } from "../lib/mockData";

export function Dashboard() {
  const [agents, setAgents] = useState(initialAgents);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Function to simulate backend call + refresh data
  const handleRunValidation = () => {
    setLoading(true);
    setMessage("Running new validation...");
    // Reset agents to zero progress
    const resetAgents = agents.map((a) => ({
      ...a,
      processed: 0,
      progress: 0,
      status: "active",
      lastAction: "Starting new validation..."
    }));
    setAgents(resetAgents);

    // Simulate API delay (2 seconds)
    setTimeout(() => {
      const newAgents = agents.map((a) => ({
        ...a,
        processed: Math.floor(Math.random() * a.total),
        progress: Math.floor(Math.random() * 100),
        status: ["active", "completed", "idle"][Math.floor(Math.random() * 3)],
        lastAction: "Validation completed successfully."
      }));
      setAgents(newAgents);
      setLoading(false);
      setMessage("Validation complete!");
      setTimeout(() => setMessage(""), 3000);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-gray-100 p-6 space-y-8 transition-all duration-300">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-semibold tracking-tight"></h1>
        <div className="flex gap-4">
          <button
            onClick={handleRunValidation}
            disabled={loading}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium shadow-md transition-all ${
              loading
                ? "bg-gray-700 cursor-not-allowed"
                : "bg-purple-600 hover:bg-purple-700 hover:shadow-purple-500/30"
            }`}
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 border-2 border-t-transparent border-white rounded-full animate-spin" />
                Running...
              </div>
            ) : (
              <>
                <Play className="h-4 w-4" /> Run New Validation
              </>
            )}
          </button>
          <button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 transition-all px-4 py-2 rounded-xl text-sm font-medium border border-gray-700">
            <Settings className="h-4 w-4" /> Settings
          </button>
        </div>
      </div>

      {/* Optional Status Message */}
      {message && (
        <div className="text-center text-sm text-purple-400 animate-pulse">{message}</div>
      )}

      {/* Key Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
      >
        {[
          {
            title: "Profiles Processed",
            value: "174/200",
            sub: "87% complete • 26 remaining",
            icon: Activity,
            color: "text-indigo-400",
          },
          {
            title: "Overall Accuracy",
            value: "94.5%",
            sub: "↑ 12.3% from baseline",
            icon: CheckCircle2,
            color: "text-green-400",
          },
          {
            title: "Manual Reviews",
            value: "18",
            sub: "↓ 65% reduction",
            icon: AlertTriangle,
            color: "text-yellow-400",
          },
          {
            title: "Time Saved",
            value: "82%",
            sub: "~80 hours vs manual processing",
            icon: TrendingUp,
            color: "text-blue-400",
          },
        ].map((item, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <Card className="bg-gray-800/50 backdrop-blur border border-gray-700 hover:border-purple-500/30 shadow-lg transition-all">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm text-gray-300">{item.title}</CardTitle>
                <item.icon className={`h-4 w-4 ${item.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">{item.value}</div>
                <p className="text-xs text-gray-400">{item.sub}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Agent Activity */}
      <div>
        <h2 className="text-xl font-semibold mb-4 text-gray-200">Agent Activity</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {agents.map((agent) => (
            <motion.div
              key={agent.id}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 180 }}
            >
              <Card className="bg-gray-800/60 border border-gray-700 hover:border-purple-400/30 transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base text-gray-100">{agent.name}</CardTitle>
                    <Badge
                      className={`${
                        agent.status === "active"
                          ? "bg-green-500 text-black"
                          : agent.status === "idle"
                          ? "bg-gray-500 text-white"
                          : "bg-purple-500 text-white"
                      }`}
                    >
                      {agent.status}
                    </Badge>
                  </div>
                  <CardDescription className="text-gray-400">{agent.lastAction}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm text-gray-400">
                      <span>Progress</span>
                      <span>{agent.processed}/{agent.total}</span>
                    </div>
                    <Progress value={agent.progress} className="h-2 bg-gray-700" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quality Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
      >
        <Card className="bg-gray-800/70 border border-gray-700 mt-8 shadow-xl">
          <CardHeader>
            <CardTitle className="text-gray-100">Quality Metrics</CardTitle>
            <CardDescription className="text-gray-400">
              Real-time accuracy and validation statistics
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {qualityMetrics.map((metric, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="space-y-2 p-3 rounded-xl bg-gray-900/50 border border-gray-700 hover:border-purple-500/30 transition-all"
                >
                  <p className="text-sm text-gray-400">{metric.category}</p>
                  <div className="flex items-baseline gap-2">
                    <p className="text-2xl font-semibold text-white">{metric.value}%</p>
                    <span
                      className={`text-sm ${
                        metric.change > 0 ? "text-green-400" : "text-red-400"
                      }`}
                    >
                      {metric.change > 0 ? "↑" : "↓"} {Math.abs(metric.change)}%
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
