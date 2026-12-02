"use client";

import { useState } from "react";
import { Chapter, ChapterMark } from "@/components/ui/Chapter";
import { Headline } from "@/components/ui/Headline";
import type { Dictionary } from "@/content/i18n";

type Values = { name: string; company: string; email: string; interest: string; message: string };
type State = "idle" | "review" | "sending" | "sent" | "failed";

// No endpoint is configured in V01. When NEXT_PUBLIC_CONTACT_ENDPOINT exists the
// form posts JSON to it; until then it validates and says clearly that nothing was sent.
const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

export function Contact({ t, theme = "mineral" }: { t: Dictionary; theme?: "mineral" | "deep" }) {
  const c = t.contact;
  const [v, setV] = useState<Values>({ name: "", company: "", email: "", interest: "info", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [state, setState] = useState<State>("idle");
  const [copied, setCopied] = useState(false);

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setV({ ...v, [k]: e.target.value });
    if (errors[k]) setErrors({ ...errors, [k]: undefined });
  };
  const summary = () =>
    [
      `${c.fields.name}: ${v.name}`,
      `${c.fields.company}: ${v.company}`,
      `${c.fields.email}: ${v.email}`,
      `${c.fields.interest}: ${c.interests[v.interest as keyof typeof c.interests]}`,
      "",
      v.message,
    ].join("\n");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    (["name", "company", "email", "message"] as const).forEach((k) => {
      if (!v[k].trim()) next[k] = c.errors.required;
    });
    if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) next.email = c.errors.email;
    setErrors(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    if (!ENDPOINT) {
      setState("review");
      return;
    }
    setState("sending");
    try {
      const res = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v) });
      setState(res.ok ? "sent" : "failed");
    } catch {
      setState("failed");
    }
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary());
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      /* clipboard unavailable: the text stays selectable on screen */
    }
  };

  const field = (k: "name" | "company" | "email", type = "text", auto?: string) => (
    <div className="field" data-error={!!errors[k]}>
      <label htmlFor={`f-${k}`} className="data">
        {c.fields[k]}
      </label>
      <input
        id={`f-${k}`}
        name={k}
        type={type}
        autoComplete={auto}
        value={v[k]}
        onChange={set(k)}
        aria-invalid={!!errors[k]}
        aria-describedby={errors[k] ? `e-${k}` : undefined}
        required
      />
      {errors[k] && (
        <p id={`e-${k}`} className="data field__error" role="alert">
          {errors[k]}
        </p>
      )}
    </div>
  );

  return (
    <Chapter id="contact" theme={theme} className="contact" label={c.chapter}>
      <div className="wrap contact__grid">
        <div>
          <ChapterMark n="11" label={c.chapter} />
          <Headline lines={c.headline} />
          <p className="lead contact__lead">{c.lead}</p>
        </div>
        {state === "review" || state === "sent" ? (
          <div className="contact__result" role="status">
            {state === "sent" ? (
              <p className="lead">{c.sent}</p>
            ) : (
              <>
                <span className="chip">{c.notConfigured.title}</span>
                <p className="contact__result-body">{c.notConfigured.body}</p>
                <pre className="contact__summary">{summary()}</pre>
                <div className="contact__result-actions">
                  <button type="button" className="btn btn--solid" onClick={copy}>
                    {copied ? c.notConfigured.copied : c.notConfigured.copy}
                  </button>
                  <button type="button" className="btn" onClick={() => setState("idle")}>
                    {c.notConfigured.edit}
                  </button>
                </div>
              </>
            )}
          </div>
        ) : (
          <form className="form" onSubmit={submit} noValidate>
            {field("name", "text", "name")}
            {field("company", "text", "organization")}
            {field("email", "email", "email")}
            <div className="field">
              <label htmlFor="f-interest" className="data">
                {c.fields.interest}
              </label>
              <select id="f-interest" name="interest" value={v.interest} onChange={set("interest")}>
                {Object.entries(c.interests).map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div className="field field--wide" data-error={!!errors.message}>
              <label htmlFor="f-message" className="data">
                {c.fields.message}
              </label>
              <textarea
                id="f-message"
                name="message"
                rows={4}
                value={v.message}
                onChange={set("message")}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "e-message" : undefined}
                required
              />
              {errors.message && (
                <p id="e-message" className="data field__error" role="alert">
                  {errors.message}
                </p>
              )}
            </div>
            <p className="form__privacy field--wide">{c.privacy}</p>
            <div className="field--wide form__submit">
              <button type="submit" className="btn btn--solid" disabled={state === "sending"}>
                {c.submit}
              </button>
              {state === "failed" && (
                <p className="data field__error" role="alert">
                  {c.failed}
                </p>
              )}
            </div>
          </form>
        )}
      </div>
    </Chapter>
  );
}
