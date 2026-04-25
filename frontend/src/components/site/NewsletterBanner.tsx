import { motion } from "framer-motion";
import { Mail, Check } from "lucide-react";
import { useEffect, useState } from "react";
import { addSubscriber, isSubscribed } from "@/lib/subscribers";

export function NewsletterBanner() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (email && isSubscribed(email)) setDone(true);
  }, [email]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email) return;
    const ok = addSubscriber(email, "Daily");
    if (ok) {
      setDone(true);
    } else if (isSubscribed(email)) {
      setDone(true);
    } else {
      setError("Could not subscribe. Try again.");
    }
  };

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
            {done ? (
              <div className="flex items-center gap-3 px-5 py-4 rounded-2xl bg-teal/15 border border-teal/40 text-white">
                <Check className="h-5 w-5 text-teal" />
                <div>
                  <div className="font-semibold">You're subscribed.</div>
                  <div className="text-sm text-white/70">Check {email} on Sunday.</div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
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
                  Subscribe
                </button>
              </form>
            )}
            {error && <div className="md:col-span-2 text-sm text-rose-200">{error}</div>}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
