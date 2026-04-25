import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";
import { markets } from "@/data/markets";

export function MarketSnapshot() {
  return (
    <section className="bg-secondary/40 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="text-xs uppercase tracking-widest text-teal font-bold">Live Snapshot</div>
            <h2 className="mt-2 font-display font-bold text-3xl md:text-4xl text-navy">Islamic Markets</h2>
          </div>
          <span className="text-xs text-muted-foreground hidden sm:block">Updated just now · Indicative only</span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {markets.slice(0, 8).map((m, i) => {
            const up = m.change >= 0;
            return (
              <motion.div
                key={m.symbol}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="bg-card rounded-xl p-5 shadow-card hover:shadow-elegant transition-all border border-border/50"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-[10px] font-bold tracking-wider text-muted-foreground">{m.symbol}</div>
                    <div className="font-display font-bold text-2xl text-navy mt-1">
                      {m.value.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                    </div>
                  </div>
                  <div className={`flex items-center gap-1 text-xs font-bold ${up ? "text-emerald-600" : "text-rose-600"}`}>
                    {up ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                    {up ? "+" : ""}
                    {m.changePercent.toFixed(2)}%
                  </div>
                </div>
                <div className="mt-3 text-xs text-muted-foreground line-clamp-1">{m.name}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
