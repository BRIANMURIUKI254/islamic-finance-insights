import { createFileRoute } from "@tanstack/react-router";
import { authors } from "@/data/authors";
import { motion } from "framer-motion";
import { Target, Globe, Award } from "lucide-react";

export const Route = createFileRoute("/_site/about")({
  head: () => ({
    meta: [
      { title: "About — The Islamic Finance Magazine" },
      { name: "description", content: "Our team, mission, and partners." },
      { property: "og:title", content: "About The Islamic Finance Magazine" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div>
      <section className="bg-gradient-hero text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-xs uppercase tracking-widest text-teal font-bold">About Us</div>
          <h1 className="mt-3 font-display font-bold text-4xl md:text-6xl text-balance">
            Trusted journalism for the global Islamic finance community.
          </h1>
          <p className="mt-5 text-lg text-white/75">
            Independent. Rigorous. Shariah-aware. Since 2018, we've covered the people, deals, and ideas shaping a $4 trillion industry.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-7">
          {[
            { icon: Target, title: "Our Mission", text: "To deliver definitive, accurate, and timely coverage of Islamic finance worldwide." },
            { icon: Globe, title: "Global Reach", text: "Reporters across the GCC, Asia, Europe, and Africa give us unmatched perspective." },
            { icon: Award, title: "Editorial Standards", text: "All coverage adheres to AAOIFI principles and our independent editorial charter." },
          ].map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 bg-card rounded-2xl shadow-card border border-border/50"
            >
              <div className="h-12 w-12 rounded-xl bg-teal/15 text-teal flex items-center justify-center">
                <b.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display font-bold text-xl text-navy">{b.title}</h3>
              <p className="mt-2 text-muted-foreground">{b.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-secondary/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-xs uppercase tracking-widest text-teal font-bold">Our Team</div>
            <h2 className="mt-2 font-display font-bold text-3xl md:text-4xl text-navy">The Editors</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {authors.map((a, i) => (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-card rounded-2xl p-6 text-center shadow-card hover:shadow-elegant transition-all"
              >
                <img src={a.avatar} alt={a.name} className="h-24 w-24 rounded-full mx-auto ring-4 ring-teal/20" />
                <h3 className="mt-4 font-display font-bold text-lg text-navy">{a.name}</h3>
                <div className="text-xs text-teal font-semibold uppercase tracking-wider">{a.role}</div>
                <p className="mt-3 text-sm text-muted-foreground">{a.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-xs uppercase tracking-widest text-muted-foreground mb-8">Trusted by</div>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-60">
            {["AAOIFI", "IFSB", "DDCAP", "Bursa Malaysia", "S&P Global", "Refinitiv"].map((p) => (
              <div key={p} className="font-display font-bold text-2xl text-navy/60">{p}</div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
