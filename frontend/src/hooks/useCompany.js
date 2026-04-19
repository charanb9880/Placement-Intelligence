import { useEffect, useState } from "react";

import supabase from "@/lib/supabase";


export default function useCompany(companyId) {
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!companyId) {
      setLoading(false);
      setCompany(null);
      return;
    }

    const loadCompany = async () => {
      setLoading(true);
      setError("");
      const numericId = Number(companyId);
      const builder = Number.isNaN(numericId)
        ? supabase.from("company").select("*").eq("company_id", companyId)
        : supabase.from("company").select("*").eq("company_id", numericId);

      const { data, error: supabaseError } = await builder.single();
      if (supabaseError) {
        setError(supabaseError.message || "Unable to load company from Supabase.");
        setLoading(false);
        return;
      }

      setCompany(data);
      setLoading(false);
    };

    loadCompany();
  }, [companyId]);

  return { company, loading, error };
}