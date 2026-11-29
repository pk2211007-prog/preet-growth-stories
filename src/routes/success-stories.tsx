import { createFileRoute } from "@tanstack/react-router";
import { Quote } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/success-stories")({
  head: () => ({
    meta: pageMeta(
      "Success Stories — Preet Kaur Digital World",
      "See how small businesses grew their customers and sales with our digital marketing support.",
    ),
  }),
  component: Stories,
});

const stories = [
  { business: "Sunrise Bakery", type: "Local bakery", result: "+210%", metric: "online orders in 6 months", quote: "We went from quiet weekdays to selling out before noon. The Google listing work alone paid for itself.", person: "Anita R., Owner" },
  { business: "FitCore Studio", type: "Fitness studio", result: "4x", metric: "monthly class bookings", quote: "Our Instagram finally brings in real members, not just likes. Clear reports every month too.", person: "Daniel M., Founder" },
  { business: "GreenLeaf Landscaping", type: "Home services", result: "-45%", metric: "cost per lead on ads", quote: "Same budget, nearly double the calls. They explained everything in plain language.", person: "Harpreet S., Director" },
  { business: "Bloom Boutique", type: "Clothing store", result: "+3,500", metric: "new email subscribers", quote: "Our newsletter is now our best sales day every week.", person: "Maya L., Owner" },
];

function Stories() {
  return (
    <>
      <PageHero eyebrow="Success Stories" title="Real growth for real small businesses" text="A few of the businesses we've helped get found, win customers and grow." />
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-16 md:grid-cols-2">
        {stories.map((s) => (
          <article key={s.business} className="flex flex-col rounded-xl border bg-card p-6">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
              <div className="min-w-0">
                <h2 className="text-lg font-semibold text-foreground">{s.business}</h2>
                <p className="text-sm text-muted-foreground">{s.type}</p>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-2xl font-extrabold text-primary">{s.result}</p>
                <p className="max-w-32 text-xs text-muted-foreground">{s.metric}</p>
              </div>
            </div>
            <Quote className="mt-6 h-6 w-6 text-primary/40" />
            <p className="mt-2 flex-1 text-foreground">{s.quote}</p>
            <p className="mt-4 text-sm font-medium text-muted-foreground">— {s.person}</p>
          </article>
        ))}
      </section>
    </>
  );
}
