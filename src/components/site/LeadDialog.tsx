import { useState } from "react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function LeadDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const [sending, setSending] = useState(false);
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-gold/40 bg-popover">
        <DialogHeader>
          <DialogTitle className="font-display text-xl leading-snug">
            Отправьте Ваши контакты для связи и напишите какие условия Вам нужны
          </DialogTitle>
        </DialogHeader>
        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            setSending(true);
            setTimeout(() => {
              setSending(false);
              onOpenChange(false);
              toast.success("Спасибо! Мы свяжемся с вами в ближайшее время.");
            }, 600);
          }}
        >
          <Input required placeholder="Телефон или почта" maxLength={120} />
          <Input required placeholder="Как Вас зовут" maxLength={80} />
          <Textarea placeholder="Опишите пожелания" rows={4} maxLength={1000} />
          <Button type="submit" disabled={sending} className="w-full">
            {sending ? "Отправляем…" : "Отправить"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
