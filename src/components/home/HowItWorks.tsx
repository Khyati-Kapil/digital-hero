"use client";

import { motion } from "framer-motion";
import { Gift, HandHeart, LineChart, Ticket } from "lucide-react";

const steps = [
  {
    title: "Choose Charity",
    description: "Start with purpose by selecting a charity and setting your contribution level.",
    icon: HandHeart,
  },
  {
    title: "Enter Scores",
    description: "Log your latest Stableford rounds in seconds with a clean score flow.",
    icon: LineChart,
  },
  {
    title: "Join Draw",
    description: "Your performance enters monthly draw pools with transparent mechanics.",
    icon: Ticket,
  },
  {
    title: "Win",
    description: "Claim rewards after proof verification while impact continues to grow.",
    icon: Gift,
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="pt-16 sm:pt-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <p className="dh-kicker">How It Works</p>
        <h2 className="mt-3 text-4xl font-semibold leading-[0.95] sm:text-5xl">
          Four moments from purpose to reward.
        </h2>
      </motion.div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <motion.article
              key={step.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6, scale: 1.01 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              className="group dh-soft-card rounded-3xl p-5 transition-colors duration-300 hover:border-[color:var(--dh-accent)]/50"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[color:var(--dh-accent-soft)] text-[color:var(--dh-accent)]">
                <Icon size={22} />
              </div>
              <p className="mt-4 text-xl font-semibold">{step.title}</p>
              <p className="mt-2 text-sm leading-6 text-[color:var(--dh-muted)]">{step.description}</p>
              <div className="mt-4 h-1 w-10 rounded-full bg-[color:var(--dh-line-strong)] transition-all duration-300 group-hover:w-16 group-hover:bg-[color:var(--dh-accent)]" />
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
