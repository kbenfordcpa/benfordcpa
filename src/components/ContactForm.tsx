"use client";

import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import { consultationInterests, isEmailAddress } from "@/lib/consultation";
import { siteConfig } from "@/lib/site";

const fieldClass =
  "mt-1 w-full rounded-md border border-navy/55 bg-cream px-3 py-2 text-charcoal shadow-sm focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/40";

const linkClass =
  "font-medium text-navy underline underline-offset-2 hover:text-navy-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy";

type Status = "idle" | "sending" | "success" | "error";

type FieldErrors = {
  name?: string;
  email?: string;
  phone?: string;
  interest?: string;
  message?: string;
  consent?: string;
};

function describedBy(...ids: Array<string | undefined>) {
  const value = ids.filter(Boolean).join(" ");
  return value.length > 0 ? value : undefined;
}

function ErrorNotice({ code }: { code: string }) {
  if (code === "validation") {
    return (
      <p id="form-error" className="text-sm text-red-700" role="alert" aria-live="assertive">
        Please fill in your name, email, and message, and confirm the privacy notice.
      </p>
    );
  }
  if (code === "email") {
    return (
      <p id="form-error" className="text-sm text-red-700" role="alert" aria-live="assertive">
        Please enter a valid email address.
      </p>
    );
  }
  if (code === "phone") {
    return (
      <p id="form-error" className="text-sm text-red-700" role="alert" aria-live="assertive">
        Please enter a valid phone number, or leave it blank.
      </p>
    );
  }
  if (code === "interest") {
    return (
      <p id="form-error" className="text-sm text-red-700" role="alert" aria-live="assertive">
        Please choose a service from the list.
      </p>
    );
  }
  if (code === "wait") {
    return (
      <p id="form-error" className="text-sm text-red-700" role="alert" aria-live="assertive">
        Please wait a moment and try again.
      </p>
    );
  }

  const lead =
    code === "rate"
      ? "Please wait a few minutes and try again, or email"
      : code === "length"
        ? "That message is too long. Please shorten it, or email"
        : "We couldn't send your request. Please email";

  return (
    <p id="form-error" className="text-sm text-red-700" role="alert" aria-live="assertive">
      {lead}{" "}
      <a className="underline" href={`mailto:${siteConfig.email}`}>
        {siteConfig.email}
      </a>{" "}
      directly.
    </p>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorCode, setErrorCode] = useState("validation");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const startedAt = useRef<number | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  function focusFirstInvalid(errors: FieldErrors) {
    const order: Array<keyof FieldErrors> = [
      "name",
      "email",
      "phone",
      "interest",
      "message",
      "consent",
    ];
    const first = order.find((key) => errors[key]);
    if (!first || !formRef.current) return;
    const field = formRef.current.querySelector<HTMLElement>(`#${first}`);
    field?.focus();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const interest = String(data.get("interest") || "").trim();
    const message = String(data.get("message") || "").trim();
    const consent = data.get("consent") === "on";
    const gotcha = String(data.get("gotcha") || "");

    const nextErrors: FieldErrors = {};
    if (!name) nextErrors.name = "Please enter your name.";
    if (!email) nextErrors.email = "Please enter your email address.";
    else if (!isEmailAddress(email)) nextErrors.email = "Please enter a valid email address.";
    if (phone.length > 40) nextErrors.phone = "Please enter a shorter phone number, or leave it blank.";
    if (
      interest &&
      !consultationInterests.includes(interest as (typeof consultationInterests)[number])
    ) {
      nextErrors.interest = "Please choose a service from the list.";
    }
    if (!message) nextErrors.message = "Please enter a short message.";
    if (!consent) {
      nextErrors.consent =
        "Please confirm that you have read the Privacy Policy and Terms of Service.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setErrorCode(
        nextErrors.email && email
          ? "email"
          : nextErrors.phone
            ? "phone"
            : nextErrors.interest
              ? "interest"
              : "validation",
      );
      setStatus("error");
      focusFirstInvalid(nextErrors);
      return;
    }

    setFieldErrors({});
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          interest,
          message,
          gotcha,
          startedAt: startedAt.current ?? 0,
        }),
      });
      const body = (await response.json().catch(() => null)) as {
        ok?: boolean;
        code?: string;
      } | null;
      if (!response.ok || !body?.ok) {
        setErrorCode(body?.code || "send");
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setErrorCode("send");
      setStatus("error");
    }
  }

  const formErrorId = status === "error" ? "form-error" : undefined;

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="relative space-y-5 rounded-xl border border-navy/10 bg-white p-6 shadow-sm sm:p-8"
      noValidate
      aria-busy={status === "sending"}
      aria-describedby="form-purpose form-sensitive"
    >
      <div id="form-purpose" className="space-y-2 text-sm leading-relaxed text-charcoal/85">
        <p>
          We use the details you send to respond to your inquiry and to schedule
          a free 30 minute call. We do not sell this information.
        </p>
        <p id="form-sensitive">
          Please do not include Social Security numbers, account numbers, tax
          documents, or other sensitive tax information in this form. If we need
          those records later, we will tell you a safer way to share them.
        </p>
        <p>
          Read the{" "}
          <Link href="/privacy" className={linkClass}>
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="/terms" className={linkClass}>
            Terms of Service
          </Link>
          .
        </p>
      </div>

      <div aria-hidden="true" className="absolute top-0 left-0 -z-10 h-px w-px overflow-hidden opacity-0">
        <label htmlFor="gotcha">Company website</label>
        <input
          id="gotcha"
          name="gotcha"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      <div>
        <label htmlFor="name" className="block text-sm font-medium text-navy">
          Full name <span className="text-red-700">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          maxLength={100}
          aria-required="true"
          aria-invalid={fieldErrors.name ? true : undefined}
          aria-describedby={describedBy(fieldErrors.name ? "name-error" : undefined, formErrorId)}
          className={fieldClass}
        />
        {fieldErrors.name ? (
          <p id="name-error" className="mt-1 text-sm text-red-700" role="alert">
            {fieldErrors.name}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-navy">
          Email <span className="text-red-700">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          aria-required="true"
          aria-invalid={fieldErrors.email ? true : undefined}
          aria-describedby={describedBy(fieldErrors.email ? "email-error" : undefined, formErrorId)}
          className={fieldClass}
        />
        {fieldErrors.email ? (
          <p id="email-error" className="mt-1 text-sm text-red-700" role="alert">
            {fieldErrors.email}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-navy">
          Phone (optional)
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          maxLength={40}
          aria-invalid={fieldErrors.phone ? true : undefined}
          aria-describedby={describedBy(fieldErrors.phone ? "phone-error" : undefined, formErrorId)}
          className={fieldClass}
        />
        {fieldErrors.phone ? (
          <p id="phone-error" className="mt-1 text-sm text-red-700" role="alert">
            {fieldErrors.phone}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="interest" className="block text-sm font-medium text-navy">
          How can we help?
        </label>
        <select
          id="interest"
          name="interest"
          defaultValue=""
          autoComplete="off"
          aria-invalid={fieldErrors.interest ? true : undefined}
          aria-describedby={describedBy(
            fieldErrors.interest ? "interest-error" : undefined,
            formErrorId,
          )}
          className={fieldClass}
        >
          <option value="">Select a service (optional)</option>
          {consultationInterests.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        {fieldErrors.interest ? (
          <p id="interest-error" className="mt-1 text-sm text-red-700" role="alert">
            {fieldErrors.interest}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-navy">
          Message <span className="text-red-700">*</span>
        </label>
        <p id="message-hint" className="mt-1 text-xs text-charcoal/70">
          A sentence or two is plenty. Leave out sensitive tax details.
        </p>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          maxLength={5000}
          autoComplete="off"
          aria-required="true"
          aria-invalid={fieldErrors.message ? true : undefined}
          aria-describedby={describedBy(
            "message-hint",
            fieldErrors.message ? "message-error" : undefined,
            formErrorId,
          )}
          className={fieldClass}
        />
        {fieldErrors.message ? (
          <p id="message-error" className="mt-1 text-sm text-red-700" role="alert">
            {fieldErrors.message}
          </p>
        ) : null}
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            required
            aria-required="true"
            aria-invalid={fieldErrors.consent ? true : undefined}
            aria-describedby={describedBy(
              fieldErrors.consent ? "consent-error" : undefined,
              formErrorId,
            )}
            className="mt-1 h-4 w-4 rounded border-navy/55 text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          />
          <label htmlFor="consent" className="text-sm leading-relaxed text-charcoal/85">
            I have read the{" "}
            <Link href="/privacy" className={linkClass}>
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link href="/terms" className={linkClass}>
              Terms of Service
            </Link>
            , and I agree that Benford Consulting, LLC may use these details to
            respond to my request.{" "}
            <span className="text-red-700">*</span>
          </label>
        </div>
        {fieldErrors.consent ? (
          <p id="consent-error" className="mt-1 text-sm text-red-700" role="alert">
            {fieldErrors.consent}
          </p>
        ) : null}
      </div>

      {status === "error" && <ErrorNotice code={errorCode} />}
      {status === "success" ? (
        <div className="space-y-4" role="status" aria-live="polite">
          <p className="text-sm text-navy">
            Thanks, we have your details. Now choose a time for your free 30
            minute call.
          </p>
          <a
            href={siteConfig.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-full rounded-md bg-gold px-4 py-3 text-center text-sm font-semibold text-navy shadow-sm transition-colors hover:bg-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:w-auto"
          >
            Pick a time
            <span className="sr-only"> (opens Google Calendar in a new tab)</span>
          </a>
        </div>
      ) : (
        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full rounded-md bg-navy px-4 py-3 text-sm font-semibold text-cream transition-colors hover:bg-navy-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {status === "sending" ? "Sending…" : "Continue to pick a time"}
        </button>
      )}
    </form>
  );
}
