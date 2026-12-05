"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

const field =
  "w-full rounded-xl border border-line bg-bg px-4 py-3 text-base outline-none transition-colors placeholder:text-muted/70 focus:border-brand";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error ?? "Une erreur est survenue.");
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(
        err instanceof Error
          ? err.message
          : "Le message n'a pas pu être envoyé. Réessayez ou écrivez-moi sur WhatsApp.",
      );
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-3xl border border-brand bg-soft p-8">
        <h3 className="font-display text-2xl font-bold">Message envoyé</h3>
        <p className="mt-3 leading-relaxed text-muted">
          Merci ! Je lis votre demande et je vous réponds sous 24 h, avec une première idée de la marche à suivre.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 font-semibold text-brand underline underline-offset-4">
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-3xl border border-line bg-surface p-6 md:p-8" noValidate={false}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold">
          Votre nom
          <input name="name" required minLength={2} maxLength={80} autoComplete="name" className={`${field} mt-2 font-normal`} placeholder="Nom et prénom" />
        </label>
        <label className="block text-sm font-semibold">
          Votre email
          <input name="email" type="email" required maxLength={120} autoComplete="email" className={`${field} mt-2 font-normal`} placeholder="vous@exemple.com" />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold">
          Téléphone ou WhatsApp (facultatif)
          <input name="phone" type="tel" maxLength={30} autoComplete="tel" className={`${field} mt-2 font-normal`} placeholder="+229 ..." />
        </label>
        <label className="block text-sm font-semibold">
          Votre besoin
          <select name="project" className={`${field} mt-2 font-normal`} defaultValue="Création de site web">
            <option>Création de site web</option>
            <option>Refonte de site</option>
            <option>Automatisation</option>
            <option>Application sur mesure</option>
            <option>Maintenance</option>
            <option>Je ne sais pas encore</option>
          </select>
        </label>
      </div>
      <label className="block text-sm font-semibold">
        Parlez-moi de votre projet
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={3000}
          rows={5}
          className={`${field} mt-2 resize-y font-normal`}
          placeholder="Votre activité, ce que vous voulez améliorer, vos délais…"
        />
      </label>

      {/* Champ piège anti-spam : invisible pour les humains */}
      <div className="hidden" aria-hidden>
        <label>
          Ne pas remplir
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {status === "error" && (
        <p role="alert" className="rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm font-medium text-red-700 dark:text-red-300">
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-full bg-brand px-6 py-4 font-semibold text-on-brand transition-colors hover:bg-brand-strong disabled:opacity-60"
      >
        {status === "loading" ? "Envoi en cours…" : "Recevoir mon devis gratuit"}
      </button>
      <p className="text-center text-sm text-muted">Réponse sous 24 h. Vos informations ne servent qu'à vous répondre.</p>
    </form>
  );
}
