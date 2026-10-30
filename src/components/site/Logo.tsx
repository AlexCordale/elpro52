import { Link } from "@tanstack/react-router";

export function Logo({ size = "sm" }: { size?: "sm" | "lg" }) {
  return (
    <Link to="/" className={`font-display font-black leading-none tracking-tight ${size === "lg" ? "text-5xl md:text-7xl" : "text-2xl"}`}>
      Электро<span className="relative">Про<span className="absolute -right-3 -top-1 text-[0.4em]">⚡</span></span>
    </Link>
  );
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Logo />
        <Link to="/" className="text-sm font-semibold underline-offset-4 hover:underline">← На главную</Link>
      </nav>
      {children}
    </div>
  );
}
