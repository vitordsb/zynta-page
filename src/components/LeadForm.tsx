"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { whatsappLink } from "@/lib/contact";

export default function LeadForm() {
  const [form, setForm] = useState({ name: "", phone: "", brand: "", goal: "" });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const message = `Olá, Zynta! Sou *${form.name}*, da marca *${form.brand}*.

Telefone: ${form.phone}

Objetivo: ${form.goal}`;
    window.open(whatsappLink(message), "_blank", "noopener");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="card flex flex-col gap-4 border-cream/10 bg-navy-900/60 p-7 md:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Seu nome"
          value={form.name}
          onChange={(v) => setForm({ ...form, name: v })}
          required
        />
        <Field
          label="WhatsApp"
          type="tel"
          value={form.phone}
          onChange={(v) => setForm({ ...form, phone: v })}
          required
          placeholder="(11) 99999-9999"
        />
      </div>
      <Field
        label="Sua marca"
        value={form.brand}
        onChange={(v) => setForm({ ...form, brand: v })}
        required
      />
      <Field
        label="O que você precisa resolver?"
        value={form.goal}
        onChange={(v) => setForm({ ...form, goal: v })}
        textarea
      />
      <button type="submit" className="btn-primary mt-2 text-base">
        Enviar para o WhatsApp
        <ArrowRight className="h-4 w-4" />
      </button>
      <p className="text-xs text-cream/45">
        Ao enviar, você abre uma conversa direta com nosso time no WhatsApp.
      </p>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
  placeholder,
  textarea,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  placeholder?: string;
  textarea?: boolean;
}) {
  const common =
    "w-full rounded-xl border border-cream/15 bg-navy-900 px-4 py-3 text-sm text-cream placeholder:text-cream/30 outline-none transition focus:border-gold";
  return (
    <label className="flex flex-col gap-2">
      <span className="text-xs font-medium text-cream/60">{label}</span>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          placeholder={placeholder}
          rows={3}
          className={common}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          placeholder={placeholder}
          className={common}
        />
      )}
    </label>
  );
}
