"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { usePlatformStore } from "@/lib/platform-store";

export default function CharitiesPage() {
  const { state } = usePlatformStore();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const categories = useMemo(() => {
    const set = new Set(state.charities.map((item) => item.category));
    return ["all", ...set];
  }, [state.charities]);

  const filtered = useMemo(() => {
    return state.charities.filter((charity) => {
      const byCategory = category === "all" || charity.category === category;
      const byText =
        charity.name.toLowerCase().includes(query.toLowerCase()) ||
        charity.description.toLowerCase().includes(query.toLowerCase());
      return byCategory && byText;
    });
  }, [category, query, state.charities]);

  return (
    <div className="pb-16">
      <header className="shell pt-6">
        <div className="panel flex items-center justify-between px-4 py-3 sm:px-6">
          <div>
            <p className="text-xl font-semibold tracking-[0.08em]">CHARITY DIRECTORY</p>
            <p className="text-sm text-muted">Explore, filter, and choose your impact partner.</p>
          </div>
          <Link href="/" className="ghost-button">
            Back to Home
          </Link>
        </div>
      </header>

      <main className="shell mt-8 space-y-5">
        <section className="panel p-6">
          <div className="grid gap-3 sm:grid-cols-[1fr_220px]">
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="field"
              placeholder="Search charities by name or mission..."
            />
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="field"
            >
              {categories.map((value) => (
                <option key={value} value={value}>
                  {value === "all" ? "All categories" : value}
                </option>
              ))}
            </select>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((charity) => (
            <article key={charity.id} className="panel p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="font-semibold">{charity.name}</p>
                {charity.featured ? <span className="chip">Featured</span> : null}
              </div>
              <p className="mt-2 text-xs uppercase tracking-wide text-muted">{charity.category}</p>
              <p className="mt-3 text-sm leading-6 text-muted">{charity.description}</p>
              {charity.upcomingEvent ? (
                <p className="mt-3 text-xs font-semibold text-accent">{charity.upcomingEvent}</p>
              ) : null}
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}

