import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Search, Megaphone, BarChart3, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta(
      "Preet Kaur Digital World — Digital Marketing for Small Businesses",
      "We help small businesses get found, win customers and grow online with SEO, social media and ads.",
    ),
  }),
  component: Index,
});

const stats = [
  { value: "150+", label: "Small businesses helped" },
  { value: "3.2x", label: "Average lead growth" },
  { value: "8 yrs", label: "Marketing experience" },
];

const pillars = [
  { icon: Search, title: "Get found", text: "Show up when local customers search for what you offer." },
  { icon: Megaphone, title: "Stand out", text: "Social media and ads that speak to the right people." },
  { icon: BarChart3, title: "Grow steadily", text: "Clear monthly reports so you see what's working." },
];

function Index() {
  return (
    <>
      <section className="bg-linear-to-b from-secondary to-background">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="inline-block rounded-full bg-accent px-3 py-1 text-sm font-semibold text-accent-foreground">
              Digital marketing for small businesses
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-foreground md:text-6xl">
              Grow your business <span className="text-primary">online</span>, without the guesswork.
            </h1>
            <p className="mt-5 text-lg text-muted-foreground">
              We turn your website, search listings and social pages into a steady stream of new customers — with
              plain-English advice and honest results.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/contact">Book a free consultation <ArrowRight /></Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/services">See our services</Link>
              </Button>
            </div>
          </div>
          <div className="rounded-2xl border bg-card p-6 shadow-soft md:p-8">
            <p className="text-sm font-semibold text-muted-foreground">What you get with us</p>
            <ul className="mt-4 space-y-4">
              {["A clear growth plan in week one", "More calls, bookings and enquiries", "One friendly point of contact", "No long contracts"].map((t) => (
                <li key={t} className="flex items-start gap-3 text-foreground">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" /> {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 grid grid-cols-3 gap-3 border-t pt-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="text-2xl font-extrabold text-primary">{s.value}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <h2 className="text-center text-3xl font-bold tracking-tight text-foreground">How we help you grow</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.title} className="rounded-xl border bg-card p-6">
              <p.icon className="h-8 w-8 text-primary" />
              <h3 className="mt-4 text-lg font-semibold text-foreground">{p.title}</h3>
              <p className="mt-2 text-muted-foreground">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 pb-20">
        <div className="mx-auto max-w-6xl rounded-2xl bg-primary px-6 py-12 text-center text-primary-foreground md:py-16">
          <h2 className="text-3xl font-bold">Ready to get more customers?</h2>
          <p className="mx-auto mt-3 max-w-xl opacity-90">Tell us about your business and we'll share three quick wins — free.</p>
          <Button asChild size="lg" variant="secondary" className="mt-6">
            <Link to="/contact">Get in touch</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
