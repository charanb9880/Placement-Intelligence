import { useEffect, useMemo, useState } from "react";

import CompanyCard from "@/components/CompanyCard";
import PageState from "@/components/PageState";
import { fetchCompanies } from "@/lib/api";


export default function CategoriesPage() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadCompanies = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await fetchCompanies();
        setCompanies(data.items || []);
      } catch (loadError) {
        setError(loadError.message || "Unable to load categories right now.");
      } finally {
        setLoading(false);
      }
    };

    loadCompanies();
  }, []);

  const groupedCompanies = useMemo(() => {
    return companies.reduce((groups, company) => {
      const category = company.Category || "Uncategorized";
      const existing = groups[category] || [];
      return { ...groups, [category]: [...existing, company] };
    }, {});
  }, [companies]);

  if (loading) {
    return <PageState description="Loading the company category clusters." loading testId="categories-loading-state" title="Preparing categories" />;
  }

  if (error) {
    return <PageState actionLabel="Retry" description={error} onAction={() => window.location.reload()} testId="categories-error-state" title="Categories could not load" />;
  }

  return (
    <div className="space-y-10" data-testid="categories-page">
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-500">Categories</p>
        <h1 className="mt-2 text-5xl font-medium tracking-tight text-zinc-950">Browse category clusters from the exact company field</h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-600">
          This route keeps the original Category value visible while giving a denser, decision-friendly way to browse the placement landscape.
        </p>
      </div>

      {Object.entries(groupedCompanies).map(([category, categoryCompanies]) => (
        <section className="space-y-5" data-testid={`category-section-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} key={category}>
          <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-zinc-500">Category</p>
              <h2 className="text-3xl font-medium tracking-tight text-zinc-950">{category}</h2>
            </div>
            <p className="text-sm text-zinc-600">{categoryCompanies.length} companies</p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 2xl:grid-cols-3">
            {categoryCompanies.map((company) => (
              <CompanyCard company={company} key={`${category}-${company.company_id}`} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}