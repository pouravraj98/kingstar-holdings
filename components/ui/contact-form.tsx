"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Select, Label, FieldError } from "@/components/ui/field";
import { services } from "@/content/services";
import { contactSchema, type ContactValues } from "@/lib/contact";

export { contactSchema };
export type { ContactValues };

interface ContactFormProps {
  /**
   * Submit handler. Defaults to POSTing JSON to /api/contact (built in Phase 3).
   * The styleguide passes a mock so the demo doesn't hit the network.
   */
  onSubmitAction?: (values: ContactValues) => Promise<{ ok: boolean }>;
}

async function defaultSubmit(values: ContactValues): Promise<{ ok: boolean }> {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });
  return { ok: res.ok };
}

export function ContactForm({ onSubmitAction = defaultSubmit }: ContactFormProps) {
  const [status, setStatus] = React.useState<"idle" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      country: "",
      service: "",
      message: "",
    },
  });

  const onSubmit = async (values: ContactValues) => {
    setStatus("idle");
    try {
      const { ok } = await onSubmitAction(values);
      if (ok) {
        setStatus("success");
        reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-[var(--radius)] border border-verdigris/40 bg-verdigris/5 p-6"
      >
        <p className="font-display text-lg font-semibold text-ink">Thanks — we'll be in touch.</p>
        <p className="mt-2 text-sm text-slate">
          Your message reached our team. We typically reply within one business day.
        </p>
        <Button variant="secondary" size="sm" className="mt-4" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <Label htmlFor="cf-name" required>Name</Label>
          <Input id="cf-name" autoComplete="name" aria-invalid={!!errors.name} {...register("name")} />
          <FieldError>{errors.name?.message}</FieldError>
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="cf-company" required>Company</Label>
          <Input id="cf-company" autoComplete="organization" aria-invalid={!!errors.company} {...register("company")} />
          <FieldError>{errors.company?.message}</FieldError>
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="cf-email" required>Email</Label>
          <Input id="cf-email" type="email" autoComplete="email" aria-invalid={!!errors.email} {...register("email")} />
          <FieldError>{errors.email?.message}</FieldError>
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="cf-country" required>Country</Label>
          <Input id="cf-country" autoComplete="country-name" aria-invalid={!!errors.country} {...register("country")} />
          <FieldError>{errors.country?.message}</FieldError>
        </div>
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="cf-service" required>Service of interest</Label>
        <Select id="cf-service" defaultValue="" aria-invalid={!!errors.service} {...register("service")}>
          <option value="" disabled>Select a service…</option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>{s.menuLabel}</option>
          ))}
          <option value="general">Something else</option>
        </Select>
        <FieldError>{errors.service?.message}</FieldError>
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="cf-message" required>Message</Label>
        <Textarea id="cf-message" rows={5} aria-invalid={!!errors.message} {...register("message")} />
        <FieldError>{errors.message?.message}</FieldError>
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm text-destructive">
          Something went wrong sending your message. Please try again, or email us directly.
        </p>
      )}

      <div className="flex items-center gap-4">
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Sending…" : "Send message"}
        </Button>
        <p className="text-xs text-slate">
          We use your details only to respond. {/* TODO: link privacy policy */}
        </p>
      </div>
    </form>
  );
}
