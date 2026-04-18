"use client";

import Link from "next/link";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import CharitySection from "@/components/home/CharitySection";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";

type HomeShellProps = {
  totalDonated: number;
  activeUsers: number;
  jackpot: number;
  livePool: number;
};

type ThemeMode = "light" | "dark";

export default function HomeShell({
  totalDonated,
  activeUsers,
  jackpot,
  livePool,
}: HomeShellProps) {
  const [theme, setTheme] = useState<ThemeMode>("dark");

  useEffect(() => {
    window.localStorage.setItem("dh-theme", theme);
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: ThemeMode = prev === "light" ? "dark" : "light";
      window.localStorage.setItem("dh-theme", next);
      document.documentElement.dataset.theme = next;
      document.documentElement.style.colorScheme = next;
      return next;
    });
  };

  return (
    <div
      className={`dh-home min-h-screen pb-28 sm:pb-24 ${theme === "dark" ? "dh-dark" : "dh-light"}`}
      data-theme={theme}
    >
      <header className="dh-nav sticky top-0 z-40">
        <div className="dh-shell flex items-center justify-between py-4">
          <p className="text-base font-semibold tracking-[0.22em]">DIGITAL HERO</p>
          <div className="hidden items-center gap-2 sm:flex">
            <a href="#how-it-works" className="dh-nav-link">
              How it works
            </a>
            <Link href="/charities" className="dh-nav-link">
              Charities
            </Link>
            <Link href="/draw-mechanics" className="dh-nav-link">
              Draws
            </Link>
            <button type="button" onClick={toggleTheme} className="dh-nav-link">
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              {theme === "dark" ? "Light mode" : "Dark mode"}
            </button>
            <Link href="/subscribe" className="dh-primary">
              Join now
            </Link>
          </div>
          <button type="button" onClick={toggleTheme} className="dh-nav-link sm:hidden">
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </header>

      <main className="dh-shell space-y-6 pb-10">
        <Hero
          totalDonated={totalDonated}
          activeUsers={activeUsers}
          jackpot={jackpot}
          livePool={livePool}
        />
        <HowItWorks />
        <CharitySection />
      </main>

      <div className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 sm:bottom-6">
        <Link href="/subscribe" className="dh-primary sticky-cta">
          Start making impact
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </div>
  );
}
