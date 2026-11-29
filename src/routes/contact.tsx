import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { Mail, Clock, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { PageHero } from "@/components/PageHero";
import { SITE_EMAIL } from "@/components/SiteLayout";
import { contactSchema } from "@/lib/contact-schema";
import { submitContact } from "@/lib/contact.functions";
import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: pageMeta(
      "Contact — Preet Kaur Digital World",
      "Get in touch for a free consultation on growing your small business online.",
    ),
  }),
  component: Contact,
});

function Contact() {
  const send = useServerFn(submitContact);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const mutation = useMutation({ mutationFn: send });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const parsed = contactSchema.safeParse(raw);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data }, { onSuccess: () => form.reset() });
  }

  return (
    <>
      <PageHero eyebrow="Contact" title="Let's grow your business together" text="Send us a message and we'll reply within one business day." />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-[1fr_1.5fr]">
        <div className="space-y-6">
          <div className="flex gap-4">
            <Mail className="h-6 w-6 shrink-0 text-primary" />
            <div className="min-w-0">
              <h2 className="font-semibold text-foreground">Email us</h2>
              <a href={`mailto:${SITE_EMAIL}`} className="break-all text-primary hover:underline">{SITE_EMAIL}</a>
            </div>
          </div>
          <div className="flex gap-4">
            <Clock className="h-6 w-6 shrink-0 text-primary" />
            <div>
              <h2 className="font-semibold text-foreground">Office hours</h2>
              <p className="text-muted-foreground">Monday – Friday, 9am – 6pm</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border bg-card p-6 shadow-soft md:p-8">
          {mutation.isSuccess ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
              <h2 className="mt-4 text-2xl font-bold text-foreground">Thanks — message received!</h2>
              <p className="mt-2 text-muted-foreground">We'll be in touch soon.</p>
              <Button variant="outline" className="mt-6" onClick={() => mutation.reset()}>Send another message</Button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="name" label="Your name" error={errors["name"]}><Input id="name" name="name" maxLength={100} /></Field>
                <Field id="email" label="Email" error={errors["email"]}><Input id="email" name="email" type="email" maxLength={255} /></Field>
              </div>
              <Field id="business" label="Business name (optional)" error={errors["business"]}><Input id="business" name="business" maxLength={150} /></Field>
              <Field id="message" label="How can we help?" error={errors["message"]}><Textarea id="message" name="message" rows={5} maxLength={1000} /></Field>
              {mutation.isError && <p className="text-sm text-destructive">Something went wrong. Please try again.</p>}
              <Button type="submit" size="lg" className="w-full" disabled={mutation.isPending}>
                {mutation.isPending ? "Sending..." : "Send message"}
              </Button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string | undefined; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
