"use client";
import Link from "next/link";
import { FormEvent, useRef, useState, useTransition } from "react";
import { submitInquiry, type Result } from "@/app/request-quote/actions";
import { EVENT_TYPES, REQUIREMENTS, SETTINGS } from "@/content/options";

type Field = { name: string; label: string; type?: string; options?: readonly string[]; optional?: boolean; area?: boolean; auto?: string };
const STEPS: { title: string; fields: Field[] }[] = [
  { title: "Your details", fields: [
    { name: "fullName", label: "Full name", auto: "name" }, { name: "email", label: "Email address", type: "email", auto: "email" },
    { name: "phone", label: "Phone number", type: "tel", auto: "tel" }, { name: "whatsapp", label: "WhatsApp number", type: "tel" },
    { name: "city", label: "City" }, { name: "country", label: "Country", auto: "country-name" }] },
  { title: "Your event", fields: [
    { name: "eventType", label: "Event type", options: EVENT_TYPES }, { name: "eventDate", label: "Event date", type: "date" },
    { name: "altDate", label: "Alternative date", type: "date", optional: true }, { name: "location", label: "Event location" },
    { name: "guests", label: "Expected guests", type: "number" }, { name: "setting", label: "Indoor / Outdoor", options: SETTINGS },
    { name: "duration", label: "Event duration (e.g. 4 hours, 2 days)" }] },
  { title: "Requirements", fields: [
    { name: "otherNeeds", label: "Other requirements", optional: true }, { name: "budget", label: "Estimated budget", optional: true },
    { name: "description", label: "Describe your event", area: true }] },
];

export default function QuoteForm() {
  const [step, setStep] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const [pending, start] = useTransition();
  const form = useRef<HTMLFormElement>(null);
  const errors = result && !result.ok ? result.errors ?? {} : {};

  const stepValid = () => Array.from(form.current!.querySelectorAll<HTMLInputElement>(`[data-step="${step}"] input, [data-step="${step}"] select, [data-step="${step}"] textarea`)).every((el) => el.reportValidity());

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!stepValid()) return;
    if (step < STEPS.length - 1) return setStep(step + 1);
    const data = new FormData(e.currentTarget);
    const raw = { ...Object.fromEntries(data), requirements: data.getAll("requirements") };
    start(async () => {
      try {
        const r = await submitInquiry(raw, String(data.get("website") ?? ""));
        setResult(r);
        if (!r.ok && r.errors) {
          const bad = STEPS.findIndex((s) => s.fields.some((f) => r.errors![f.name]));
          if (bad >= 0) setStep(bad);
        }
      } catch { setResult({ ok: false, message: "Connection problem. Please try again." }); }
    });
  }

  if (result?.ok) return (
    <div className="success" role="status">
      <h2>Thank you. Your inquiry has been received.</h2>
      <p>Your reference number is <strong>{result.reference}</strong>. Please keep it for follow-up.</p>
      <Link href="/portfolio" className="btn dk">Explore our work</Link>
    </div>
  );

  return (
    <form ref={form} onSubmit={onSubmit} className="quote" noValidate>
      <p className="progress" aria-live="polite">Step {step + 1} of {STEPS.length}: {STEPS[step].title}</p>
      {STEPS.map((s, n) => (
        <fieldset key={s.title} data-step={n} hidden={n !== step}>
          <legend>{s.title}</legend>
          {n === 2 && (
            <div className="checks" role="group" aria-label="Event requirements">
              {REQUIREMENTS.map((r) => <label key={r}><input type="checkbox" name="requirements" value={r} /> {r}</label>)}
              {errors.requirements && <em role="alert">{errors.requirements[0]}</em>}
            </div>
          )}
          {s.fields.map((f) => {
            const common = { name: f.name, required: !f.optional, "aria-invalid": !!errors[f.name] };
            return (
              <label key={f.name} className={f.area ? "full" : undefined}>
                <span>{f.label}{f.optional && " (optional)"}</span>
                {f.options ? <select {...common} defaultValue=""><option value="" disabled>Select…</option>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
                  : f.area ? <textarea {...common} rows={6} minLength={10} maxLength={3000} />
                  : <input {...common} type={f.type ?? "text"} autoComplete={f.auto} min={f.type === "number" ? 1 : undefined} maxLength={200} />}
                {errors[f.name] && <em role="alert">{errors[f.name]![0]}</em>}
              </label>
            );
          })}
        </fieldset>
      ))}
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {result && !result.ok && <p className="error" role="alert">{result.message}</p>}
      <div className="actions">
        {step > 0 && <button type="button" className="btn outline" onClick={() => setStep(step - 1)}>Back</button>}
        <button className="btn dk" disabled={pending}>{step < STEPS.length - 1 ? "Continue" : pending ? "Sending…" : "Submit inquiry"}</button>
      </div>
      <p className="note">We use these details to respond to your inquiry. See our <Link href="/privacy-policy">Privacy Policy</Link>.</p>
    </form>
  );
}
