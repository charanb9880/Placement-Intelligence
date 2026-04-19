import { motion } from "framer-motion";
import { ArrowUpRight, Building2, MapPin, Users } from "lucide-react";
import { Link } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { VISUALS } from "@/lib/companyFrames";
import { extractPrimaryUrl, getCompanyIdentifier, isUrl, truncate } from "@/lib/formatters";


const getInitials = (name = "Company") =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();


const pickContextualVisual = (company) => {
  const category = String(company?.Category || "").toLowerCase();
  const sector = String(company?.["Focus Sectors / Industries"] || "").toLowerCase();

  if (category.includes("fintech") || sector.includes("ai") || sector.includes("cloud") || sector.includes("data")) {
    return VISUALS.technology;
  }
  if (category.includes("service") || category.includes("consulting")) {
    return VISUALS.office;
  }
  return VISUALS.data;
};


export default function CompanyCard({ company }) {
  const identifier = getCompanyIdentifier(company);
  const logoUrl = extractPrimaryUrl(company?.Logo);
  const heroVisual = pickContextualVisual(company);
  const companyInitials = getInitials(company?.["Company Name"]);

  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.18 }}>
      <Card className="overflow-hidden rounded-[28px] border-zinc-200 bg-white/90 shadow-[0_12px_40px_rgba(15,23,42,0.08)]" data-testid={`company-card-${identifier}`}>
        <div className="relative aspect-[16/8] overflow-hidden border-b border-zinc-200 bg-gradient-to-br from-zinc-100 via-white to-zinc-200">
          <img
            alt={company["Company Name"]}
            className="h-full w-full object-cover object-center"
            data-testid={`company-card-image-${identifier}`}
            src={heroVisual}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-white/35 via-white/10 to-zinc-950/30" />

          <div className="absolute left-5 top-5">
            <Badge className="border border-white/60 bg-white/85 text-zinc-900" data-testid={`company-card-category-${identifier}`} variant="outline">
              {company.Category || "Category unavailable"}
            </Badge>
          </div>

          <div className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/70 bg-white/85 text-sm font-bold text-zinc-900 shadow-sm" data-testid={`company-card-logo-badge-${identifier}`}>
            {companyInitials || <Building2 className="h-5 w-5 text-zinc-500" />}
          </div>
        </div>

        <CardContent className="space-y-5 p-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-500" data-testid={`company-card-short-name-${identifier}`}>
                  {company["Short Name"] || "Short name unavailable"}
                </p>
                <h3 className="text-2xl font-medium tracking-tight text-zinc-950" data-testid={`company-card-name-${identifier}`}>
                  {company["Company Name"]}
                </h3>
              </div>
              <ArrowUpRight className="h-5 w-5 text-zinc-400" />
            </div>

            <p className="text-sm leading-relaxed text-zinc-600" data-testid={`company-card-overview-${identifier}`}>
              {truncate(company["Overview of the Company"], 140)}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3" data-testid={`company-card-size-${identifier}`}>
              <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-zinc-500">
                <Users className="h-3.5 w-3.5" /> Employee Size
              </div>
              <p className="text-sm text-zinc-800">{company["Employee Size"] || "Not available"}</p>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3" data-testid={`company-card-sector-${identifier}`}>
              <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-zinc-500">
                <MapPin className="h-3.5 w-3.5" /> Focus Sectors / Industries
              </div>
              <p className="text-sm text-zinc-800">{truncate(company["Focus Sectors / Industries"], 60)}</p>
            </div>
          </div>

          {isUrl(logoUrl) ? (
            <a className="inline-flex items-center gap-2 text-sm text-[#0055ff] underline-offset-4 hover:underline" data-testid={`company-card-logo-url-${identifier}`} href={logoUrl} rel="noreferrer" target="_blank">
              Logo URL
            </a>
          ) : null}

          <div className="flex flex-wrap gap-3">
            <Button asChild className="rounded-full bg-[#0055ff] px-5 text-white hover:bg-[#0044cc]" data-testid={`company-card-open-button-${identifier}`}>
              <Link to={`/company/${encodeURIComponent(identifier)}`}>Open company frame</Link>
            </Button>
            <Button asChild className="rounded-full border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-100" data-testid={`company-card-compare-button-${identifier}`} variant="outline">
              <Link to={`/compare?c1=${encodeURIComponent(identifier)}`}>Add to compare</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}