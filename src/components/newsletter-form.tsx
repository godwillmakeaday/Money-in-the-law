"use client";

import { useActionState } from "react";
import { initialFormState, subscribe } from "@/app/actions";

export function NewsletterForm() {
  const [state, action, pending] = useActionState(subscribe, initialFormState);
  return (
    <form action={action} className="newsletter-form">
      <div className="honeypot" aria-hidden="true">
        <label>Company<input name="company" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div>
        <label htmlFor="newsletter-email">Email address</label>
        <input id="newsletter-email" name="email" type="email" autoComplete="email" required aria-describedby="newsletter-email-error" />
        <FieldError id="newsletter-email-error" messages={state.errors?.email} />
      </div>
      <div>
        <label htmlFor="newsletter-profession">Profession or interest</label>
        <select id="newsletter-profession" name="profession" required defaultValue="">
          <option value="" disabled>Select one</option>
          <option>Practising lawyer</option><option>Law student</option><option>Compliance professional</option>
          <option>Legal entrepreneur</option><option>Researcher or policymaker</option><option>Other legal-economy field</option>
        </select>
        <FieldError id="newsletter-profession-error" messages={state.errors?.profession} />
      </div>
      <div>
        <label htmlFor="newsletter-jurisdiction">Jurisdiction <span>(optional)</span></label>
        <input id="newsletter-jurisdiction" name="jurisdiction" placeholder="e.g. Nigeria" />
      </div>
      <button className="button button-gold" type="submit" disabled={pending}>{pending ? "Submitting…" : "Join the briefing"}</button>
      {state.message && <p className={`form-message ${state.status}`} aria-live="polite">{state.message}</p>}
    </form>
  );
}

function FieldError({ id, messages }: { id: string; messages?: string[] }) {
  return messages?.length ? <span className="field-error" id={id}>{messages[0]}</span> : null;
}
