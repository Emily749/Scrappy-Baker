"use client";

import { useEffect, useState } from "react";
import type { PriceComparison } from "@/data/prices";

const SUPERMARKET_COLORS: Record<string, string> = {
  aldi: "bg-blue-100 text-blue-800",
  lidl: "bg-yellow-100 text-yellow-800",
  asda: "bg-green-100 text-green-800",
  tesco: "bg-blue-50 text-blue-700",
  sainsburys: "bg-orange-100 text-orange-800",
};

function formatPounds(pence: number): string {
  if (pence < 100) return `${pence}p`;
  return `£${(pence / 100).toFixed(2)}`;
}

interface ApiResponse {
  data: PriceComparison[];
  meta: {
    source: string;
    liveCount: number;
    note: string;
    generatedAt: string;
  };
}

export default function PriceComparison() {
  const [data, setData] = useState<PriceComparison[] | null>(null);
  const [meta, setMeta] = useState<ApiResponse["meta"] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/scrape-prices")
      .then((r) => r.json())
      .then((json: ApiResponse) => {
        setData(json.data);
        setMeta(json.meta);
        setLoading(false);
      })
      .catch(() => {
        setError("Could not load price data.");
        setLoading(false);
      });
  }, []);

  return (
    <section>
      <div className="mb-5">
        <h2 className="font-display text-2xl md:text-3xl text-bark-700 mb-1">
          Supermarket price scanner
        </h2>
        <p className="text-sm text-bark-500">
          Where to buy each ingredient cheapest. The aisle matters as much as the price.
        </p>
        {meta && (
          <p className="text-xs font-mono text-bark-400 mt-1">
            {meta.source === "live+static"
              ? `Live Tesco prices merged • ${meta.generatedAt?.slice(0, 10)}`
              : "Approximate prices — live scraping offline"}
          </p>
        )}
      </div>

      {loading && (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="h-20 rounded-xl bg-cream-100 animate-pulse"
            />
          ))}
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-alert-red border-opacity-30 bg-red-50 p-4 text-sm text-bark-600">
          {error} Showing last-known prices instead.
        </div>
      )}

      {data && (
        <div className="space-y-3">
          {data.map((cat, i) => (
            <div
              key={cat.ingredient}
              className="rounded-xl border-2 border-cream-200 bg-cream-50 overflow-hidden animate-fade-up opacity-0"
              style={{ animationFillMode: "forwards", animationDelay: `${i * 80}ms` }}
            >
              {/* Summary row */}
              <button
                className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-cream-100 transition-colors"
                onClick={() =>
                  setExpanded(expanded === cat.ingredient ? null : cat.ingredient)
                }
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-display text-base font-bold text-bark-700">
                      {cat.ingredient}
                    </span>
                    <span className="text-xs font-mono font-semibold text-moss-500 bg-moss-500 bg-opacity-10 px-2 py-0.5 rounded-full">
                      Save up to {formatPounds(cat.maxSavingPence)}
                    </span>
                  </div>
                  <p className="text-xs text-bark-500 mt-0.5 leading-relaxed">
                    {cat.savingTip}
                  </p>
                </div>
                <div className="shrink-0 flex flex-col items-end gap-0.5">
                  <span className="font-mono text-lg font-bold text-moss-500">
                    {formatPounds(cat.cheapestPricePence)}
                  </span>
                  <span className="text-xs text-bark-400">cheapest found</span>
                  <svg
                    className={`w-4 h-4 text-bark-400 mt-1 transition-transform ${
                      expanded === cat.ingredient ? "rotate-180" : ""
                    }`}
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <path
                      d="M4 6l4 4 4-4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </button>

              {/* Expanded product list */}
              {expanded === cat.ingredient && (
                <div className="border-t border-cream-200 animate-expand-in">
                  <div className="px-5 py-3 bg-cream-100 grid grid-cols-4 gap-2 text-xs font-mono font-semibold text-bark-400 uppercase tracking-wide">
                    <span className="col-span-2">Product</span>
                    <span className="text-right">Price</span>
                    <span className="text-right">Per kg</span>
                  </div>
                  {cat.products.map((prod, j) => (
                    <div
                      key={j}
                      className={`px-5 py-3 border-t border-cream-200 ${
                        j === 0 ? "bg-moss-500 bg-opacity-5" : ""
                      }`}
                    >
                      <div className="grid grid-cols-4 gap-2 items-center mb-1">
                        <div className="col-span-2">
                          <div className="flex items-center gap-2 flex-wrap">
                            {j === 0 && (
                              <span className="text-xs font-mono font-bold text-moss-500 bg-moss-500 bg-opacity-15 px-1.5 py-0.5 rounded">
                                Cheapest
                              </span>
                            )}
                            <span
                              className={`text-xs font-mono px-1.5 py-0.5 rounded capitalize ${
                                SUPERMARKET_COLORS[prod.supermarket] || "bg-gray-100 text-gray-700"
                              }`}
                            >
                              {prod.supermarket === "sainsburys" ? "Sainsbury's" : prod.supermarket.charAt(0).toUpperCase() + prod.supermarket.slice(1)}
                            </span>
                          </div>
                          <p className="text-xs text-bark-600 mt-1 leading-snug">{prod.name}</p>
                          <p className="text-xs text-bark-400">{prod.aisleName}</p>
                        </div>
                        <span className="text-right font-mono text-sm font-bold text-bark-700">
                          {formatPounds(prod.pricePence)}
                        </span>
                        <span className="text-right font-mono text-xs text-bark-500">
                          {formatPounds(prod.pricePerKgPence)}/kg
                        </span>
                      </div>
                      {prod.tip && (
                        <div className="mt-2 flex items-start gap-1.5 bg-rye-500 bg-opacity-10 border border-rye-400 border-opacity-20 rounded-lg px-3 py-2">
                          <span className="text-sm shrink-0">💡</span>
                          <p className="text-xs text-bark-600 leading-relaxed">{prod.tip}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <p className="text-xs text-bark-400 mt-4 font-mono">
        Prices are approximate and updated regularly. Always check in-store or online before buying.
      </p>
    </section>
  );
}
