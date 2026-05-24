"use client";

import { useState } from "react";
import type { Modifier, TextureCue } from "@/data/recipes";

interface InstructionsProps {
  title: string;
  description: string;
  modifiers: Modifier[];
  steps: string[];
  textureCues: TextureCue[];
  expectedResult: string;
  tier: string;
}

export default function Instructions({
  title,
  description,
  modifiers,
  steps,
  textureCues,
  expectedResult,
  tier,
}: InstructionsProps) {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());

  const toggleStep = (i: number) => {
    setActiveStep(activeStep === i ? null : i);
  };

  const markDone = (i: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setCompletedSteps((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  return (
    <div className="space-y-6 animate-fade-up opacity-0" style={{ animationFillMode: "forwards" }}>

      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span
            className={`text-xs font-mono px-2 py-0.5 rounded-full ${
              tier === "upgraded"
                ? "bg-rye-500 text-cream-50"
                : "bg-moss-500 text-cream-50"
            }`}
          >
            {tier === "upgraded" ? "Upgraded Pantry" : "Bare Minimum"}
          </span>
        </div>
        <h2 className="font-display text-2xl font-bold text-bark-700">{title}</h2>
        <p className="text-sm text-bark-500 mt-1 leading-relaxed">{description}</p>
      </div>

      {/* Modifiers */}
      <div>
        <h3 className="font-display text-lg font-bold text-bark-700 mb-3">
          What the engine adds to your cheap flour
        </h3>
        <div className="space-y-3">
          {modifiers.map((mod, i) => (
            <div
              key={i}
              className="rounded-xl border border-cream-200 bg-cream-50 p-4 animate-slide-in opacity-0"
              style={{ animationFillMode: "forwards", animationDelay: `${i * 80}ms` }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <p className="text-sm font-semibold text-bark-700">{mod.name}</p>
                  <p className="text-xs font-mono text-rye-500 mt-0.5">{mod.amount}</p>
                </div>
                <span className="shrink-0 font-mono text-xs font-bold text-moss-500 bg-moss-500 bg-opacity-10 px-2 py-1 rounded-full">
                  +{mod.costPence === 0 ? "free" : `${mod.costPence}p`}
                </span>
              </div>
              <p className="text-xs text-bark-500 mt-2 leading-relaxed border-t border-cream-200 pt-2">
                {mod.why}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Steps */}
      <div>
        <h3 className="font-display text-lg font-bold text-bark-700 mb-3">
          Step-by-step instructions
        </h3>
        <div className="space-y-2">
          {steps.map((step, i) => (
            <div
              key={i}
              className={`rounded-xl border transition-all duration-200 cursor-pointer ${
                completedSteps.has(i)
                  ? "border-moss-500 bg-moss-500 bg-opacity-5"
                  : activeStep === i
                  ? "border-rye-500 bg-rye-500 bg-opacity-5"
                  : "border-cream-200 bg-cream-50 hover:border-rye-400"
              }`}
              onClick={() => toggleStep(i)}
            >
              <div className="flex items-start gap-3 p-4">
                <button
                  onClick={(e) => markDone(i, e)}
                  className={`shrink-0 mt-0.5 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                    completedSteps.has(i)
                      ? "border-moss-500 bg-moss-500"
                      : "border-cream-200 hover:border-rye-500"
                  }`}
                  aria-label={completedSteps.has(i) ? "Mark incomplete" : "Mark complete"}
                >
                  {completedSteps.has(i) && (
                    <svg className="w-3 h-3 text-cream-50" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M2 6l3 3 5-5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </button>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-bark-400 font-semibold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p
                      className={`text-sm leading-relaxed ${
                        completedSteps.has(i) ? "text-bark-400 line-through" : "text-bark-700"
                      }`}
                    >
                      {step}
                    </p>
                  </div>

                  {/* Inline texture cue if one matches this step number */}
                  {activeStep === i && (
                    <div className="mt-3 rounded-lg bg-rye-500 bg-opacity-10 border border-rye-400 border-opacity-30 px-3 py-2">
                      <p className="text-xs text-rye-600 font-semibold uppercase tracking-wide mb-1">
                        Texture tip for this step
                      </p>
                      <p className="text-xs text-bark-600">
                        Tap the circle to mark this step done when you are ready.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Texture cues */}
      <div>
        <h3 className="font-display text-lg font-bold text-bark-700 mb-3">
          Texture cues — what to look for
        </h3>
        <div className="space-y-3">
          {textureCues.map((cue, i) => (
            <div
              key={i}
              className="rounded-xl border border-cream-200 bg-cream-50 p-4"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-rye-500 shrink-0" />
                <span className="text-xs font-mono font-semibold text-rye-500 uppercase tracking-wide">
                  {cue.stage}
                </span>
              </div>
              <p className="text-sm text-bark-700 leading-relaxed mb-2">{cue.cue}</p>
              <div className="flex items-start gap-2 bg-alert-amber bg-opacity-10 border border-alert-amber border-opacity-20 rounded-lg px-3 py-2">
                <span className="text-sm shrink-0">⚠️</span>
                <p className="text-xs text-bark-600 leading-relaxed">{cue.warningIfWrong}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Expected result */}
      <div className="rounded-xl border-2 border-moss-500 bg-moss-500 bg-opacity-5 p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-lg">✅</span>
          <h3 className="font-display text-base font-bold text-moss-600">
            What you should end up with
          </h3>
        </div>
        <p className="text-sm text-bark-600 leading-relaxed">{expectedResult}</p>
      </div>

      {/* Print button */}
      <button
        onClick={() => window.print()}
        className="no-print text-xs font-mono text-bark-400 hover:text-bark-600 underline underline-offset-2 transition-colors"
      >
        Print this recipe
      </button>
    </div>
  );
}
