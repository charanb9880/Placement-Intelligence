import useCompanies from "@/hooks/useCompanies";


export default function useFilteredCompanies(filters, options = {}) {
  return useCompanies({ filters, ...options });
}