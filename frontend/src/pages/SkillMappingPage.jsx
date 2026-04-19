import { useEffect, useState } from "react";

import SkillMatchPanel from "@/components/SkillMatchPanel";
import { fetchCompanies, runSkillMatch } from "@/lib/api";


export default function SkillMappingPage() {
  const [companies, setCompanies] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadCompanies = async () => {
      const data = await fetchCompanies({ sortBy: "brand_value" });
      setCompanies(data.items || []);
    };

    loadCompanies();
  }, []);

  const handleRunSkillMatch = async (payload) => {
    setLoading(true);
    try {
      const data = await runSkillMatch(payload);
      setResult(data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8" data-testid="skill-mapping-page">
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-500">Skill mapping</p>
        <h1 className="mt-2 text-5xl font-medium tracking-tight text-zinc-950">Rule-based fit, gap, and preparation mapping</h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-600">
          Enter your skills manually and match them against exact company fields without using AI generation — only rule-based evaluation.
        </p>
      </div>

      <SkillMatchPanel companies={companies} loading={loading} onRun={handleRunSkillMatch} result={result} />
    </div>
  );
}