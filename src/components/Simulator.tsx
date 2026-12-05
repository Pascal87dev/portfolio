"use client";

import { useMemo, useState } from "react";
import { Check } from "lucide-react";
import { estimate, fmt, included, type Answers } from "@/data/pricing";

const LANGS = ["Anglais", "Espagnol", "Portugais", "Arabe", "Allemand", "Chinois"];
type StepId = "mode" | "kind" | "pages" | "multi" | "langs" | "hosting" | "domain" | "result";

const optionCls = (active: boolean) =>
  `rounded-2xl border p-5 text-left transition-colors ${active ? "border-brand bg-soft" : "border-line bg-surface hover:border-brand"}`;

function Choice({ title, text, active, onClick }: { title: string; text?: string; active?: boolean; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={!!active} className={optionCls(!!active)}>
      <span className="block font-display text-lg font-bold">{title}</span>
      {text && <span className="mt-1 block text-sm text-muted">{text}</span>}
    </button>
  );
}

export default function Simulator() {
  const [a, setA] = useState<Partial<Answers>>({ languages: [] });
  const [multi, setMulti] = useState<boolean | null>(null);
  const [custom, setCustom] = useState("");
  const [step, setStep] = useState<StepId>("mode");
  const [contact, setContact] = useState({ name: "", email: "", phone: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [error, setError] = useState("");

  const order: StepId[] = useMemo(
    () => ["mode", "kind", "pages", "multi", ...(multi ? (["langs"] as StepId[]) : []), "hosting", "domain", "result"],
    [multi],
  );
  const idx = order.indexOf(step);
  const go = (s?: StepId) => setStep(s ?? order[idx + 1]);
  const pick = (patch: Partial<Answers>) => { setA((p) => ({ ...p, ...patch })); setTimeout(() => go(), 120); };

  const full = a as Answers;
  const result = step === "result" ? estimate(full) : null;
  const labels = { mode: a.mode === "refonte" ? "Refonte" : "Création", kind: { vitrine: "Site vitrine", ecommerce: "Boutique en ligne", app: "Application web" }[a.kind ?? "vitrine"] };

  async function send(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading"); setError("");
    const message = `Demande via le simulateur de prix.\nProjet : ${labels.mode}, ${labels.kind}\nPages : ${a.pages}\nLangues en plus : ${a.languages?.join(", ") || "aucune"}\nHébergement : ${a.hosting}\nDomaine : ${a.domain}\nEstimation affichée : ${result ? (result.isFrom ? "dès " : "") + fmt(result.total) : ""}`;
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...contact, project: "Simulateur de prix", message }) });
      const j = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(j.error ?? "Une erreur est survenue.");
      setStatus("ok");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Envoi impossible. Écrivez-moi sur WhatsApp.");
    }
  }

  const field = "mt-2 w-full rounded-xl border border-line bg-bg px-4 py-3 text-base font-normal outline-none focus:border-brand";
  const progress = Math.round((idx / (order.length - 1)) * 100);

  return (
    <div className="rounded-3xl border border-line bg-bg p-6 md:p-10">
      <div className="mb-8 h-1.5 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} aria-label="Progression du simulateur">
        <div className="h-full bg-brand transition-all" style={{ width: `${progress}%` }} />
      </div>

      {step === "mode" && (
        <div>
          <h3 className="font-display text-2xl font-bold">Quel est votre projet ?</h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Choice title="Une création" text="Je n'ai pas encore de site" active={a.mode === "creation"} onClick={() => pick({ mode: "creation" })} />
            <Choice title="Une refonte" text="J'ai un site que je veux refaire" active={a.mode === "refonte"} onClick={() => pick({ mode: "refonte" })} />
          </div>
        </div>
      )}

      {step === "kind" && (
        <div>
          <h3 className="font-display text-2xl font-bold">Quel type de site ?</h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <Choice title="Site vitrine" text="Présenter mon activité et recevoir des demandes" active={a.kind === "vitrine"} onClick={() => pick({ kind: "vitrine" })} />
            <Choice title="Boutique en ligne" text="Vendre mes produits avec paiement" active={a.kind === "ecommerce"} onClick={() => pick({ kind: "ecommerce" })} />
            <Choice title="Application web" text="Espace client, réservation, outil sur mesure" active={a.kind === "app"} onClick={() => pick({ kind: "app" })} />
          </div>
        </div>
      )}

      {step === "pages" && (
        <div>
          <h3 className="font-display text-2xl font-bold">Combien de pages ?</h3>
          <p className="mt-1 text-muted">Les pages légales sont offertes.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <Choice title="1 page" text="Tout sur une seule page" active={a.pages === 1} onClick={() => pick({ pages: 1 })} />
            <Choice title="5 pages" text="Accueil, services, à propos, réalisations, contact" active={a.pages === 5} onClick={() => pick({ pages: 5 })} />
            <Choice title="10 pages" text="Pour travailler votre visibilité locale" active={a.pages === 10} onClick={() => pick({ pages: 10 })} />
          </div>
          <div className="mt-6 flex items-end gap-3">
            <label className="block text-sm font-semibold">Ou un nombre précis
              <input type="number" min={1} max={100} value={custom} onChange={(e) => setCustom(e.target.value)} className={`${field} w-40`} />
            </label>
            <button type="button" disabled={!(Number(custom) >= 1)} onClick={() => pick({ pages: Math.min(100, Number(custom)) })} className="rounded-full bg-brand px-6 py-3 font-semibold text-on-brand disabled:opacity-50">Valider</button>
          </div>
        </div>
      )}

      {step === "multi" && (
        <div>
          <h3 className="font-display text-2xl font-bold">Le site doit-il exister dans une autre langue que le français ?</h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Choice title="Non" text="Français uniquement" active={multi === false} onClick={() => { setMulti(false); pick({ languages: [] }); }} />
            <Choice title="Oui" text="Je choisis les langues" active={multi === true} onClick={() => { setMulti(true); setTimeout(() => setStep("langs"), 120); }} />
          </div>
        </div>
      )}

      {step === "langs" && (
        <div>
          <h3 className="font-display text-2xl font-bold">Quelles langues en plus du français ?</h3>
          <div className="mt-6 flex flex-wrap gap-3">
            {LANGS.map((l) => {
              const on = a.languages?.includes(l);
              return (
                <button key={l} type="button" aria-pressed={!!on} onClick={() => setA((p) => ({ ...p, languages: on ? p.languages!.filter((x) => x !== l) : [...(p.languages ?? []), l] }))} className={`rounded-full border px-5 py-2.5 font-semibold ${on ? "border-brand bg-brand text-on-brand" : "border-line bg-surface"}`}>{l}</button>
              );
            })}
          </div>
          <button type="button" onClick={() => go()} disabled={!a.languages?.length} className="mt-8 rounded-full bg-brand px-7 py-3 font-semibold text-on-brand disabled:opacity-50">Continuer</button>
        </div>
      )}

      {(step === "hosting" || step === "domain") && (
        <div>
          <h3 className="font-display text-2xl font-bold">{step === "hosting" ? "Avez-vous déjà un hébergement ?" : "Avez-vous déjà un nom de domaine ?"}</h3>
          <p className="mt-1 text-muted">{step === "hosting" ? "C'est l'espace qui garde votre site en ligne." : "C'est l'adresse de votre site, par exemple votre-entreprise.com."}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {(["oui", "non", "nsp"] as const).map((v) => (
              <Choice key={v} title={v === "oui" ? "Oui" : v === "non" ? "Non" : "Je ne sais pas"} text={v === "oui" ? "Je l'ai déjà" : v === "non" ? "Il faut le prévoir" : "Pas de souci, je m'en occupe"} active={a[step] === v} onClick={() => pick({ [step]: v } as Partial<Answers>)} />
            ))}
          </div>
        </div>
      )}

      {step === "result" && result && (
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="font-semibold text-muted">Estimation de votre site</p>
            <p className="mt-2 font-display text-5xl font-extrabold text-brand">{result.isFrom ? "dès " : ""}{fmt(result.total)}</p>
            <p className="mt-2 text-sm text-muted">Prix indicatif, confirmé par le devis détaillé.</p>
            <ul className="mt-6 space-y-2.5">
              {included.map((i) => <li key={i} className="flex gap-2.5"><Check size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden />{i}</li>)}
            </ul>
            <button type="button" onClick={() => { setStep("mode"); setA({ languages: [] }); setMulti(null); setStatus("idle"); }} className="mt-6 font-semibold text-brand underline underline-offset-4">Refaire une estimation</button>
          </div>
          {status === "ok" ? (
            <div role="status" className="self-start rounded-2xl border border-brand bg-soft p-6">
              <h4 className="font-display text-xl font-bold">Demande envoyée</h4>
              <p className="mt-2 text-muted">Vous recevez votre devis détaillé sous 24 h.</p>
            </div>
          ) : (
            <form onSubmit={send} className="space-y-4">
              <h4 className="font-display text-xl font-bold">Recevez votre devis détaillé</h4>
              <label className="block text-sm font-semibold">Votre nom<input required minLength={2} value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} className={field} autoComplete="name" /></label>
              <label className="block text-sm font-semibold">Votre email<input required type="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} className={field} autoComplete="email" /></label>
              <label className="block text-sm font-semibold">Téléphone ou WhatsApp (facultatif)<input type="tel" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} className={field} autoComplete="tel" /></label>
              {status === "error" && <p role="alert" className="rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-sm font-medium text-red-700 dark:text-red-300">{error}</p>}
              <button type="submit" disabled={status === "loading"} className="w-full rounded-full bg-brand px-6 py-4 font-semibold text-on-brand hover:bg-brand-strong disabled:opacity-60">{status === "loading" ? "Envoi en cours…" : "Recevoir mon devis"}</button>
              <p className="text-sm text-muted">Sans engagement. Vos coordonnées servent uniquement à vous répondre.</p>
            </form>
          )}
        </div>
      )}

      {step !== "mode" && step !== "result" && (
        <button type="button" onClick={() => setStep(order[Math.max(0, idx - 1)])} className="mt-8 text-sm font-semibold text-muted underline underline-offset-4 hover:text-ink">Revenir à la question précédente</button>
      )}
    </div>
  );
}
