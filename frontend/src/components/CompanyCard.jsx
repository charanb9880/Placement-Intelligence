import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Building2, MapPin, Users } from "lucide-react";
import { Link } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { extractPrimaryUrl, getCompanyIdentifier, truncate } from "@/lib/formatters";


export default function CompanyCard({ company }) {
  const identifier = getCompanyIdentifier(company);
  const logoUrl = extractPrimaryUrl(company?.Logo);
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.18 }}>
      <Card className="overflow-hidden rounded-[28px] border-zinc-200 bg-white/90 shadow-[0_12px_40px_rgba(15,23,42,0.08)]" data-testid={`company-card-${identifier}`}>
        <div className="relative aspect-[16/8] overflow-hidden border-b border-zinc-200 bg-gradient-to-br from-zinc-100 via-white to-zinc-200">
          {logoUrl && !imageFailed ? (
            <img
              alt={company["Company Name"]}
              className="h-full w-full object-cover object-center"
              data-testid={`company-card-image-${identifier}`}
              onError={() => setImageFailed(true)}
              src={logoUrl}
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <Building2 className="h-10 w-10 text-zinc-400" />
            </div>
          )}

          <div className="absolute left-5 top-5">
            <Badge className="border border-white/60 bg-white/85 text-zinc-900" data-testid={`company-card-category-${identifier}`} variant="outline">
              {company.Category || "Category unavailable"}
            </Badge>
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

          <div className="flex flex-wrap gap-3">
            <Button asChild className="rounded-full bg-[#0055ff] px-5 text-white hover:bg-[#0044cc]" data-testid={`company-card-open-button-${identifier}`}>
              <Link to={`/company/${encodeURIComponent(identifier)}`}>Open company frame</Link>
            </Button>
            <Button asChild className="rounded-full border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-100" data-testid={`company-card-compare-button-${identifier}`} variant="outline">
              <Link to={`/compare?left=${encodeURIComponent(identifier)}`}>Add to compare</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}