import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { addSubscriber, isSubscribed } from "@/lib/subscribers";

export const Route = createFileRoute("/_site/subscribe")({
  head: () => ({
    meta: [
      { title: "Subscribe — The Islamic Finance Magazine" },
      { name: "description", content: "Subscribe to our weekly Islamic finance newsletter." },
    ],
  }),
  component: SubscribePage,
});

function SubscribePage() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const tiers = [
    { name: "Daily Brief", price: "Free", features: ["Daily news digest", "Breaking alerts", "Weekly recap"], cta: "Subscribe" },
    { name: "Pro", price: "$19/mo", features: ["Everything in Daily", "Sukuk pipeline tracker", "Exclusive interviews", "Quarterly market reports"], cta: "Start Trial", featured: true },
    { name: "Enterprise", price: "Custom", features: ["Team access", "API data feeds", "Custom research", "Dedicated analyst"], cta: "Contact Sales" },
  ];

  return (
    <div>
      <section className="bg-gradient-hero text-white py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display font-bold text-4xl md:text-5xl text-balance">
            Get the definitive read on Islamic finance.
          </h1>
          <p className="mt-4 text-white/75">Choose the plan that fits your role.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
          {tiers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`p-8 rounded-2xl border-2 ${
                t.featured ? "bg-navy text-white border-teal shadow-elegant scale-105" : "bg-card border-border"
              }`}
            >
              {t.featured && <div className="text-xs font-bold uppercase tracking-wider text-teal mb-2">Most Popular</div>}
              <h3 className="font-display font-bold text-2xl">{t.name}</h3>
              <div className="mt-3 font-display text-4xl font-bold">{t.price}</div>
              <ul className="mt-6 space-y-3 text-sm">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className={`h-4 w-4 mt-0.5 ${t.featured ? "text-teal" : "text-teal"}`} />
                    {f}
                  </li>
                ))}
              </ul>
              <button className={`mt-7 w-full py-3 rounded-full font-semibold transition-all ${
                t.featured ? "bg-teal text-navy hover:bg-teal-bright" : "bg-navy text-white hover:bg-navy-deep"
              }`}>
                {t.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-secondary/40">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="font-display font-bold text-3xl text-navy">Just want the free brief?</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!email) return;
              addSubscriber(email, "Daily");
              if (isSubscribed(email)) setDone(true);
            }}
            className="mt-6 flex flex-col sm:flex-row gap-3"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@firm.com"
              className="flex-1 px-5 py-3.5 rounded-full border border-border bg-card focus:outline-none focus:border-teal"
            />
            <button type="submit" className="px-6 py-3.5 bg-navy text-white font-semibold rounded-full hover:bg-navy-deep transition-all">
              {done ? "Subscribed ✓" : "Subscribe Free"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
