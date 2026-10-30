import { createFileRoute } from "@tanstack/react-router";
import { Hero, Wire } from "@/components/site/Hero";
import { About, Tiles, Stats, Journey, Reviews, Faq, Works, Footer } from "@/components/site/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ЭлектроПро — дизайнерский свет, электрика и умный дом" },
      { name: "description", content: "Подбор электроустановочных изделий, дизайнерского света и умного дома. Аудит проекта, монтаж и наладка." },
      { property: "og:title", content: "ЭлектроПро — реализуй свои идеи" },
      { property: "og:description", content: "Свет, электрика и автоматизация для частных клиентов и дизайнеров." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="space-y-12 pb-4">
      <div>
        <Hero />
        <Wire />
      </div>
      <div className="px-6"><About /></div>
      <Tiles />
      <Stats />
      <Journey />
      <Reviews />
      <Faq />
      <Works />
      <Footer />
    </div>
  );
}
