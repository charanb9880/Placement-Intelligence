import { useEffect, useState } from "react";

import AnalyticsCharts from "@/components/AnalyticsCharts";
import { fetchAnalytics, fetchDatasetStatus } from "@/lib/api";


export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState(null);
  const [datasetStatus, setDatasetStatus] = useState(null);

  useEffect(() => {
    const loadAnalytics = async () => {
      const [analyticsData, datasetData] = await Promise.all([fetchAnalytics(), fetchDatasetStatus()]);
      setAnalytics(analyticsData);
      setDatasetStatus(datasetData);
    };

    loadAnalytics();
  }, []);

  return (
    <div className="space-y-8" data-testid="analytics-page">
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-500">Analytics</p>
          <h1 className="mt-2 text-5xl font-medium tracking-tight text-zinc-950">Placement intelligence analytics dashboard</h1>
          <p className="mt-4 text-base leading-relaxed text-zinc-600">
            Review category distribution, hiring velocity, profitability mix, and work mode exposure through a clean enterprise analytics surface.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-[28px] border border-zinc-200 bg-white/90 p-5 shadow-[0_18px_40px_rgba(15,23,42,0.08)]" data-testid="analytics-total-companies-card">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-zinc-500">Total companies</p>
            <p className="mt-2 text-4xl font-medium tracking-tight text-zinc-950">{analytics?.total_companies ?? "—"}</p>
          </div>
          <div className="rounded-[28px] border border-zinc-200 bg-white/90 p-5 shadow-[0_18px_40px_rgba(15,23,42,0.08)]" data-testid="analytics-columns-card">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-zinc-500">Columns mapped</p>
            <p className="mt-2 text-4xl font-medium tracking-tight text-zinc-950">{datasetStatus?.column_count ?? "—"}</p>
          </div>
          <div className="rounded-[28px] border border-zinc-200 bg-white/90 p-5 shadow-[0_18px_40px_rgba(15,23,42,0.08)]" data-testid="analytics-sheet-card">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-zinc-500">Sheets discovered</p>
            <p className="mt-2 text-4xl font-medium tracking-tight text-zinc-950">{datasetStatus?.available_sheets?.length ?? "—"}</p>
          </div>
        </div>
      </div>

      <AnalyticsCharts analytics={analytics} />
    </div>
  );
}