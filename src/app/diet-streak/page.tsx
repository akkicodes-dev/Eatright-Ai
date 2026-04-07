"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { apiFetch, formatDate, getStreakLevel } from "@/lib/utils";

interface FoodEntry {
  date: string;
  meals: string[];
  score: number; // 0-4
}

interface Insight {
  tip: string;
  weeklyScore: number;
  trend: string;
  encouragement: string;
}

const STORAGE_KEY = "eatright-food-log";

function loadFoodLog(): Record<string, FoodEntry> {
  if (typeof window === "undefined") return {};
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
}

function saveFoodLog(log: Record<string, FoodEntry>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(log));
}

// Heatmap Component
const HeatmapCalendar = ({ log }: { log: Record<string, FoodEntry> }) => {
  const weeks = useMemo(() => {
    const result: { date: string; level: number }[][] = [];
    const today = new Date();
    const start = new Date(today);
    start.setDate(start.getDate() - 364);
    // Align to Sunday
    start.setDate(start.getDate() - start.getDay());

    let currentWeek: { date: string; level: number }[] = [];

    for (let d = new Date(start); d <= today; d.setDate(d.getDate() + 1)) {
      const key = formatDate(d);
      const entry = log[key];
      currentWeek.push({
        date: key,
        level: entry ? entry.score : 0,
      });

      if (currentWeek.length === 7) {
        result.push(currentWeek);
        currentWeek = [];
      }
    }
    if (currentWeek.length > 0) result.push(currentWeek);

    return result;
  }, [log]);

  const levelColors = [
    "bg-[rgba(52,211,153,0.05)]",
    "bg-[rgba(52,211,153,0.2)]",
    "bg-[rgba(52,211,153,0.4)]",
    "bg-[rgba(52,211,153,0.6)]",
    "bg-[rgba(52,211,153,0.85)]",
  ];

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  return (
    <div className="overflow-x-auto no-scrollbar">
      <div className="text-xs text-[var(--text-muted)] flex gap-[3px] mb-1 ml-8">
        {/* Month labels (approximate) */}
        {months.map((m, i) => (
          <span key={m} style={{ width: `${100 / 12}%` }} className="text-center">
            {m}
          </span>
        ))}
      </div>
      <div className="flex gap-0.5 items-start">
        <div className="flex flex-col gap-0.5 text-[10px] text-[var(--text-muted)] mr-1 pt-0">
          <span className="h-[13px]">Mon</span>
          <span className="h-[13px]"></span>
          <span className="h-[13px]">Wed</span>
          <span className="h-[13px]"></span>
          <span className="h-[13px]">Fri</span>
          <span className="h-[13px]"></span>
          <span className="h-[13px]">Sun</span>
        </div>
        <div className="flex gap-[3px]">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[3px]">
              {week.map((day) => (
                <div
                  key={day.date}
                  className={`w-[13px] h-[13px] rounded-[2px] heatmap-cell ${levelColors[day.level]} cursor-pointer`}
                  title={`${day.date}: Level ${day.level}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-1 mt-3 text-[10px] text-[var(--text-muted)] ml-8">
        Less
        {levelColors.map((c, i) => (
          <div key={i} className={`w-[13px] h-[13px] rounded-[2px] ${c}`} />
        ))}
        More
      </div>
    </div>
  );
};

// Weekly Radial Chart
const WeeklyRadialChart = ({ score }: { score: number }) => {
  const pct = Math.min(score / 100, 1);
  const circumference = 2 * Math.PI * 70;
  const offset = circumference - circumference * pct;

  const getColor = (s: number) => {
    if (s >= 80) return "#22c55e";
    if (s >= 60) return "#34d399";
    if (s >= 40) return "#f59e0b";
    return "#ef4444";
  };

  return (
    <div className="relative w-48 h-48 mx-auto">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 160 160">
        <circle
          cx="80"
          cy="80"
          r="70"
          fill="none"
          stroke="rgba(52,211,153,0.08)"
          strokeWidth="12"
        />
        <motion.circle
          cx="80"
          cy="80"
          r="70"
          fill="none"
          stroke={getColor(score)}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          className="text-4xl font-bold text-[var(--text-primary)]"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring" }}
        >
          {score}
        </motion.span>
        <span className="text-sm text-[var(--text-muted)]">Weekly Score</span>
      </div>
    </div>
  );
};

// Streak Counter
const StreakCounter = ({ streak }: { streak: number }) => (
  <motion.div
    initial={{ scale: 0 }}
    animate={{ scale: 1 }}
    className="flex items-center gap-3"
  >
    <motion.span
      className="text-4xl"
      animate={{ scale: [1, 1.2, 1] }}
      transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
    >
      🔥
    </motion.span>
    <div>
      <div className="text-3xl font-bold text-[var(--text-primary)]">{streak}</div>
      <div className="text-sm text-[var(--text-muted)]">Day Streak</div>
    </div>
  </motion.div>
);

export default function DietStreakPage() {
  const [log, setLog] = useState<Record<string, FoodEntry>>({});
  const [mealInput, setMealInput] = useState("");
  const [todayMeals, setTodayMeals] = useState<string[]>([]);
  const [insight, setInsight] = useState<Insight | null>(null);
  const [loadingInsight, setLoadingInsight] = useState(false);

  useEffect(() => {
    const savedLog = loadFoodLog();
    setLog(savedLog);
    const today = formatDate(new Date());
    if (savedLog[today]) {
      setTodayMeals(savedLog[today].meals);
    }
  }, []);

  const todayKey = formatDate(new Date());

  const streak = useMemo(() => {
    let count = 0;
    const d = new Date();
    while (true) {
      const key = formatDate(d);
      if (log[key] && log[key].meals.length > 0) {
        count++;
        d.setDate(d.getDate() - 1);
      } else {
        break;
      }
    }
    return count;
  }, [log]);

  const weeklyScore = useMemo(() => {
    let total = 0;
    let days = 0;
    const d = new Date();
    for (let i = 0; i < 7; i++) {
      const key = formatDate(d);
      if (log[key]) {
        total += log[key].score * 25;
        days++;
      }
      d.setDate(d.getDate() - 1);
    }
    return days > 0 ? Math.round(total / days) : 0;
  }, [log]);

  const addMeal = () => {
    const trimmed = mealInput.trim();
    if (!trimmed) return;

    const newMeals = [...todayMeals, trimmed];
    setTodayMeals(newMeals);
    setMealInput("");

    const updatedLog = {
      ...log,
      [todayKey]: {
        date: todayKey,
        meals: newMeals,
        score: Math.min(newMeals.length, 4),
      },
    };
    setLog(updatedLog);
    saveFoodLog(updatedLog);
    toast.success(`Logged: ${trimmed} ✅`);
  };

  const removeMeal = (idx: number) => {
    const newMeals = todayMeals.filter((_, i) => i !== idx);
    setTodayMeals(newMeals);

    const updatedLog = { ...log };
    if (newMeals.length === 0) {
      delete updatedLog[todayKey];
    } else {
      updatedLog[todayKey] = {
        date: todayKey,
        meals: newMeals,
        score: Math.min(newMeals.length, 4),
      };
    }
    setLog(updatedLog);
    saveFoodLog(updatedLog);
  };

  const getInsight = async () => {
    const recentEntries = Object.values(log)
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 14);

    if (recentEntries.length === 0) {
      toast.error("Log some meals first to get AI insights!");
      return;
    }

    setLoadingInsight(true);
    try {
      const data = await apiFetch<Insight>("/api/insights/analyze", {
        method: "POST",
        body: JSON.stringify({ foodLog: recentEntries }),
      });
      setInsight(data);
      toast.success("AI insight generated! 🧠");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to get insight");
    } finally {
      setLoadingInsight(false);
    }
  };

  const quickMeals = [
    "Dal Rice", "Roti Sabzi", "Poha", "Idli Sambar",
    "Salad Bowl", "Oats", "Protein Shake", "Fruits",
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
          <span className="text-5xl mb-4 block">🔥</span>
          <h1 className="section-title text-4xl sm:text-5xl mb-3">Diet Streak</h1>
          <p className="text-[var(--text-muted)] text-lg max-w-xl mx-auto">
            Track your daily meals, build streaks, and get AI-powered diet insights.
          </p>
        </motion.div>

        {/* Top Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid sm:grid-cols-3 gap-4 mb-8"
        >
          <div className="glass-card p-6 flex items-center justify-center">
            <StreakCounter streak={streak} />
          </div>
          <div className="glass-card p-6">
            <WeeklyRadialChart score={weeklyScore} />
          </div>
          <div className="glass-card p-6 flex flex-col items-center justify-center gap-2">
            <span className="text-3xl">📊</span>
            <div className="text-2xl font-bold text-[var(--text-primary)]">
              {Object.keys(log).length}
            </div>
            <div className="text-sm text-[var(--text-muted)]">Total Days Logged</div>
          </div>
        </motion.div>

        {/* Heatmap */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6 mb-8"
        >
          <h2 className="font-display text-xl font-bold text-[var(--text-primary)] mb-4">
            Meal Log Heatmap
          </h2>
          <HeatmapCalendar log={log} />
        </motion.div>

        {/* Log Meal + AI Insight */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Log Today's Meals */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-6"
          >
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)] mb-4">
              Log Today&apos;s Meals
            </h2>

            <div className="flex gap-2 mb-4">
              <input
                value={mealInput}
                onChange={(e) => setMealInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addMeal()}
                placeholder="What did you eat?"
                className="glass-input flex-1"
              />
              <button onClick={addMeal} className="btn-primary px-4">
                + Add
              </button>
            </div>

            {/* Quick Add */}
            <div className="flex flex-wrap gap-1.5 mb-4">
              {quickMeals
                .filter((m) => !todayMeals.includes(m))
                .map((m) => (
                  <button
                    key={m}
                    onClick={() => {
                      setMealInput(m);
                      const newMeals = [...todayMeals, m];
                      setTodayMeals(newMeals);
                      const updatedLog = {
                        ...log,
                        [todayKey]: {
                          date: todayKey,
                          meals: newMeals,
                          score: Math.min(newMeals.length, 4),
                        },
                      };
                      setLog(updatedLog);
                      saveFoodLog(updatedLog);
                      setMealInput("");
                      toast.success(`Logged: ${m} ✅`);
                    }}
                    className="px-2 py-0.5 text-xs rounded-full border border-[var(--glass-border)] text-[var(--text-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-all"
                  >
                    + {m}
                  </button>
                ))}
            </div>

            {/* Today's meals list */}
            <AnimatePresence>
              {todayMeals.map((meal, i) => (
                <motion.div
                  key={`${meal}-${i}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex items-center justify-between p-3 rounded-lg bg-[rgba(52,211,153,0.05)] border border-[var(--glass-border)] mb-2"
                >
                  <span className="text-sm text-[var(--text-primary)]">🍽️ {meal}</span>
                  <button
                    onClick={() => removeMeal(i)}
                    className="text-red-400 hover:text-red-300 text-sm"
                  >
                    ✕
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>

            {todayMeals.length === 0 && (
              <p className="text-sm text-[var(--text-muted)] text-center py-4">
                No meals logged today. Start logging! 📝
              </p>
            )}
          </motion.div>

          {/* AI Insight Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-6"
          >
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)] mb-4">
              AI Diet Insight 🧠
            </h2>

            <button
              onClick={getInsight}
              disabled={loadingInsight}
              className="btn-primary w-full mb-6 disabled:opacity-40"
            >
              {loadingInsight ? (
                <>
                  <span className="spinner !w-5 !h-5 !border-2" />
                  Analyzing your diet...
                </>
              ) : (
                <>✨ Get AI Insight</>
              )}
            </button>

            {loadingInsight && (
              <div className="flex flex-col gap-3">
                <div className="skeleton h-4 w-full rounded" />
                <div className="skeleton h-4 w-5/6 rounded" />
                <div className="skeleton h-4 w-4/6 rounded" />
              </div>
            )}

            <AnimatePresence>
              {insight && !loadingInsight && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col gap-4"
                >
                  <div className="p-4 rounded-xl bg-[rgba(52,211,153,0.08)] border border-[rgba(52,211,153,0.15)]">
                    <p className="text-sm text-[var(--text-primary)]">
                      💡 {insight.tip}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[rgba(52,211,153,0.05)] border border-[var(--glass-border)]">
                    <span className="text-xs font-medium text-[var(--accent)] block mb-1">
                      📈 Trend
                    </span>
                    <p className="text-sm text-[var(--text-muted)]">{insight.trend}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-[rgba(52,211,153,0.05)] border border-[var(--glass-border)]">
                    <span className="text-xs font-medium text-[var(--accent)] block mb-1">
                      🎯 Encouragement
                    </span>
                    <p className="text-sm text-[var(--text-muted)]">{insight.encouragement}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {!insight && !loadingInsight && (
              <div className="text-center py-8">
                <span className="text-4xl block mb-3">🤖</span>
                <p className="text-sm text-[var(--text-muted)]">
                  Log meals and tap &quot;Get AI Insight&quot; for personalized diet tips!
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
