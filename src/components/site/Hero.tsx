import { useState } from "react";
import roomEmpty from "@/assets/room-empty.jpg";
import roomLit from "@/assets/room-lit.jpg";
import { Logo } from "./Logo";

export function Hero() {
  const [on, setOn] = useState(true);
  return (
    <header className="interior-hero relative mx-auto grid max-w-7xl items-center gap-10 px-6 pt-10 pb-4">
      <div className="hero-brand">
        <Logo size="lg" />
        <p className="mt-4 max-w-md text-sm uppercase tracking-[0.3em] text-muted-foreground">
          Электротехника · Свет · Умный дом
        </p>
      </div>

      <div className="hero-control flex flex-col items-center gap-5">
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label={on ? "Выключить свет" : "Включить свет"}
          onClick={() => setOn((v) => !v)}
          className="hero-switch"
        >
          <span className="hero-switch-face" aria-hidden="true">
            <span className="hero-switch-inset">
              <span className="hero-switch-knob" />
            </span>
          </span>
        </button>
        <span className="font-display text-sm font-semibold">Реализуй свои идеи!</span>
      </div>

      <div
        className="hero-room group relative aspect-[10/7] w-full overflow-hidden rounded-lg shadow-card [perspective:1200px]"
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
        {!on && (
          <span className="absolute bottom-3 left-3 rounded-sm bg-ink/80 px-2 py-1 text-xs text-gold-bright">
            Нажмите выключатель
          </span>
        )}
        <button
          type="button"
          aria-label={on ? "Выключить свет в комнате" : "Включить свет в комнате"}
          onClick={() => setOn((v) => !v)}
          className="absolute inset-0 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-gold-bright"
        />
      </div>
    </header>
  );
}

export function Wire() {
  const d = "M0,40 C200,0 380,10 560,40 S900,90 1200,50";
  return (
    <svg viewBox="0 0 1200 90" preserveAspectRatio="none" className="block h-16 w-full" aria-hidden>
      <path d={d} fill="none" stroke="var(--foreground)" strokeWidth="2" opacity=".65" />
      <path d={d} fill="none" stroke="var(--foreground)" strokeWidth="1" transform="translate(0,6)" opacity=".25" />
      <path d={d} fill="none" stroke="var(--gold-bright)" strokeWidth="3" className="wire-current" />
    </svg>
  );
}
