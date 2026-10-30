import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import bg from "@/assets/partners-bg.jpg";
import { Logo } from "@/components/site/Logo";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/partneram")({
  head: () => ({
    meta: [
      { title: "Вход для партнеров — ЭлектроПро" },
      { name: "description", content: "Закрытый кабинет для дизайнеров и партнёров ЭлектроПро." },
      { property: "og:title", content: "Вход для партнеров — ЭлектроПро" },
      { property: "og:description", content: "Партнёрский кабинет со специальными условиями." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="relative grid min-h-screen place-items-center px-6">
      <img src={bg} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="relative w-full max-w-md rounded-lg border border-gold/40 bg-ink/85 p-10 text-gold-bright backdrop-blur">
        <div className="mb-8"><Logo /></div>
        <h1 className="text-2xl font-bold">Вход для партнеров</h1>
        <form className="mt-6 space-y-3" onSubmit={(e) => { e.preventDefault(); toast("Партнёрский кабинет скоро откроется"); }}>
          <Input type="email" required placeholder="Email" className="border-gold/40 bg-transparent" />
          <Input type="password" required placeholder="Пароль" className="border-gold/40 bg-transparent" />
          <Button type="submit" className="w-full bg-gold text-ink hover:bg-gold-bright">Войти</Button>
        </form>
      </div>
    </div>
  );
}
