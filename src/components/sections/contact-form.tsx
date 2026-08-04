"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { site, waLink } from "@/content/site";

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [touched, setTouched] = useState(false);

  const isValid = name.trim().length > 1 && message.trim().length > 3;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!isValid) return;

    const text = [
      `Olá! Meu nome é ${name}.`,
      phone ? `Meu telefone: ${phone}.` : null,
      message,
    ]
      .filter(Boolean)
      .join(" ");

    window.open(waLink(site.whatsapp.reservas.number, text), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-stone-800">
          Nome
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={touched && name.trim().length <= 1}
          className="h-12 w-full rounded-lg border border-stone-300 bg-stone-50 px-4 text-sm text-stone-900 outline-none transition-colors focus:border-brand-600"
          placeholder="Como podemos te chamar?"
        />
        {touched && name.trim().length <= 1 ? (
          <p className="mt-1.5 text-xs text-danger-700">Conte seu nome para a gente.</p>
        ) : null}
      </div>

      <div>
        <label htmlFor="contact-phone" className="mb-1.5 block text-sm font-medium text-stone-800">
          Telefone <span className="font-normal text-stone-600">(opcional)</span>
        </label>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="h-12 w-full rounded-lg border border-stone-300 bg-stone-50 px-4 text-sm text-stone-900 outline-none transition-colors focus:border-brand-600"
          placeholder="(31) 9 9999-9999"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-stone-800">
          Mensagem
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={touched && message.trim().length <= 3}
          className="w-full resize-none rounded-lg border border-stone-300 bg-stone-50 px-4 py-3 text-sm text-stone-900 outline-none transition-colors focus:border-brand-600"
          placeholder="Gostaria de saber sobre disponibilidade para o fim de semana de..."
        />
        {touched && message.trim().length <= 3 ? (
          <p className="mt-1.5 text-xs text-danger-700">Escreva sua mensagem para prosseguirmos.</p>
        ) : null}
      </div>

      <Button type="submit" size="lg" className="w-full sm:w-auto">
        Enviar pelo WhatsApp
      </Button>
      <p className="text-xs text-stone-600">
        Ao enviar, abriremos o WhatsApp com sua mensagem pronta para o nosso time de reservas.
      </p>
    </form>
  );
}
