import { useState } from "react";
import roomEmpty from "@/assets/room-empty.jpg";
import roomLit from "@/assets/room-lit.jpg";
import { Logo } from "./Logo";

export function Hero() {
  const [on, setOn] = useState(false);
  return (
    <header className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 pt-10 pb-4 md:grid-cols-[1fr_auto_minmax(0,1.1fr)]">
      <div>
        <Logo size="lg" />
        <p className="mt-4 max-w-md text-sm uppercase tracking-[0.3em] text-muted-foreground">
          Электротехника · Свет · Умный дом
        </p>
      </div>

      <div className="flex flex-col items-center gap-3">
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label="Включить свет"
          onClick={() => setOn((v) => !v)}
          className={`relative h-20 w-14 rounded-md border border-ink/40 bg-card shadow-card transition ${on ? "shadow-glow" : ""}`}
        >
          <span
            className={`absolute left-1/2 h-8 w-8 -translate-x-1/2 rounded-sm bg-ink transition-all duration-300 ${on ? "top-2" : "top-10"}`}
          />
        </button>
        <span className="font-display text-sm font-semibold">Реализуй свои идеи!</span>
      </div>

      <div
        className="group relative aspect-[10/7] overflow-hidden rounded-lg border border-ink/30 shadow-card [perspective:1200px]"
        onClick={() => setOn((v) => !v)}
      >
        <div className="absolute inset-0 transition-transform duration-[1500ms] [transform:rotateY(-6deg)_scale(1.08)] group-hover:[transform:rotateY(0deg)_scale(1.04)]">
          <img src={roomEmpty} alt="Пустая комната после стройки" width={1280} height={896} className="absolute inset-0 h-full w-full object-cover" />
          <img
            src={roomLit}
            alt="Комната с дизайнерским светом и умным домом"
            width={1280}
            height={896}
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1400ms] ${on ? "opacity-100 [filter:brightness(1)]" : "opacity-0 [filter:brightness(2)]"}`}
          />
        </div>
        <span className="absolute bottom-3 left-3 rounded-sm bg-ink/80 px-2 py-1 text-xs text-gold-bright">
          {on ? "Свет включён" : "Нажмите выключатель"}
        </span>
      </div>
    </header>
  );
}

export function Wire() {
  const d = "M0,40 C200,0 380,10 560,40 S900,90 1200,50";
  return (
    <svg viewBox="0 0 1200 90" preserveAspectRatio="none" className="block h-16 w-full" aria-hidden>
      <path d={d} fill="none" stroke="var(--ink)" strokeWidth="2" />
      <path d={d} fill="none" stroke="var(--ink)" strokeWidth="1" transform="translate(0,6)" opacity=".5" />
      <path d={d} fill="none" stroke="var(--gold-bright)" strokeWidth="3" className="wire-current" />
    </svg>
  );
}
