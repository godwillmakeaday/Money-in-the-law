"use client";

import { useActionState } from "react";
import { initialFormState, sendContact } from "@/app/actions";

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initialFormState);
  return (
    <form action={action} className="contact-form">
      <div className="honeypot" aria-hidden="true"><label>Company<input name="company" tabIndex={-1} autoComplete="off" /></label></div>
      <label>Name<input name="name" required autoComplete="name" />{state.errors?.name && <span>{state.errors.name[0]}</span>}</label>
      <label>Email<input name="email" required type="email" autoComplete="email" />{state.errors?.email && <span>{state.errors.email[0]}</span>}</label>
      <label>Subject<input name="subject" required />{state.errors?.subject && <span>{state.errors.subject[0]}</span>}</label>
      <label>Message<textarea name="message" required rows={7} />{state.errors?.message && <span>{state.errors.message[0]}</span>}</label>
      <button className="button button-dark" type="submit" disabled={pending}>{pending ? "Sending…" : "Send enquiry"}</button>
      {state.message && <p className={`form-message ${state.status}`} aria-live="polite">{state.message}</p>}
    </form>
  );
}
