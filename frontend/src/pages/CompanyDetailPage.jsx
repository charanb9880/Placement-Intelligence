import { useEffect, useState } from "react";
import { ArrowRight, Dot } from "lucide-react";
import { useParams } from "react-router-dom";

import CompanyFrameSection from "@/components/CompanyFrameSection";
import PageState from "@/components/PageState";
import { Button } from "@/components/ui/button";
import { fetchCompany } from "@/lib/api";
import { COMPANY_FRAME_SECTIONS } from "@/lib/companyFrames";


export default function CompanyDetailPage() {
  const { companyId } = useParams();
  const [company, setCompany] = useState(null);
  const [highlights, setHighlights] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const scrollToSection = (sectionId) => {
    const container = document.querySelector('[data-testid="company-detail-frame-container"]');
    const section = document.getElementById(sectionId);
    if (container && section) {
      container.scrollTo({ top: section.offsetTop, behavior: "smooth" });
    }
  };

  const loadCompany = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchCompany(companyId);
      setCompany(data.company);
      setHighlights(data.highlights);
    } catch (loadError) {
      setError(loadError.message || "Unable to load this company right now.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCompany();
  }, [companyId]);

  if (loading) {
    return <PageState description="Loading the 10-frame company detail experience." loading testId="company-detail-loading-state" title="Preparing company detail" />;
  }

  if (error) {
    return <PageState actionLabel="Retry" description={error} onAction={loadCompany} testId="company-detail-error-state" title="Company detail could not load" />;
  }

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[76px_1fr]" data-testid="company-detail-page">
      <aside className="hidden xl:flex xl:justify-center">
        <div className="sticky top-28 flex h-fit flex-col items-center gap-3 rounded-full border border-zinc-200 bg-white/85 px-2 py-4 shadow-[0_18px_40px_rgba(15,23,42,0.08)]" data-testid="company-detail-sidebar">
          {COMPANY_FRAME_SECTIONS.map((section) => (
            <button
              className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 text-zinc-500 transition hover:border-zinc-900 hover:text-zinc-950"
              data-testid={`company-detail-nav-${section.id}`}
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              type="button"
            >
              <section.icon className="h-4 w-4" />
            </button>
          ))}
        </div>
      </aside>

      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-6 rounded-[30px] border border-zinc-200 bg-white/85 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.08)] xl:grid-cols-[0.95fr_1.05fr]" data-testid="company-detail-summary-card">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-500">Company detail</p>
            <h1 className="mt-2 text-5xl font-medium tracking-tight text-zinc-950" data-testid="company-detail-title">
              {company?.["Company Name"] || "Loading company..."}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-600" data-testid="company-detail-overview-text">
              {company?.["Overview of the Company"] || "The full 10-frame experience below renders company detail using exact schema fields."}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-3xl border border-zinc-200 bg-zinc-50 px-4 py-4" data-testid="company-detail-highlight-strengths">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-zinc-500">Strengths</p>
              <ul className="mt-3 space-y-2 text-sm text-zinc-700">
                {(highlights?.strengths || []).map((item) => <li key={item}>• {item}</li>)}
              </ul>
            </div>
            <div className="rounded-3xl border border-zinc-200 bg-zinc-50 px-4 py-4" data-testid="company-detail-highlight-weaknesses">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-zinc-500">Weaknesses</p>
              <ul className="mt-3 space-y-2 text-sm text-zinc-700">
                {(highlights?.weaknesses || []).map((item) => <li key={item}>• {item}</li>)}
              </ul>
            </div>
            <div className="rounded-3xl border border-zinc-200 bg-zinc-50 px-4 py-4" data-testid="company-detail-highlight-risks">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-zinc-500">Risks</p>
              <ul className="mt-3 space-y-2 text-sm text-zinc-700">
                {(highlights?.risks || []).map((item) => <li key={item}>• {item}</li>)}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 xl:hidden" data-testid="company-detail-mobile-nav">
          {COMPANY_FRAME_SECTIONS.map((section, index) => (
            <Button
              className="rounded-full border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-100"
              data-testid={`company-detail-mobile-button-${section.id}`}
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              variant="outline"
            >
              <Dot className="h-5 w-5 text-[#0055ff]" />
              {index + 1}
            </Button>
          ))}
        </div>

        <div className="h-[calc(100vh-12rem)] snap-y snap-mandatory space-y-6 overflow-y-auto scroll-smooth pr-1" data-testid="company-detail-frame-container">
          {COMPANY_FRAME_SECTIONS.map((section, index) => (
            <CompanyFrameSection company={company || {}} index={index} key={section.id} section={section} />
          ))}
        </div>

        <div className="rounded-[28px] border border-zinc-200 bg-white/90 px-6 py-5 shadow-[0_18px_40px_rgba(15,23,42,0.08)]" data-testid="company-detail-footer-hint">
          <p className="flex items-center gap-2 text-sm text-zinc-600">
            <ArrowRight className="h-4 w-4 text-[#0055ff]" />
            Use the sticky navigation to jump between frames while keeping the frame-by-frame scroll experience intact.
          </p>
        </div>
      </div>
    </div>
  );
}