"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { site } from "@/data/site";

const field =
  "w-full border-0 border-b border-input bg-transparent px-0 py-3 text-base text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-0";

export function ContactForm() {
  const [opened, setOpened] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const data = new FormData(e.currentTarget);

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = `Portfolio enquiry from ${name}`;
    const body = `${message}\n\nName: ${name}\nEmail: ${email}`;

    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (isMobile) {
      const mailtoUrl = `mailto:${site.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;

      window.location.href = mailtoUrl;
    } else {
      const gmailUrl = new URL("https://mail.google.com/mail/");

      gmailUrl.searchParams.set("view", "cm");
      gmailUrl.searchParams.set("fs", "1");
      gmailUrl.searchParams.set("to", site.email);
      gmailUrl.searchParams.set("su", subject);
      gmailUrl.searchParams.set("body", body);

      window.open(gmailUrl.toString(), "_blank");
    }

    setOpened(true);
  }

  return (
    <form className="flex flex-col gap-8" onSubmit={handleSubmit}>
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="flex flex-col gap-1">
          <span className="text-xs uppercase tracking-[0.25em] text-primary">
            Name
          </span>
          <input
            name="name"
            required
            autoComplete="name"
            maxLength={100}
            className={field}
            placeholder="Your name"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-xs uppercase tracking-[0.25em] text-primary">
            Email
          </span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={200}
            className={field}
            placeholder="you@example.com"
          />
        </label>
      </div>

      <label className="flex flex-col gap-1">
        <span className="text-xs uppercase tracking-[0.25em] text-primary">
          Message
        </span>
        <textarea
          name="message"
          required
          rows={5}
          maxLength={4000}
          className={`${field} resize-none leading-relaxed`}
          placeholder="Tell me about your project or opportunity"
        />
      </label>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="group flex items-center justify-center gap-3 self-start bg-primary px-8 py-4 text-xs font-medium uppercase tracking-[0.3em] text-primary-foreground transition-colors hover:bg-foreground"
        >
          Send message
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-1"
            aria-hidden
          />
        </button>

        <p
          className="text-xs leading-relaxed text-muted-foreground"
          aria-live="polite"
        >
          {opened
            ? "Gmail opened with your message ready. Please press Send in Gmail."
            : "Opens Gmail with your message pre-filled."}
        </p>
      </div>
    </form>
  );
}
