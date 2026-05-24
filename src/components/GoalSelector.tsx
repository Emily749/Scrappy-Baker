"use client";

import { BAKE_GOALS, type BakeGoal } from "@/data/recipes";

interface GoalSelectorProps {
  selected: BakeGoal | null;
  onSelect: (goal: BakeGoal) => void;
}

export default function GoalSelector({ selected, onSelect }: GoalSelectorProps) {
  return (
    <section className="mb-10">
      <div className="mb-5">
        <span className="inline-block font-mono text-xs tracking-widest uppercase text-bark-500 mb-2 opacity-70">
          Step 1
        </span>
        <h2 className="font-display text-2xl md:text-3xl text-bark-700">
          What do you want to bake?
        </h2>
        <p className="text-bark-500 mt-1 text-sm">
          Pick a goal. The engine calculates the minimum changes needed to make cheap flour work.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {BAKE_GOALS.map((goal, i) => (
          <button
            key={goal.value}
            onClick={() => onSelect(goal.value)}
            className={`
              group relative text-left rounded-xl border-2 p-4 transition-all duration-200
              animate-fade-up opacity-0
              ${i === 0 ? "delay-100" : i === 1 ? "delay-200" : i === 2 ? "delay-300" : i === 3 ? "delay-400" : "delay-500"}
              ${
                selected === goal.value
                  ? "border-bark-600 bg-bark-600 text-cream-50 shadow-lg"
                  : "border-cream-200 bg-cream-50 hover:border-rye-500 hover:bg-cream-100 text-bark-700"
              }
            `}
            style={{ animationFillMode: "forwards" }}
          >
            <span className="text-2xl block mb-2">{goal.emoji}</span>
            <span
              className={`font-display font-bold block text-sm leading-tight mb-1 ${
                selected === goal.value ? "text-cream-50" : "text-bark-700"
              }`}
            >
              {goal.label}
            </span>
            <span
              className={`text-xs leading-snug block ${
                selected === goal.value ? "text-cream-200" : "text-bark-500"
              }`}
            >
              {goal.description}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
