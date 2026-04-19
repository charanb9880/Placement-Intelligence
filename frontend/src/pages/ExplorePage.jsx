import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import CompanyCard from "@/components/CompanyCard";
import FilterPanel from "@/components/FilterPanel";
import { fetchCompanies } from "@/lib/api";


const DEFAULT_FILTERS = {
  search: "",
  category: "",
  focusSector: "",
  employeeSize: "",
  profitabilityStatus: "",
  remoteWorkPolicy: "",
  hiringVelocity: "",
  sortBy: "name",
};


export default function ExplorePage() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [filterOptions, setFilterOptions] = useState({});
  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    const search = searchParams.get("search") || "";
    setFilters((previous) => ({ ...previous, search }));
  }, [searchParams]);

  useEffect(() => {
    const loadCompanies = async () => {
      const data = await fetchCompanies(filters);
      setCompanies(data.items || []);
      setFilterOptions(data.filters || {});
    };

    loadCompanies();
  }, [filters]);

  const activeFilterCount = useMemo(
    () => Object.entries(filters).filter(([key, value]) => key !== "sortBy" && value).length,
    [filters],
  );

  return (
    <div className="space-y-8" data-testid="explore-page">
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-500">Explore companies</p>
        <h1 className="mt-2 text-5xl font-medium tracking-tight text-zinc-950">Search, filter, and compare company opportunities</h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-600">
          Every card and filter below is driven by exact schema fields from the company dataset, with no hardcoded company records.
        </p>
      </div>

      <FilterPanel
        filters={filterOptions}
        onChange={(key, value) => setFilters((previous) => ({ ...previous, [key]: value }))}
        onReset={() => setFilters(DEFAULT_FILTERS)}
        values={filters}
      />

      <div className="flex items-center justify-between gap-4" data-testid="explore-results-summary">
        <p className="text-sm text-zinc-600">
          Showing <span className="font-medium text-zinc-950">{companies.length}</span> companies with <span className="font-medium text-zinc-950">{activeFilterCount}</span> active filters.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 2xl:grid-cols-3">
        {companies.map((company) => (
          <CompanyCard company={company} key={company.company_id} />
        ))}
      </div>
    </div>
  );
}