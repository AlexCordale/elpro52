import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/Logo";
import { Footer } from "@/components/site/Sections";

export const Route = createFileRoute("/rozetki-i-vyklyuchateli")({
  head: () => ({
    meta: [
      { title: "Розетки и выключатели — ЭлектроПро" },
      { name: "description", content: "Дизайнерские розетки и выключатели: рамки из стекла, металла и камня, механизмы премиум-брендов." },
      { property: "og:title", content: "Розетки и выключатели — ЭлектроПро" },
      { property: "og:description", content: "Премиальные электроустановочные изделия для вашего интерьера." },
    ],
  }),
  component: Page,
});

const collections = [
  { name: "Stone", desc: "Рамки из натурального камня", tone: "bg-muted" },
  { name: "Glass", desc: "Закалённое стекло, 12 цветов", tone: "bg-card" },
  { name: "Metal", desc: "Латунь, бронза, нержавеющая сталь", tone: "bg-gold" },
  { name: "Wood", desc: "Дуб и орех ручной обработки", tone: "bg-muted" },
  { name: "Leather", desc: "Кожа с прострочкой", tone: "bg-card" },
  { name: "Smart", desc: "Сенсорные панели умного дома", tone: "bg-ink text-gold-bright" },
];

function Page() {
  return (
    <PageShell>
      <main className="mx-auto max-w-7xl px-6">
        <h1 className="text-4xl font-black md:text-6xl">Розетки и выключатели</h1>
        <p className="mt-4 max-w-2xl text-lg">Соберите свою комбинацию: материал рамки, цвет механизма и функции — от классической клавиши до сенсора умного дома.</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((c) => (
            <article key={c.name} className={`rounded-lg border border-ink/20 p-8 shadow-card ${c.tone}`}>
              <div className="mb-10 grid h-24 w-24 place-items-center rounded-md border-2 border-current"><div className="h-10 w-6 rounded-sm border-2 border-current" /></div>
              <h2 className="text-2xl font-bold">{c.name}</h2>
              <p className="mt-1 opacity-80">{c.desc}</p>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </PageShell>
  );
}
