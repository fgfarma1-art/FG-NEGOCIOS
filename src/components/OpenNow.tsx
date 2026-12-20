"use client";
import { useEffect, useState } from "react";
import { STORE } from "@/lib/config";

const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const toMin = (t: string) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };

function status() {
  // Hora de São Paulo, independente do fuso do visitante
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = DAYS.findIndex((d) => ({ Sun: "Su", Mon: "Mo", Tue: "Tu", Wed: "We", Thu: "Th", Fri: "Fr", Sat: "Sa" } as Record<string, string>)[get("weekday")] === d);
  const now = (Number(get("hour")) % 24) * 60 + Number(get("minute"));
  const today = STORE.hours.find((h) => h.days.includes(DAYS[day]));
  if (today && now >= toMin(today.opens) && now < toMin(today.closes)) return { open: true, text: `Aberto agora · fecha às ${today.closes.replace(":00", "h")}` };
  if (today && now < toMin(today.opens)) return { open: false, text: `Fechado · abre hoje às ${today.opens.replace(":00", "h")}` };
  for (let i = 1; i <= 7; i++) {
    const h = STORE.hours.find((x) => x.days.includes(DAYS[(day + i) % 7]));
    if (h) return { open: false, text: `Fechado · abre ${i === 1 ? "amanhã" : "em breve"} às ${h.opens.replace(":00", "h")}` };
  }
  return { open: false, text: "Fechado" };
}

export default function OpenNow({ className = "" }: { className?: string }) {
  const [s, setS] = useState<ReturnType<typeof status> | null>(null);
  useEffect(() => { setS(status()); const t = setInterval(() => setS(status()), 60_000); return () => clearInterval(t); }, []);
  return (
    <span className={`opennow ${s ? (s.open ? "is-open" : "is-closed") : ""} ${className}`} aria-live="polite">
      {s ? <><i aria-hidden="true" />{s.text}</> : "\u00a0"}
    </span>
  );
}
