import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, Share2, MousePointerClick, Globe, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/PageHero";
import { pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: pageMeta(
      "Services — Preet Kaur Digital World",
      "SEO, social media, paid ads, websites, email marketing and local listings for small businesses.",
    ),
  }),
  component: Services,
});

const services = [
  { icon: Search, title: "Search Engine Optimisation", text: "Rank higher on Google so customers find you before your competitors." },
  { icon: MapPin, title: "Local Listings", text: "Set up and optimise your Google Business Profile and local directories." },
  { icon: Share2, title: "Social Media Marketing", text: "Content calendars, posts and community management that build trust." },
  { icon: MousePointerClick, title: "Paid Ads", text: "Google and Meta ad campaigns tuned to bring leads within your budget." },
  { icon: Globe, title: "Website Improvements", text: "Faster, clearer websites that turn visitors into enquiries." },
  { icon: Mail, title: "Email Marketing", text: "Simple newsletters and offers that bring customers back again." },
];

function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title="Everything you need to grow online" text="Pick one service or let us build a complete plan around your goals and budget." />
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="rounded-xl border bg-card p-6 transition-shadow hover:shadow-soft">
              <span className="grid h-12 w-12 place-items-center rounded-lg bg-accent text-primary">
                <s.icon className="h-6 w-6" />
              </span>
              <h2 className="mt-4 text-lg font-semibold text-foreground">{s.title}</h2>
              <p className="mt-2 text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button asChild size="lg"><Link to="/contact">Ask about a service</Link></Button>
        </div>
      </section>
    </>
  );
}
