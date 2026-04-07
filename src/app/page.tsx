"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ParticleHero } from "@/components/layout/ParticleHero";

const features = [
  {
    href: "/fridge-to-meal",
    icon: "🍳",
    title: "Fridge-to-Meal",
    description:
      "Drop in what you have. Our AI chef crafts recipes with nutrition breakdowns, step-by-step instructions, and health insights.",
    gradient: "from-emerald-500/20 to-green-700/20",
    delay: 0.1,
  },
  {
    href: "/smart-order",
    icon: "🍽️",
    title: "Smart Order Guide",
    description:
      "Eating out? Tell us the restaurant and your craving. We'll rank every dish by health score so you eat smart.",
    gradient: "from-teal-500/20 to-emerald-700/20",
    delay: 0.2,
  },
  {
    href: "/diet-streak",
    icon: "🔥",
    title: "Diet Streak Tracker",
    description:
      "Build healthy habits with GitHub-style heatmaps, weekly scores, and AI-powered personalized diet insights.",
    gradient: "from-green-500/20 to-lime-700/20",
    delay: 0.3,
  },
];

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function HomePage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <ParticleHero />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="flex flex-col items-center gap-6"
          >
            {/* Badge */}
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium border border-[var(--glass-border)] bg-[var(--glass-bg)] text-[var(--accent)]">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Powered by Gemini AI
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              variants={fadeUp}
              className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight"
            >
              <span className="text-gradient">Eat Smarter,</span>
              <br />
              <span className="text-[var(--text-primary)]">Live Better</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={fadeUp}
              className="text-[var(--text-muted)] text-lg sm:text-xl max-w-2xl leading-relaxed"
            >
              India&apos;s most intelligent food companion. Transform your kitchen leftovers into
              gourmet meals, order healthier at restaurants, and build lasting diet streaks.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-center gap-4 mt-4">
              <Link href="/fridge-to-meal">
                <button className="btn-primary text-base px-8 py-3.5">
                  🍳 Start Cooking
                </button>
              </Link>
              <Link href="/smart-order">
                <button className="btn-secondary text-base px-8 py-3.5">
                  🍽️ Order Smart
                </button>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center justify-center gap-8 mt-12"
            >
              {[
                { value: "10K+", label: "Recipes Generated" },
                { value: "50+", label: "Cuisines Covered" },
                { value: "98%", label: "User Satisfaction" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl font-bold text-gradient">{stat.value}</div>
                  <div className="text-sm text-[var(--text-muted)] mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 rounded-full border-2 border-[var(--glass-border)] flex items-start justify-center p-1.5">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]"
            />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title text-4xl sm:text-5xl mb-4">
              Three Superpowers
            </h2>
            <p className="text-[var(--text-muted)] text-lg max-w-xl mx-auto">
              Every feature designed to make healthy eating effortless, intelligent, and fun.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: feature.delay, duration: 0.5 }}
              >
                <Link href={feature.href} className="block h-full">
                  <div className="glass-card p-8 h-full flex flex-col gap-4 group cursor-pointer">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300`}>
                      {feature.icon}
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                      {feature.title}
                    </h3>
                    <p className="text-[var(--text-muted)] leading-relaxed flex-1">
                      {feature.description}
                    </p>
                    <div className="flex items-center gap-2 text-[var(--accent)] text-sm font-medium mt-2 group-hover:gap-3 transition-all">
                      Try it now
                      <span className="text-lg">→</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title text-4xl sm:text-5xl mb-4">
              How It Works
            </h2>
          </motion.div>

          <div className="flex flex-col gap-8">
            {[
              { step: "01", title: "Tell Us What You Have", desc: "Enter your ingredients, restaurant name, or log your meals.", icon: "📝" },
              { step: "02", title: "AI Magic Happens", desc: "Gemini AI analyzes and generates personalized recommendations.", icon: "✨" },
              { step: "03", title: "Eat Smarter", desc: "Follow recipes, pick healthier orders, and watch your streak grow.", icon: "🎯" },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 flex items-center gap-6"
              >
                <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-green-700/20 flex items-center justify-center text-2xl">
                  {item.icon}
                </div>
                <div>
                  <div className="text-xs font-mono text-[var(--accent)] mb-1">STEP {item.step}</div>
                  <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">{item.title}</h3>
                  <p className="text-[var(--text-muted)] text-sm mt-1">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--glass-border)] py-8 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[var(--text-muted)]">
          <div className="flex items-center gap-2">
            <span className="text-lg">🥗</span>
            <span className="font-display font-bold text-gradient">EatRight AI</span>
          </div>
          <p>Built with 💚 for healthier India • Powered by Gemini AI</p>
        </div>
      </footer>
    </div>
  );
}
