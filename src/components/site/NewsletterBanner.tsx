import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { useState } from "react";

export function NewsletterBanner() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <section className="py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-hero p-10 md:p-16 text-white"
        >
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-teal/30 blur-3xl" />
          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal/20 text-teal text-xs font-bold uppercase tracking-widest">
                <Mail className="h-3.5 w-3.5" /> Weekly Brief
              </div>
              <h2 className="mt-4 font-display font-bold text-3xl md:text-4xl text-balance">
                The Sukuk & Halal Markets brief, every Sunday.
              </h2>
              <p className="mt-3 text-white/70 text-base">Join 48,000+ professionals reading our editor's curated rundown.</p>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email) setDone(true);
              }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@firm.com"
                className="flex-1 px-5 py-3.5 rounded-full bg-white/10 backdrop-blur border border-white/20 placeholder-white/50 text-white focus:outline-none focus:border-teal"
              />
              <button
                type="submit"
                className="px-6 py-3.5 bg-teal text-navy font-semibold rounded-full hover:bg-teal-bright transition-all hover:shadow-glow"
              >
                {done ? "Subscribed ✓" : "Subscribe"}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
