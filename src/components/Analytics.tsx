import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "./ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, Legend } from "recharts";
import { chartData } from "../lib/mockData";

const COLORS = {
  verified: '#10b981',
  pending: '#3b82f6',
  flagged: '#f59e0b',
  critical: '#ef4444'
};

export function Analytics() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Confidence Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>Confidence Score Distribution</CardTitle>
          <CardDescription>Provider validation confidence levels</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              count: {
                label: "Providers",
                color: "hsl(var(--chart-1))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData.confidenceDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ range, count }) => `${range}: ${count}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {chartData.confidenceDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <ChartTooltip content={<ChartTooltipContent />} />
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>
          <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-600" />
              <span>90-100%: Verified</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-600" />
              <span>80-89%: Pending</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-orange-600" />
              <span>70-79%: Review</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-600" />
              <span>&lt;70%: Flagged</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Daily Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Daily Processing Progress</CardTitle>
          <CardDescription>Provider validation activity over time</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              validated: {
                label: "Validated",
                color: "#10b981",
              },
              enriched: {
                label: "Enriched",
                color: "#3b82f6",
              },
              flagged: {
                label: "Flagged",
                color: "#ef4444",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData.dailyProgress}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Legend />
                <Line type="monotone" dataKey="validated" stroke="#10b981" strokeWidth={2} />
                <Line type="monotone" dataKey="enriched" stroke="#3b82f6" strokeWidth={2} />
                <Line type="monotone" dataKey="flagged" stroke="#ef4444" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Network Gap Analysis */}
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Network Coverage by Specialty</CardTitle>
          <CardDescription>Geographic distribution analysis for network adequacy</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              coverage: {
                label: "Coverage %",
                color: "hsl(var(--chart-1))",
              },
            }}
            className="h-[250px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData.specialtyGaps} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" domain={[0, 100]} stroke="hsl(var(--muted-foreground))" />
                <YAxis dataKey="specialty" type="category" stroke="hsl(var(--muted-foreground))" width={120} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="coverage" radius={[0, 4, 4, 0]}>
                  {chartData.specialtyGaps.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.coverage >= 85 ? '#10b981' : entry.coverage >= 70 ? '#f59e0b' : '#ef4444'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
          <div className="mt-4 p-4 bg-muted/50 rounded-lg">
            <p className="text-sm">
              <span className="text-orange-600">⚠ Psychiatry</span> shows low coverage (67%) - Priority area for network expansion
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
