import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/Logo";
import { Footer } from "@/components/site/Sections";
import roomLit from "@/assets/room-lit.jpg";
import interior from "@/assets/interior.jpg";
import partners from "@/assets/partners-bg.jpg";

export const Route = createFileRoute("/dizajnerskij-svet")({
  head: () => ({
    meta: [
      { title: "Дизайнерский свет — ЭлектроПро" },
      { name: "description", content: "Архитектурное и декоративное освещение: люстры, трековые системы, линейный свет и управление сценами." },
      { property: "og:title", content: "Дизайнерский свет — ЭлектроПро" },
      { property: "og:description", content: "Светодизайн и поставка светильников для премиальных интерьеров." },
    ],
  }),
  component: Page,
});

const cats = [
  { t: "Декоративные люстры", img: roomLit },
  { t: "Подвесные светильники", img: interior },
  { t: "Линейный и скрытый свет", img: partners },
];

function Page() {
  return (
    <PageShell>
      <main className="mx-auto max-w-7xl space-y-16 px-6">
        <section className="relative overflow-hidden rounded-lg">
          <img src={roomLit} alt="Дизайнерское освещение" className="h-[60vh] w-full object-cover" />
          <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/90 to-transparent p-10">
            <div className="text-gold-bright">
              <h1 className="text-4xl font-black md:text-6xl">Дизайнерский свет</h1>
              <p className="mt-3 max-w-xl text-lg">Свет — главный материал интерьера. Мы проектируем сценарии и подбираем светильники.</p>
            </div>
          </div>
        </section>
        <section className="grid gap-6 md:grid-cols-3">
          {cats.map((c) => (
            <article key={c.t} className="group overflow-hidden rounded-lg bg-ink text-gold-bright shadow-card">
              <img src={c.img} alt={c.t} loading="lazy" className="aspect-square w-full object-cover transition duration-700 group-hover:scale-105" />
              <h2 className="p-6 text-xl font-bold">{c.t}</h2>
            </article>
          ))}
        </section>
        <section className="grid gap-8 md:grid-cols-3">
          {["Светорасчёт и концепция", "Подбор и поставка", "Монтаж и сцены управления"].map((s, i) => (
            <div key={s} className="border-t-2 border-ink pt-4"><span className="font-display text-4xl font-black">0{i + 1}</span><p className="mt-2 text-lg font-semibold">{s}</p></div>
          ))}
        </section>
      </main>
      <Footer />
    </PageShell>
  );
}
