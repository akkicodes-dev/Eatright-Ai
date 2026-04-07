"use client";

import { useState, useRef, KeyboardEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { apiFetch } from "@/lib/utils";

interface Meal {
  name: string;
  description: string;
  difficulty: string;
  time: string;
  servings: number;
  steps: string[];
  nutrition: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
  };
  tips: string;
}

const NutritionRing = ({
  label,
  value,
  max,
  color,
  unit,
}: {
  label: string;
  value: number;
  max: number;
  color: string;
  unit: string;
}) => {
  const pct = Math.min(value / max, 1);
  const offset = 283 - 283 * pct;
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-20 h-20">
        <svg className="nutrition-ring w-full h-full" viewBox="0 0 100 100">
          <circle className="nutrition-ring-track" cx="50" cy="50" r="45" />
          <circle
            className="nutrition-ring-fill"
            cx="50"
            cy="50"
            r="45"
            stroke={color}
            style={{ "--ring-target": offset } as React.CSSProperties}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-bold text-sm text-[var(--text-primary)]">
          {value}
          <span className="text-[10px] text-[var(--text-muted)]">{unit}</span>
        </div>
      </div>
      <span className="text-xs text-[var(--text-muted)] font-medium">{label}</span>
    </div>
  );
};

const SkeletonMeal = () => (
  <div className="glass-card-static p-6 flex flex-col gap-4">
    <div className="skeleton h-6 w-3/4 rounded" />
    <div className="skeleton h-4 w-full rounded" />
    <div className="skeleton h-4 w-5/6 rounded" />
    <div className="flex gap-4 mt-4">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="skeleton w-20 h-20 rounded-full" />
      ))}
    </div>
    <div className="flex flex-col gap-2 mt-4">
      {[1, 2, 3].map((i) => (
        <div key={i} className="skeleton h-4 w-full rounded" />
      ))}
    </div>
  </div>
);

