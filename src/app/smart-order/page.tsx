"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { apiFetch, getHealthColor } from "@/lib/utils";

interface Dish {
  name: string;
  description: string;
  healthScore: number;
  calories: number;
  pros: string[];
  cons: string[];
  recommendation: string;
}

const HealthBar = ({ score }: { score: number }) => {
  const color = getHealthColor(score);
  const colors = {
    green: { bar: "bg-emerald-500", text: "text-emerald-400", label: "Healthy" },
    yellow: { bar: "bg-amber-500", text: "text-amber-400", label: "Moderate" },
    red: { bar: "bg-red-500", text: "text-red-400", label: "Avoid" },
  };
  const c = colors[color];

  return (
    <div className="flex items-center gap-3 w-full">
      <div className="flex-1 h-2.5 rounded-full bg-[rgba(52,211,153,0.1)] overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${c.bar}`}
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>
      <span className={`text-sm font-bold ${c.text} min-w-[32px]`}>{score}</span>
    </div>
  );
};

const SkeletonDish = () => (
  <div className="glass-card-static p-6 flex flex-col gap-3">
    <div className="flex justify-between">
      <div className="skeleton h-6 w-2/3 rounded" />
      <div className="skeleton h-6 w-12 rounded-full" />
    </div>
    <div className="skeleton h-4 w-full rounded" />
    <div className="skeleton h-2.5 w-full rounded-full" />
    <div className="flex gap-2 mt-2">
      <div className="skeleton h-6 w-16 rounded-full" />
      <div className="skeleton h-6 w-20 rounded-full" />
    </div>
  </div>
);

export default function SmartOrderPage() {
  const [restaurant, setRestaurant] = useState("");
  const [craving, setCraving] = useState("");
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [loading, setLoading] = useState(false);

  const analyzeDishes = async () => {
    if (!restaurant.trim() || !craving.trim()) {
      toast.error("Please enter both a restaurant and your craving!");
      return;
    }

    setLoading(true);
    setDishes([]);

    try {
      const data = await apiFetch<{ dishes: Dish[] }>("/api/orders/analyze", {
        method: "POST",
        body: JSON.stringify({ restaurant: restaurant.trim(), craving: craving.trim() }),
      });
      setDishes(data.dishes.sort((a, b) => b.healthScore - a.healthScore));
      toast.success(`Analyzed ${data.dishes.length} dishes! 🍽️`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to analyze dishes");
    } finally {
      setLoading(false);
    }
  };

  const popularRestaurants = [
    "Haldiram's", "McDonald's", "Domino's", "Subway",
    "Biryani Blues", "Saravana Bhavan", "Pizza Hut",
  ];

  const popularCravings = [
    "Something spicy", "Light & healthy", "Comfort food",
    "High protein", "Vegetarian", "Street food style",
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className="text-5xl mb-4 block">🍽️</span>
          <h1 className="section-title text-4xl sm:text-5xl mb-3">Smart Order Guide</h1>
          <p className="text-[var(--text-muted)] text-lg max-w-xl mx-auto">
            Eating out? Tell us where and what you&apos;re craving. We&apos;ll rank dishes by health score so you order smarter.
          </p>
        </motion.div>

        {/* Input Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6 mb-8"
        >
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-sm font-medium text-[var(--text-secondary)] mb-2 block">
                Restaurant / Cuisine
              </label>
              <input
                value={restaurant}
                onChange={(e) => setRestaurant(e.target.value)}
                placeholder="e.g. McDonald's, South Indian, Mughlai..."
                className="glass-input"
              />
              <div className="flex flex-wrap gap-1.5 mt-2">
                {popularRestaurants.map((r) => (
                  <button
                    key={r}
                    onClick={() => setRestaurant(r)}
                    className="px-2 py-0.5 text-xs rounded-full border border-[var(--glass-border)] text-[var(--text-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-all"
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-[var(--text-secondary)] mb-2 block">
                What are you craving?
              </label>
              <input
                value={craving}
                onChange={(e) => setCraving(e.target.value)}
                placeholder="e.g. Something spicy but not too heavy..."
                className="glass-input"
              />
              <div className="flex flex-wrap gap-1.5 mt-2">
                {popularCravings.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCraving(c)}
                    className="px-2 py-0.5 text-xs rounded-full border border-[var(--glass-border)] text-[var(--text-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-all"
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={analyzeDishes}
            disabled={loading}
            className="btn-primary mt-4 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <span className="spinner !w-5 !h-5 !border-2" />
                Analyzing menu...
              </>
            ) : (
              <>🔍 Analyze Dishes</>
            )}
          </button>
        </motion.div>

        {/* Loading */}
        {loading && (
          <div className="flex flex-col gap-4">
            {[1, 2, 3, 4].map((i) => (
              <SkeletonDish key={i} />
            ))}
          </div>
        )}

        {/* Legend */}
        {dishes.length > 0 && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-wrap gap-4 mb-6 text-sm"
          >
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-[var(--text-muted)]">70+ Healthy</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-amber-500" />
              <span className="text-[var(--text-muted)]">40-69 Moderate</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500" />
              <span className="text-[var(--text-muted)]">&lt;40 Avoid</span>
            </div>
          </motion.div>
        )}

        {/* Results */}
        <AnimatePresence>
          {dishes.length > 0 && !loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col gap-4"
            >
              {dishes.map((dish, i) => {
                const color = getHealthColor(dish.healthScore);
                const borderColors = {
                  green: "border-emerald-500/30",
                  yellow: "border-amber-500/30",
                  red: "border-red-500/30",
                };

                return (
                  <motion.div
                    key={dish.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className={`glass-card p-6 border ${borderColors[color]}`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-lg font-bold text-[var(--text-primary)]">
                            #{i + 1}
                          </span>
                          <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                            {dish.name}
                          </h3>
                          <span className={`px-2 py-0.5 text-xs rounded-full font-medium score-${color}`}>
                            {dish.calories} kcal
                          </span>
                        </div>

                        <p className="text-[var(--text-muted)] text-sm mb-3">
                          {dish.description}
                        </p>

                        <HealthBar score={dish.healthScore} />

                        <div className="flex flex-wrap gap-4 mt-4">
                          {dish.pros.length > 0 && (
                            <div className="flex-1 min-w-[150px]">
                              <span className="text-xs font-medium text-emerald-400 block mb-1">✅ Pros</span>
                              <ul className="text-xs text-[var(--text-muted)] flex flex-col gap-0.5">
                                {dish.pros.map((p, j) => (
                                  <li key={j}>• {p}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {dish.cons.length > 0 && (
                            <div className="flex-1 min-w-[150px]">
                              <span className="text-xs font-medium text-red-400 block mb-1">⚠️ Cons</span>
                              <ul className="text-xs text-[var(--text-muted)] flex flex-col gap-0.5">
                                {dish.cons.map((c, j) => (
                                  <li key={j}>• {c}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>

                        {dish.recommendation && (
                          <p className="text-xs text-[var(--accent)] mt-3 italic">
                            💡 {dish.recommendation}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
