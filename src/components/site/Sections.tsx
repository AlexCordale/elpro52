import { useState, useEffect, useCallback } from "react";
import { Link } from "@tanstack/react-router";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Mail, Send, MessageCircle, Phone, Star } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { LeadDialog } from "./LeadDialog";
import interior from "@/assets/interior.jpg";
import roomLit from "@/assets/room-lit.jpg";
import partners from "@/assets/partners-bg.jpg";

export function About() {
  return (
    <section className="interior-panel mx-auto grid max-w-7xl overflow-hidden rounded-lg bg-card shadow-card md:grid-cols-2">
      <div className="flex flex-col justify-center gap-6 p-8 md:p-14">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">О компании</p>
        <h2 className="text-3xl font-bold md:text-4xl">Есть идея дизайна? Расскажите нам — мы её воплотим.</h2>
        <p className="leading-relaxed">
          ЭлектроПро — инженерная компания Сергея Чечика. Мы подбираем электроустановочные изделия, дизайнерский свет,
          системы автоматизации и умного дома для частных клиентов и дизайнеров интерьера.
        </p>
        <p className="leading-relaxed">
          Проводим аудит проекта на совместимость и реализуемость, собираем распределительные шкафы, прокладываем
          кабельные трассы и монтируем проданное оборудование. Вы получаете интерьер, где всё красиво и удобно.
        </p>
      </div>
      <img src={interior} alt="Интерьер с дизайнерским светом" width={1024} height={1280} loading="lazy" className="h-full max-h-[640px] w-full object-cover" />
    </section>
  );
}

const tiles = [
  { title: "Розетки и выключатели", to: "/rozetki-i-vyklyuchateli" },
  { title: "Дизайнерский свет", to: "/dizajnerskij-svet" },
  { title: "Конфигуратор", to: "/konfigurator" },
  { title: "Вход для партнеров", to: "/partneram" },
] as const;

const socials = [
  { label: "ВКонтакте", href: "https://vk.com", icon: <span className="text-xs font-black">VK</span> },
  { label: "Макс", href: "https://max.ru", icon: <MessageCircle className="h-4 w-4" /> },
  { label: "Telegram", href: "https://t.me", icon: <Send className="h-4 w-4" /> },
  { label: "Почта", href: "mailto:info@electropro.ru", icon: <Mail className="h-4 w-4" /> },
];

const tileCls = "lamp-tile flex min-h-32 items-center justify-center rounded-lg p-4 text-center font-display text-sm font-semibold";

export function Tiles() {
  const [open, setOpen] = useState(false);
  return (
    <section className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-6 md:grid-cols-3 lg:grid-cols-6">
      {tiles.map((t) => (
        <Link key={t.to} to={t.to} className={tileCls}>
          <span className="relative">{t.title}</span>
        </Link>
      ))}
      <button type="button" onClick={() => setOpen(true)} className={tileCls}>
        <span className="relative">Хочу получить лучшие условия</span>
      </button>
      <div className={`${tileCls} grid grid-cols-2 place-items-center gap-2`}>
        {socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}
            className="relative grid h-11 w-11 place-items-center rounded-full border border-current transition hover:scale-110">
            {s.icon}
          </a>
        ))}
      </div>
      <LeadDialog open={open} onOpenChange={setOpen} />
    </section>
  );
}

export function Stats() {
  const items = [
    ["10", "лет опыта в электротехнической сфере"],
    ["35", "дизайнеров-профессионалов готовы помочь воплотить Ваши идеи"],
    ["15", "проверенных брендов для любых экспериментов"],
  ];
  return (
    <section className="mx-auto grid max-w-7xl px-6 md:grid-cols-3 md:divide-x md:divide-ink/40">
      {items.map(([n, t]) => (
        <div key={n} className="px-8 py-8 text-center">
          <div className="font-display text-6xl font-black">{n}</div>
          <p className="mx-auto mt-2 max-w-xs">{t}</p>
        </div>
      ))}
    </section>
  );
}

const steps = [
  "Заявка",
  "Получение детального предложения",
  "Услуги профессионального дизайнера, если нужно",
  "Согласование условий или выезд специалиста",
  "Подтверждение и договор",
  "Поставка и прозрачное отслеживание грузов",
  "Монтаж при необходимости, наладка",
];

export function Journey() {
  return (
    <Panel title="Ваш путь к получению интерьера">
      <ol className="relative grid gap-6 md:grid-cols-7">
        <div className="absolute left-0 right-0 top-6 hidden h-px bg-gold/50 md:block" />
        {steps.map((s, i) => (
          <li key={s} className="relative flex gap-4 md:flex-col md:items-center md:text-center">
            <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold bg-ink font-display text-gold-bright">
              {i + 1}
            </span>
            <span className="text-sm">{s}</span>
          </li>
        ))}
      </ol>
    </Panel>
  );
}

type Review = { name: string; source: "Яндекс Карты" | "ВКонтакте"; rating: number; text: string; date: string };
// Заглушка: позже здесь будет загрузка с адресов Яндекс.Карт и ВКонтакте.
async function fetchReviews(): Promise<Review[]> {
  return [
    { name: "Анна К.", source: "Яндекс Карты", rating: 5, date: "сентябрь 2026", text: "Подобрали свет для всей квартиры, помогли с умным домом. Монтаж аккуратный, всё работает идеально." },
    { name: "Дмитрий", source: "ВКонтакте", rating: 5, date: "август 2026", text: "Сергей лично проверил проект дизайнера и нашёл ошибки до начала ремонта. Сэкономили кучу денег." },
    { name: "Мария Л., дизайнер", source: "Яндекс Карты", rating: 5, date: "июль 2026", text: "Работаю с ЭлектроПро по всем объектам: быстро считают, честные сроки поставки." },
  ];
}

