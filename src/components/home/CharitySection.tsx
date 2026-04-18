"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const charities = [
  {
    title: "Fairway Futures Foundation",
    description:
      "Builds access to youth coaching, equipment, and scholarship pathways in underserved regions.",
    metric: "1,240 juniors supported",
    image:
      "https://images.unsplash.com/photo-1593113598332-cd59a93f7d1e?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Green Earth Trust",
    description:
      "Restores local water systems and plants native trees around community sporting ecosystems.",
    metric: "42,000 trees planted",
    image:
      "https://images.unsplash.com/photo-1569163139394-de44cb5894a4?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Tee for Hope",
    description:
      "Delivers mental wellness support to young athletes through coaching and peer mentorship.",
    metric: "18 active wellbeing programs",
    image:
      "https://images.unsplash.com/photo-1519834785169-98be25ec3f84?auto=format&fit=crop&w=900&q=80",
  },
];

export default function CharitySection() {
  return (
    <section id="charities" className="pt-16 sm:pt-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <p className="dh-kicker">Charities</p>
        <h2 className="mt-3 text-4xl font-semibold leading-[0.95] sm:text-5xl">
          Real causes. Measurable outcomes.
        </h2>
        <Link href="/charities" className="ghost-button mt-4">
          Open Full Directory
        </Link>
      </motion.div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {charities.map((charity, index) => (
          <motion.article
            key={charity.title}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02, y: -6 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.07 }}
            className="dh-glass-card overflow-hidden rounded-3xl transition-colors duration-300 hover:border-[color:var(--dh-accent)]/60"
          >
            <div className="relative h-48 overflow-hidden">
              <Image
                src={charity.image}
                alt={charity.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                className="h-full w-full object-cover transition duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
            </div>
            <div className="p-5">
              <h3 className="text-xl font-semibold">{charity.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[color:var(--dh-muted)]">{charity.description}</p>
              <div className="mt-4 inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold text-[color:var(--dh-accent)]" style={{ borderColor: "color-mix(in srgb, var(--dh-accent) 45%, transparent)", background: "color-mix(in srgb, var(--dh-accent) 15%, transparent)" }}>
                {charity.metric}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
