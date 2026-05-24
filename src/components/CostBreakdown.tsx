"use client";

import { useEffect, useState } from "react";

interface CostBreakdownProps {
  baseFlourCostPence: number;
  modifiersCostPence: number;
  totalCostPence: number;
  storeBoughtCostPence: number;
  storeBoughtLabel: string;
  savingPence: number;
  savingPercent: number;
  monthlySavingPence: number;
}

function formatPounds(pence: number): string {
  if (pence < 100) return `${pence}p`;
  return `£${(pence / 100).toFixed(2)}`;
}

export default function CostBreakdown({
  baseFlourCostPence,
  modifiersCostPence,
  totalCostPence,
  storeBoughtCostPence,
  storeBoughtLabel,
  savingPence,
  savingPercent,
  monthlySavingPence,
}: CostBreakdownProps) {
  const [barWidth, setBarWidth] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setBarWidth(savingPercent), 100);
    return () => clearTimeout(t);
  }, [savingPercent]);

  return (
    <div className="rounded-2xl border-2 border-cream-200 bg-cream-50 overflow-hidden animate-fade-up opacity-0 delay-100" style={{ animationFillMode: "forwards" }}>
      {/* Header */}
      <div className="bg-bark-600 px-6 py-4">
        <h3 className="font-display text-xl text-cream-50 font-bold">Cost Breakdown</h3>
        <p className="text-cream-200 text-xs mt-0.5">Per bake, to the penny</p>
      </div>

      {/* Line items */}
      <div className="px-6 pt-5 pb-4 space-y-3 border-b border-cream-200">
        <div className="flex justify-between items-center">
          <span className="text-sm text-bark-600">Cheap supermarket flour base</span>
          <span className="font-mono text-sm font-semibold text-bark-700">
            {formatPounds(baseFlourCostPence)}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-bark-600">Modifier additions</span>
          <span className="font-mono text-sm font-semibold text-bark-700">
            {formatPounds(modifiersCostPence)}
          </span>
        </div>
        <div className="flex justify-between items-center pt-1 border-t border-cream-200">
          <span className="text-sm font-semibold text-bark-700">Your total cost</span>
          <span className="font-mono text-base font-bold text-bark-700">
            {formatPounds(totalCostPence)}
          </span>
        </div>
      </div>

      {/* Store bought comparison */}
      <div className="px-6 py-4 border-b border-cream-200 bg-cream-100">
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs text-bark-500 font-medium">{storeBoughtLabel}</span>
          <span className="font-mono text-sm text-bark-500 line-through">
            {formatPounds(storeBoughtCostPence)}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm font-bold text-moss-500">You save</span>
          <span className="font-mono text-base font-bold text-moss-500">
            {formatPounds(savingPence)}
          </span>
        </div>
      </div>

      {/* Savings bar */}
      <div className="px-6 py-5">
        <div className="flex justify-between text-xs text-bark-500 mb-2">
          <span>Savings vs store-bought</span>
          <span className="font-mono font-semibold text-moss-500">{savingPercent}%</span>
        </div>
        <div className="h-3 rounded-full bg-cream-200 overflow-hidden">
          <div
            className="savings-bar h-full rounded-full"
            style={{ width: `${barWidth}%` }}
          />
        </div>

        {/* Monthly projection */}
        <div className="mt-4 flex items-center gap-3 rounded-xl bg-moss-500 bg-opacity-10 border border-moss-500 border-opacity-30 px-4 py-3">
          <span className="text-2xl">📅</span>
          <div>
            <p className="text-xs text-bark-600">If you bake weekly</p>
            <p className="font-display text-lg font-bold text-moss-600">
              {formatPounds(monthlySavingPence)} saved per month
            </p>
            <p className="text-xs text-bark-500">
              {formatPounds(monthlySavingPence * 12)} per year
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
