"use client";

import { useState } from "react";
import GoalSelector from "@/components/GoalSelector";
import TierPicker from "@/components/TierPicker";
import Instructions from "@/components/Instructions";
import CostBreakdown from "@/components/CostBreakdown";
import PriceComparison from "@/components/PriceComparison";
import { RECIPES, type BakeGoal, type BudgetTier } from "@/data/recipes";

type Tab = "engine" | "prices";

export default function Home() {
  const [tab, setTab] = useState<Tab>("engine");
  const [goal, setGoal] = useState<BakeGoal | null>(null);
  const [tier, setTier] = useState<BudgetTier>("bare");
  const [generated, setGenerated] = useState(false);

  const handleGenerate = () => {
    if (goal) setGenerated(true);
  };

  const recipe = goal ? RECIPES[goal] : null;
  const tierData = recipe ? recipe.tiers[tier] : null;

  const totalModifierCost = tierData
    ? tierData.modifiers.reduce((sum, m) => sum + m.costPence, 0)
    : 0;
  const totalCostPence = recipe ? recipe.baseCostPence + totalModifierCost : 0;
  const savingPence = recipe ? recipe.storeBoughtCostPence - totalCostPence : 0;
  const savingPercent = recipe
    ? Math.round((savingPence / recipe.storeBoughtCostPence) * 100)
    : 0;

  const handleGoalSelect = (g: BakeGoal) => {
    setGoal(g);
    setGenerated(false);
  };

  const handleTierSelect = (t: BudgetTier) => {
    setTier(t);
    setGenerated(false);
  };

  return (
    <div className="min-h-screen">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-cream-200 bg-cream-50 bg-opacity-95 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div>
            <h1 className="font-display text-xl font-bold text-bark-700">
              The Scrappy Baker
            </h1>
            <p className="text-xs text-bark-400 font-mono hidden sm:block">
              GF baking on a budget
            </p>
          </div>
          <nav className="flex gap-1 bg-cream-100 rounded-xl p-1 border border-cream-200">
            <button
              onClick={() => setTab("engine")}
              className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${
                tab === "engine"
                  ? "bg-bark-600 text-cream-50 shadow-sm"
                  : "text-bark-500 hover:text-bark-700"
              }`}
            >
              🧪 Baking Engine
            </button>
            <button
              onClick={() => setTab("prices")}
              className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${
                tab === "prices"
                  ? "bg-bark-600 text-cream-50 shadow-sm"
                  : "text-bark-500 hover:text-bark-700"
              }`}
            >
              🛒 Price Scanner
            </button>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <div className="border-b border-cream-200 bg-bark-700 bg-opacity-95">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 md:py-14">
          <p className="font-mono text-xs text-rye-400 tracking-widest uppercase mb-3 animate-fade-up opacity-0" style={{ animationFillMode: "forwards" }}>
            Beat the coeliac tax
          </p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-cream-50 font-black leading-tight mb-3 animate-fade-up opacity-0 delay-100" style={{ animationFillMode: "forwards" }}>
            Elite GF texture.
            <br />
            <span className="text-rye-400">Supermarket flour prices.</span>
          </h1>
          <p className="text-cream-200 text-sm sm:text-base max-w-lg leading-relaxed animate-fade-up opacity-0 delay-200" style={{ animationFillMode: "forwards" }}>
            This engine calculates the minimum, cheapest modifications to turn standard supermarket GF flour into something that actually tastes and feels like real bread, pizza, or cake.
          </p>
        </div>
      </div>

      {/* Main content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        {tab === "engine" && (
          <div>
            {/* Config panel */}
            <div className="max-w-3xl">
              <GoalSelector selected={goal} onSelect={handleGoalSelect} />
              <TierPicker selected={tier} onSelect={handleTierSelect} />

              {goal && !generated && (
                <div className="animate-fade-up opacity-0" style={{ animationFillMode: "forwards" }}>
                  <button
                    onClick={handleGenerate}
                    className="w-full sm:w-auto bg-bark-600 hover:bg-bark-700 text-cream-50 font-semibold px-8 py-3 rounded-xl transition-colors text-sm shadow-md"
                  >
                    Calculate my recipe →
                  </button>
                  <p className="text-xs text-bark-400 mt-2 font-mono">
                    {goal && RECIPES[goal]?.title} • {tier === "bare" ? "Bare Minimum" : "Upgraded Pantry"} tier
                  </p>
                </div>
              )}
            </div>

            {/* Generated output */}
            {generated && recipe && tierData && (
              <div className="mt-10 pt-10 border-t border-cream-200">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Instructions — 2 cols */}
                  <div className="lg:col-span-2">
                    <Instructions
                      title={recipe.title}
                      description={recipe.description}
                      modifiers={tierData.modifiers}
                      steps={tierData.steps}
                      textureCues={tierData.textureCues}
                      expectedResult={tierData.expectedResult}
                      tier={tier}
                    />
                  </div>

                  {/* Cost sidebar — 1 col */}
                  <div className="lg:col-span-1">
                    <div className="sticky top-20">
                      <CostBreakdown
                        baseFlourCostPence={recipe.baseCostPence}
                        modifiersCostPence={totalModifierCost}
                        totalCostPence={totalCostPence}
                        storeBoughtCostPence={recipe.storeBoughtCostPence}
                        storeBoughtLabel={recipe.storeBoughtLabel}
                        savingPence={savingPence}
                        savingPercent={savingPercent}
                        monthlySavingPence={savingPence * 4}
                      />
                      <button
                        onClick={() => {
                          setGenerated(false);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="mt-4 w-full text-center text-xs font-mono text-bark-400 hover:text-bark-600 underline underline-offset-2 transition-colors"
                      >
                        Change goal or tier
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {!goal && (
              <div className="max-w-3xl mt-0">
                <div className="rounded-2xl border-2 border-dashed border-cream-200 p-8 text-center">
                  <p className="font-display text-xl text-bark-400">
                    Pick a goal above to get started
                  </p>
                  <p className="text-sm text-bark-400 mt-2">
                    The engine will calculate your formula, cost breakdown, and step-by-step texture cues.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {tab === "prices" && <PriceComparison />}
      </main>

      {/* Footer */}
      <footer className="border-t border-cream-200 mt-16 py-8 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-bark-400 font-mono">
          <p>The Scrappy Baker — built for the coeliac community</p>
          <p>Prices approximate. Always verify in-store.</p>
        </div>
      </footer>
    </div>
  );
}