export function Reviews() {
  const [list, setList] = useState<Review[]>([]);
  const [filter, setFilter] = useState<"Все" | Review["source"]>("Все");
  useEffect(() => { fetchReviews().then(setList); }, []);
  const shown = list.filter((r) => filter === "Все" || r.source === filter);
  return (
    <Panel title="О нас говорят">
      <div className="mb-6 flex gap-2">
        {(["Все", "Яндекс Карты", "ВКонтакте"] as const).map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className={`rounded-full border border-gold/50 px-4 py-1 text-xs transition ${filter === f ? "bg-gold text-ink" : "hover:bg-gold/20"}`}>
            {f}
          </button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {shown.map((r) => (
          <article key={r.name} className="rounded-lg border border-gold/30 p-5">
            <div className="flex text-gold-bright">{Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
            <p className="mt-3 text-sm leading-relaxed">«{r.text}»</p>
            <p className="mt-4 text-xs opacity-70">{r.name} · {r.source} · {r.date}</p>
          </article>
        ))}
      </div>
    </Panel>
  );
}

const faq: [string, string][] = [
  ["Как быстро вы подготовите предложение?", "Обычно в течение 1–2 рабочих дней после получения проекта или списка пожеланий."],
  ["Работаете ли вы с дизайнерами?", "Да, у нас есть партнёрская программа со специальными условиями и закрытым кабинетом."],
  ["Можно ли купить оборудование без монтажа?", "Конечно. Монтаж и наладка — опциональные услуги, их можно заказать отдельно."],
  ["Какая гарантия на продукцию и работы?", "Действует официальная гарантия производителя, на монтажные работы — от 2 лет."],
  ["Доставляете ли вы в регионы?", "Да, отправляем транспортными компаниями по всей России с отслеживанием груза."],
];

export function Faq() {
  return (
    <Panel title="FAQ">
      <Accordion type="single" collapsible>
        {faq.map(([q, a]) => (
          <AccordionItem key={q} value={q} className="border-gold/25">
            <AccordionTrigger className="text-left">{q}</AccordionTrigger>
            <AccordionContent className="opacity-80">{a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Panel>
  );
}

const works = [roomLit, interior, partners, roomLit, interior, partners, roomLit];

export function Works() {
  const [ref, api] = useEmblaCarousel({ loop: true, align: "start" });
  const prev = useCallback(() => api?.scrollPrev(), [api]);
  const next = useCallback(() => api?.scrollNext(), [api]);
  return (
    <Panel title="Наши работы">
      <div className="relative">
        <div ref={ref} className="overflow-hidden">
          <div className="flex">
            {works.map((src, i) => (
              <div key={i} className="min-w-0 shrink-0 grow-0 basis-full pr-4 sm:basis-1/2 lg:basis-1/3">
                <img src={src} alt={`Работа ${i + 1}`} loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />
              </div>
            ))}
          </div>
        </div>
        <div className="mt-4 flex justify-end gap-2">
          <button onClick={prev} aria-label="Назад" className="grid h-10 w-10 place-items-center rounded-full border border-gold/60 hover:bg-gold hover:text-ink"><ChevronLeft className="h-5 w-5" /></button>
          <button onClick={next} aria-label="Вперёд" className="grid h-10 w-10 place-items-center rounded-full border border-gold/60 hover:bg-gold hover:text-ink"><ChevronRight className="h-5 w-5" /></button>
        </div>
      </div>
      <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-gold/25 pt-8 md:flex-row">
        <p className="font-display text-lg md:text-xl">Все ещё сомневаетесь? — Звоните, приедем и всё расскажем!</p>
        <a href="tel:+70000000000" className="flex items-center gap-2 rounded-full bg-gold px-8 py-4 font-semibold text-ink shadow-glow transition hover:scale-105">
          <Phone className="h-4 w-4" /> Позвонить
        </a>
      </div>
    </Panel>
  );
}

export function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-6">
      <div className="interior-panel rounded-lg bg-card p-8 text-secondary-foreground shadow-card md:p-12">
        <h2 className="mb-8 text-2xl font-bold text-gold-bright md:text-3xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto mt-12 max-w-7xl border-t border-ink/30 px-6 py-10">
      <div className="flex flex-col justify-between gap-6 md:flex-row">
        <div>
          <p className="font-display text-xl font-black">ЭлектроПро</p>
          <p className="mt-1 text-sm text-muted-foreground">Электротехника, свет и умный дом под ключ</p>
        </div>
        <nav className="flex flex-wrap gap-6 text-sm">
          {tiles.map((t) => <Link key={t.to} to={t.to} className="hover:underline">{t.title}</Link>)}
          <a href="mailto:info@electropro.ru" className="hover:underline">info@electropro.ru</a>
        </nav>
      </div>
      <p className="mt-8 text-xs text-muted-foreground">© {new Date().getFullYear()} ЭлектроПро. Все права защищены.</p>
    </footer>
  );
}
