"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { site, waLink } from "@/content/site";

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function formatPtBr(iso: string) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

export function BookingWidget() {
  const [checkin, setCheckin] = useState(todayIso());
  const [checkout, setCheckout] = useState("");
  const [guests, setGuests] = useState(2);

  const whatsappHref = useMemo(() => {
    const parts = [
      "Olá! Gostaria de consultar disponibilidade de hospedagem.",
      checkin ? `Check-in: ${formatPtBr(checkin)}.` : null,
      checkout ? `Check-out: ${formatPtBr(checkout)}.` : null,
      `Hóspedes: ${guests}.`,
    ]
      .filter(Boolean)
      .join(" ");
    return waLink(site.whatsapp.reservas.number, parts);
  }, [checkin, checkout, guests]);

  return (
    <div className="rounded-3xl bg-white p-6 shadow-elevated md:p-8">
      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="checkin" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-stone-600">
            Check-in
          </label>
          <input
            id="checkin"
            type="date"
            value={checkin}
            min={todayIso()}
            onChange={(e) => setCheckin(e.target.value)}
            className="h-12 w-full rounded-lg border border-stone-300 bg-stone-50 px-3 text-sm text-stone-900 outline-none focus:border-brand-600"
          />
        </div>
        <div>
          <label htmlFor="checkout" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-stone-600">
            Check-out
          </label>
          <input
            id="checkout"
            type="date"
            value={checkout}
            min={checkin || todayIso()}
            onChange={(e) => setCheckout(e.target.value)}
            className="h-12 w-full rounded-lg border border-stone-300 bg-stone-50 px-3 text-sm text-stone-900 outline-none focus:border-brand-600"
          />
        </div>
        <div>
          <label htmlFor="guests" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-stone-600">
            Hóspedes
          </label>
          <input
            id="guests"
            type="number"
            min={1}
            max={12}
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="h-12 w-full rounded-lg border border-stone-300 bg-stone-50 px-3 text-sm text-stone-900 outline-none focus:border-brand-600"
          />
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <Button href={whatsappHref} external size="lg" className="flex-1">
          Consultar pelo WhatsApp
        </Button>
        <Button href={site.bookingEngineUrl} external variant="secondary" size="lg" className="flex-1">
          Reservar no sistema oficial
        </Button>
      </div>
      <p className="mt-4 text-xs text-stone-600">
        O sistema oficial de reservas abre em uma nova aba — selecione as mesmas datas por lá para concluir sua reserva com segurança.
      </p>
    </div>
  );
}
