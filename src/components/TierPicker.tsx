"use client";

import { type BudgetTier } from "@/data/recipes";

interface TierPickerProps {
  selected: BudgetTier;
  onSelect: (tier: BudgetTier) => void;
}

const TIERS: {
  value: BudgetTier;
  label: string;
  tagline: string;
  what: string;
  badge: string;
  badgeColor: string;
}[] = [
  {
    value: "bare",
    label: "Bare Minimum",
    tagline: "Just your cheap flour, oil, and pantry basics",
    what:
      "Uses only free or near-free modifications: tangzhong paste, extra water, white wine vinegar. No specialist ingredients needed.",
    badge: "0–15p extra",
    badgeColor: "bg-moss-500 text-cream-50",
  },
  {
    value: "upgraded",
    label: "The Upgraded Pantry",
    tagline: "Add one or two affordable extras that last months",
    what:
      "Permits small investments like psyllium husk (~£3 for 25 loaves) and apple cider vinegar (~65p). Each addition costs under 15p per bake.",
    badge: "15–40p extra",
    badgeColor: "bg-rye-500 text-cream-50",
  },
];

export default function TierPicker({ selected, onSelect }: TierPickerProps) {
  return (
    <section className="mb-10">
      <div className="mb-5">
        <span className="inline-block font-mono text-xs tracking-widest uppercase text-bark-500 mb-2 opacity-70">
          Step 2
        </span>
        <h2 className="font-display text-2xl md:text-3xl text-bark-700">
          Choose your budget level
        </h2>
        <p className="text-bark-500 mt-1 text-sm">
          Both tiers use the same cheap supermarket base flour. Tier 2 adds a couple of low-cost structural
          extras.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {TIERS.map((tier) => (
          <button
            key={tier.value}
            onClick={() => onSelect(tier.value)}
            className={`
              text-left rounded-xl border-2 p-5 transition-all duration-200 group
              ${
                selected === tier.value
                  ? "border-bark-600 bg-bark-600 text-cream-50 shadow-lg"
                  : "border-cream-200 bg-cream-50 hover:border-rye-500 hover:bg-cream-100 text-bark-700"
              }
            `}
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <h3
                className={`font-display text-xl font-bold ${
                  selected === tier.value ? "text-cream-50" : "text-bark-700"
                }`}
              >
                {tier.label}
              </h3>
              <span
                className={`shrink-0 text-xs font-mono px-2 py-1 rounded-full font-semibold ${tier.badgeColor}`}
              >
                {tier.badge}
              </span>
            </div>
            <p
              className={`text-sm font-semibold mb-2 ${
                selected === tier.value ? "text-cream-200" : "text-bark-600"
              }`}
            >
              {tier.tagline}
            </p>
            <p
              className={`text-xs leading-relaxed ${
                selected === tier.value ? "text-cream-200" : "text-bark-500"
              }`}
            >
              {tier.what}
            </p>

            {selected === tier.value && (
              <div className="mt-3 flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full bg-cream-50 flex items-center justify-center">
                  <svg className="w-2.5 h-2.5 text-bark-600" viewBox="0 0 12 12" fill="currentColor">
                    <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                <span className="text-xs text-cream-200 font-medium">Selected</span>
              </div>
            )}
          </button>
        ))}
      </div>
    </section>
  );
}
