import { NextRequest, NextResponse } from "next/server";
import { RECIPES, type BakeGoal, type BudgetTier } from "@/data/recipes";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const goal = searchParams.get("goal") as BakeGoal | null;
  const tier = (searchParams.get("tier") as BudgetTier) || "bare";

  if (!goal || !RECIPES[goal]) {
    return NextResponse.json(
      { error: "Invalid goal. Must be one of: " + Object.keys(RECIPES).join(", ") },
      { status: 400 }
    );
  }

  const recipe = RECIPES[goal];
  const tierData = recipe.tiers[tier];

  const totalModifierCost = tierData.modifiers.reduce((sum, m) => sum + m.costPence, 0);
  const totalCostPence = recipe.baseCostPence + totalModifierCost;
  const savingPence = recipe.storeBoughtCostPence - totalCostPence;
  const savingPercent = Math.round((savingPence / recipe.storeBoughtCostPence) * 100);

  return NextResponse.json({
    recipe: {
      goal: recipe.goal,
      title: recipe.title,
      description: recipe.description,
      tier,
      modifiers: tierData.modifiers,
      steps: tierData.steps,
      textureCues: tierData.textureCues,
      expectedResult: tierData.expectedResult,
    },
    costs: {
      baseFlourCostPence: recipe.baseCostPence,
      modifiersCostPence: totalModifierCost,
      totalCostPence,
      storeBoughtCostPence: recipe.storeBoughtCostPence,
      storeBoughtLabel: recipe.storeBoughtLabel,
      savingPence,
      savingPercent,
      monthlySavingPence: savingPence * 4, // assume weekly bake
    },
  });
}
