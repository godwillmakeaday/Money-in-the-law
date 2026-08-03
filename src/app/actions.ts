"use server";

import { z } from "zod";

export type FormState = {
  status: "idle" | "success" | "error" | "configuration";
  message: string;
  errors?: Record<string, string[]>;
};

export const initialFormState: FormState = { status: "idle", message: "" };

const newsletterSchema = z.object({
  email: z.email("Enter a valid email address."),
  profession: z.string().min(2, "Select or enter your professional interest."),
  jurisdiction: z.string().max(80).optional(),
  company: z.string().max(0),
});

const contactSchema = z.object({
  name: z.string().min(2, "Enter your name."),
  email: z.email("Enter a valid email address."),
  subject: z.string().min(4, "Tell us what your message concerns."),
  message: z.string().min(20, "Please provide a little more detail.").max(3000),
  company: z.string().max(0),
});

const recentAttempts = new Map<string, number>();

function rateLimited(key: string) {
  const now = Date.now();
  const previous = recentAttempts.get(key) ?? 0;
  if (now - previous < 15_000) return true;
  recentAttempts.set(key, now);
  return false;
}

function fields(formData: FormData) {
  return Object.fromEntries(formData.entries());
}

async function send(endpoint: string, apiKey: string | undefined, payload: object) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`Provider rejected request with status ${response.status}`);
}

export async function subscribe(_: FormState, formData: FormData): Promise<FormState> {
  const result = newsletterSchema.safeParse(fields(formData));
  if (!result.success) {
    return { status: "error", message: "Check the highlighted fields.", errors: result.error.flatten().fieldErrors };
  }
  if (rateLimited(`newsletter:${result.data.email}`)) {
    return { status: "error", message: "Please wait briefly before trying again." };
  }
  const endpoint = process.env.NEWSLETTER_ENDPOINT;
  if (!endpoint) {
    return {
      status: "configuration",
      message: "The newsletter provider is not connected yet. Your address has not been stored.",
    };
  }
  try {
    await send(endpoint, process.env.NEWSLETTER_API_KEY, result.data);
    return { status: "success", message: "Subscription confirmed. Welcome to Money in the Law." };
  } catch {
    return { status: "error", message: "The provider could not accept the subscription. Please try again later." };
  }
}

export async function sendContact(_: FormState, formData: FormData): Promise<FormState> {
  const result = contactSchema.safeParse(fields(formData));
  if (!result.success) {
    return { status: "error", message: "Check the highlighted fields.", errors: result.error.flatten().fieldErrors };
  }
  if (rateLimited(`contact:${result.data.email}`)) {
    return { status: "error", message: "Please wait briefly before sending another message." };
  }
  const endpoint = process.env.CONTACT_ENDPOINT;
  if (!endpoint) {
    return {
      status: "configuration",
      message: "The contact provider is not connected yet. Your message has not been stored or sent.",
    };
  }
  try {
    await send(endpoint, process.env.CONTACT_API_KEY, result.data);
    return { status: "success", message: "Your message has been received." };
  } catch {
    return { status: "error", message: "The provider could not accept the message. Please try again later." };
  }
}
