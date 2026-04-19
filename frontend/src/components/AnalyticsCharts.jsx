import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Card, CardContent } from "@/components/ui/card";
import { ANALYTICS_SECTIONS } from "@/lib/companyFrames";
import { buildChartPalette } from "@/lib/formatters";


const palette = buildChartPalette();


export default function AnalyticsCharts({ analytics }) {
  if (!analytics) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2" data-testid="analytics-charts-grid">
      {ANALYTICS_SECTIONS.map((section, index) => {
        const chartData = (analytics[section.key] || []).slice(0, 6).map((entry) => ({
          ...entry,
          shortLabel: entry.label.length > 14 ? `${entry.label.slice(0, 14)}…` : entry.label,
        }));

        return (
        <Card className="rounded-[28px] border-zinc-200 bg-white/90 shadow-[0_18px_50px_rgba(15,23,42,0.08)]" data-testid={`analytics-card-${section.key}`} key={section.key}>
          <CardContent className="space-y-6 p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50">
                <section.icon className="h-5 w-5 text-[#0055ff]" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-zinc-500">Analytics</p>
                <h3 className="text-2xl font-medium tracking-tight text-zinc-950">{section.title}</h3>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="h-72 min-w-0" data-testid={`analytics-pie-${section.key}`}>
                <ResponsiveContainer height="100%" minWidth={0} width="100%">
                  <PieChart>
                    <Pie data={chartData} dataKey="value" nameKey="label" outerRadius={92} innerRadius={52}>
                      {chartData.map((entry, entryIndex) => (
                        <Cell fill={palette[entryIndex % palette.length]} key={`${entry.label}-${entryIndex}`} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="h-72 min-w-0" data-testid={`analytics-bar-${section.key}`}>
                <ResponsiveContainer height="100%" minWidth={0} width="100%">
                  <BarChart data={chartData} margin={{ top: 16, right: 8, left: -12, bottom: 32 }}>
                    <CartesianGrid stroke="#ececf0" vertical={false} />
                    <XAxis angle={-18} dataKey="shortLabel" interval={0} textAnchor="end" tick={{ fill: "#71717a", fontSize: 11 }} />
                    <YAxis tick={{ fill: "#71717a", fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="value" fill={palette[index % palette.length]} radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </CardContent>
        </Card>
      )})}
    </div>
  );
}