export default function FridgeToMealPage() {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [activeMeal, setActiveMeal] = useState<number>(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const addIngredient = (value: string) => {
    const trimmed = value.trim().toLowerCase();
    if (trimmed && !ingredients.includes(trimmed)) {
      setIngredients((prev) => [...prev, trimmed]);
      setInput("");
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addIngredient(input);
    } else if (e.key === "Backspace" && !input && ingredients.length > 0) {
      setIngredients((prev) => prev.slice(0, -1));
    }
  };

  const removeIngredient = (idx: number) => {
    setIngredients((prev) => prev.filter((_, i) => i !== idx));
  };

  const generateMeals = async () => {
    if (ingredients.length < 2) {
      toast.error("Add at least 2 ingredients to get started!");
      return;
    }

    setLoading(true);
    setMeals([]);
    setActiveStep(0);
    setActiveMeal(0);

    try {
      const data = await apiFetch<{ meals: Meal[] }>("/api/meals/generate", {
        method: "POST",
        body: JSON.stringify({ ingredients }),
      });
      setMeals(data.meals);
      toast.success(`Found ${data.meals.length} delicious meals! 🍳`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to generate meals");
    } finally {
      setLoading(false);
    }
  };

  const quickIngredients = [
    "rice", "onion", "tomato", "potato", "paneer",
    "chicken", "egg", "garlic", "ginger", "dal",
  ];

  const currentMeal = meals[activeMeal];

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className="text-5xl mb-4 block">🍳</span>
          <h1 className="section-title text-4xl sm:text-5xl mb-3">Fridge-to-Meal</h1>
          <p className="text-[var(--text-muted)] text-lg max-w-xl mx-auto">
            Tell us what&apos;s in your kitchen. Our AI chef will create personalized recipes with full nutrition breakdowns.
          </p>
        </motion.div>

        {/* Ingredient Input Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6 mb-8"
        >
          <label className="text-sm font-medium text-[var(--text-secondary)] mb-3 block">
            Your Ingredients
          </label>

          {/* Chips + Input */}
          <div
            className="flex flex-wrap gap-2 p-3 rounded-xl border border-[var(--glass-border)] bg-[rgba(10,46,26,0.2)] min-h-[56px] cursor-text"
            onClick={() => inputRef.current?.focus()}
          >
            <AnimatePresence>
              {ingredients.map((ing, i) => (
                <motion.span
                  key={ing}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="chip"
                >
                  {ing}
                  <button onClick={() => removeIngredient(i)} className="chip-remove">
                    ×
                  </button>
                </motion.span>
              ))}
            </AnimatePresence>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={ingredients.length === 0 ? "Type an ingredient and press Enter..." : "Add more..."}
              className="flex-1 min-w-[120px] bg-transparent border-none outline-none text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-sm py-1"
            />
          </div>

          {/* Quick Add */}
          <div className="mt-4">
            <span className="text-xs text-[var(--text-muted)] mb-2 block">Quick add:</span>
            <div className="flex flex-wrap gap-2">
              {quickIngredients
                .filter((q) => !ingredients.includes(q))
                .slice(0, 8)
                .map((q) => (
                  <button
                    key={q}
                    onClick={() => addIngredient(q)}
                    className="px-3 py-1 text-xs rounded-full border border-[var(--glass-border)] text-[var(--text-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-all hover:bg-[var(--glass-bg)]"
                  >
                    + {q}
                  </button>
                ))}
            </div>
          </div>

          {/* Generate Button */}
          <div className="mt-6 flex items-center gap-4">
            <button
              onClick={generateMeals}
              disabled={loading || ingredients.length < 2}
              className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:transform-none disabled:hover:shadow-none"
            >
              {loading ? (
                <>
                  <span className="spinner !w-5 !h-5 !border-2" />
                  Cooking up ideas...
                </>
              ) : (
                <>✨ Generate Meals</>
              )}
            </button>
            {ingredients.length > 0 && (
              <button
                onClick={() => {
                  setIngredients([]);
                  setMeals([]);
                }}
                className="text-sm text-[var(--text-muted)] hover:text-red-400 transition-colors"
              >
                Clear all
              </button>
            )}
          </div>
        </motion.div>

        {/* Loading Skeletons */}
        {loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-6">
            <SkeletonMeal />
            <SkeletonMeal />
          </motion.div>
        )}

        {/* Results */}
        <AnimatePresence>
          {meals.length > 0 && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col gap-6"
            >
              {/* Meal Tabs */}
              {meals.length > 1 && (
                <div className="flex gap-2 overflow-x-auto no-scrollbar">
                  {meals.map((meal, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setActiveMeal(i);
                        setActiveStep(0);
                      }}
                      className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                        activeMeal === i
                          ? "bg-[var(--glass-bg)] border border-[var(--accent)] text-[var(--accent)]"
                          : "border border-[var(--glass-border)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {meal.name}
                    </button>
                  ))}
                </div>
              )}

              {currentMeal && (
                <motion.div
                  key={activeMeal}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="glass-card p-6 sm:p-8"
                >
                  {/* Meal Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                    <div>
                      <h2 className="font-display text-3xl font-bold text-[var(--text-primary)]">
                        {currentMeal.name}
                      </h2>
                      <p className="text-[var(--text-muted)] mt-1">{currentMeal.description}</p>
                    </div>
                    <div className="flex gap-3">
                      <span className="chip">{currentMeal.difficulty}</span>
                      <span className="chip">⏱ {currentMeal.time}</span>
                      <span className="chip">🍽 {currentMeal.servings} servings</span>
                    </div>
                  </div>

                  {/* Nutrition Rings */}
                  <div className="flex flex-wrap justify-center sm:justify-start gap-6 mb-8 p-4 rounded-xl bg-[rgba(10,46,26,0.2)] border border-[var(--glass-border)]">
                    <NutritionRing label="Calories" value={currentMeal.nutrition.calories} max={800} color="#34d399" unit="kcal" />
                    <NutritionRing label="Protein" value={currentMeal.nutrition.protein} max={50} color="#3b82f6" unit="g" />
                    <NutritionRing label="Carbs" value={currentMeal.nutrition.carbs} max={100} color="#f59e0b" unit="g" />
                    <NutritionRing label="Fat" value={currentMeal.nutrition.fat} max={40} color="#ef4444" unit="g" />
                    <NutritionRing label="Fiber" value={currentMeal.nutrition.fiber} max={15} color="#8b5cf6" unit="g" />
                  </div>

                  {/* Recipe Steps */}
                  <div className="mb-6">
                    <h3 className="font-display text-xl font-bold text-[var(--text-primary)] mb-4">
                      Recipe Steps
                    </h3>

                    {/* Progress Bar */}
                    <div className="h-1 rounded-full bg-[rgba(52,211,153,0.1)] mb-6 overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-emerald-500 to-green-400 rounded-full"
                        initial={{ width: 0 }}
                        animate={{
                          width: `${((activeStep + 1) / currentMeal.steps.length) * 100}%`,
                        }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>

                    <div className="flex flex-col gap-3">
                      {currentMeal.steps.map((step, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05 }}
                          onClick={() => setActiveStep(i)}
                          className={`flex gap-4 p-4 rounded-xl cursor-pointer transition-all ${
                            i === activeStep
                              ? "bg-[var(--glass-bg)] border border-[var(--accent)]"
                              : i < activeStep
                              ? "opacity-60"
                              : "opacity-80 hover:bg-[var(--glass-bg)]"
                          }`}
                        >
                          <div
                            className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                              i <= activeStep
                                ? "bg-[var(--accent)] text-[#050e09]"
                                : "border border-[var(--glass-border)] text-[var(--text-muted)]"
                            }`}
                          >
                            {i < activeStep ? "✓" : i + 1}
                          </div>
                          <p className="text-[var(--text-primary)] text-sm leading-relaxed pt-1">
                            {step}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Tips */}
                  {currentMeal.tips && (
                    <div className="p-4 rounded-xl bg-[rgba(52,211,153,0.08)] border border-[rgba(52,211,153,0.15)]">
                      <p className="text-sm text-[var(--accent)]">
                        💡 <span className="font-medium">Chef&apos;s Tip:</span>{" "}
                        <span className="text-[var(--text-muted)]">{currentMeal.tips}</span>
                      </p>
                    </div>
                  )}
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
