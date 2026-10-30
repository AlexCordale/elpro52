import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell } from "@/components/site/Logo";
import { Footer } from "@/components/site/Sections";

export const Route = createFileRoute("/konfigurator")({
  head: () => ({
    meta: [
      { title: "Конфигуратор розеток и выключателей — ЭлектроПро" },
      { name: "description", content: "Соберите рамку, механизмы и цвет онлайн и отправьте конфигурацию на расчёт." },
      { property: "og:title", content: "Конфигуратор — ЭлектроПро" },
      { property: "og:description", content: "Онлайн-конструктор электроустановочных изделий." },
    ],
  }),
  component: Page,
});

const frames = [
  { n: "Стекло чёрное", c: "oklch(0.15 0 0)" },
  { n: "Латунь", c: "oklch(0.75 0.12 80)" },
  { n: "Белый камень", c: "oklch(0.95 0.01 90)" },
  { n: "Орех", c: "oklch(0.4 0.06 50)" },
];
const mechs = ["Выключатель", "Розетка", "Диммер", "USB", "Сенсор"];

function Page() {
  const [frame, setFrame] = useState(frames[0]!);
  const [posts, setPosts] = useState(2);
  const [items, setItems] = useState<string[]>(["Выключатель", "Розетка"]);
  const setSlot = (i: number, v: string) => setItems((a) => { const b = [...a]; b[i] = v; return b; });
  return (
    <PageShell>
      <main className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-2">
        <div className="grid min-h-[420px] place-items-center rounded-lg bg-card p-10 shadow-card">
          <div className="flex gap-3 rounded-xl p-4 shadow-card transition-colors" style={{ background: frame.c }}>
            {Array.from({ length: posts }).map((_, i) => (
              <div key={i} className="grid h-24 w-24 place-items-center rounded-md bg-background/90 text-center text-[10px] font-semibold">
                {items[i] ?? "Выключатель"}
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-8">
          <h1 className="text-4xl font-black">Конфигуратор</h1>
          <div>
            <p className="mb-3 font-semibold">1. Рамка</p>
            <div className="flex flex-wrap gap-2">
              {frames.map((f) => (
                <button key={f.n} onClick={() => setFrame(f)} className={`rounded-full border px-4 py-2 text-sm ${frame.n === f.n ? "border-ink bg-ink text-gold-bright" : "border-ink/30"}`}>{f.n}</button>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-3 font-semibold">2. Количество постов</p>
            <div className="flex gap-2">
              {[1, 2, 3, 4].map((n) => (
                <button key={n} onClick={() => setPosts(n)} className={`h-10 w-10 rounded-full border ${posts === n ? "border-ink bg-ink text-gold-bright" : "border-ink/30"}`}>{n}</button>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-3 font-semibold">3. Механизмы</p>
            <div className="space-y-2">
              {Array.from({ length: posts }).map((_, i) => (
                <select key={i} value={items[i] ?? "Выключатель"} onChange={(e) => setSlot(i, e.target.value)} className="w-full rounded-md border border-ink/30 bg-card px-3 py-2">
                  {mechs.map((m) => <option key={m}>{m}</option>)}
                </select>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </PageShell>
  );
}
