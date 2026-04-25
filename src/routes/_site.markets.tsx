import { createFileRoute } from "@tanstack/react-router";
import { markets, sukukYields } from "@/data/markets";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";

export const Route = createFileRoute("/_site/markets")({
  head: () => ({
    meta: [
      { title: "Islamic Markets — The Islamic Finance Magazine" },
      { name: "description", content: "Live snapshot of global Islamic indices, Sukuk yields, and GCC markets." },
      { property: "og:title", content: "Islamic Markets Data" },
    ],
  }),
  component: MarketsPage,
});

function MarketsPage() {
  return (
    <div>
      <section className="bg-gradient-hero text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs uppercase tracking-widest text-teal font-bold">Markets Hub</div>
          <h1 className="mt-2 font-display font-bold text-4xl md:text-5xl">Islamic Finance Markets</h1>
          <p className="mt-3 text-white/70">Indicative pricing across global Shariah-compliant indices and Sukuk markets.</p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-card rounded-2xl p-6 shadow-card border border-border/50"
          >
            <div className="flex items-end justify-between mb-4">
              <div>
                <div className="text-xs uppercase tracking-widest text-teal font-bold">12-Month Trend</div>
                <h3 className="font-display font-bold text-xl text-navy">Sukuk vs S&P Conventional Yields</h3>
              </div>
            </div>
            <div className="h-72">
              <ResponsiveContainer>
                <LineChart data={sukukYields}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} domain={["auto", "auto"]} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="yield" name="Sukuk Yield %" stroke="oklch(0.72 0.13 185)" strokeWidth={3} dot={false} />
                  <Line type="monotone" dataKey="sp" name="S&P Yield %" stroke="oklch(0.27 0.13 274)" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-navy text-white rounded-2xl p-6"
          >
            <div className="text-xs uppercase tracking-widest text-teal font-bold">Spotlight</div>
            <h3 className="font-display font-bold text-xl mt-2">Global Sukuk Demand</h3>
            <div className="mt-6 space-y-4">
              {[
                { label: "GCC Issuance YTD", value: "$148B", up: true },
                { label: "Asia Issuance YTD", value: "$84B", up: true },
                { label: "Avg Order Book Cover", value: "3.4x", up: true },
                { label: "Default Rate (TTM)", value: "0.18%", up: false },
              ].map((s) => (
                <div key={s.label} className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="text-sm text-white/70">{s.label}</span>
                  <span className={`font-bold ${s.up ? "text-teal" : "text-rose-300"}`}>{s.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-2xl text-navy mb-5">Index Watch</h2>
          <div className="bg-card rounded-2xl shadow-card border border-border/50 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-secondary/60 border-b border-border">
                  <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground">
                    <th className="px-6 py-4">Index / Asset</th>
                    <th className="px-6 py-4">Symbol</th>
                    <th className="px-6 py-4 text-right">Last</th>
                    <th className="px-6 py-4 text-right">Change</th>
                    <th className="px-6 py-4 text-right">% Change</th>
                  </tr>
                </thead>
                <tbody>
                  {markets.map((m, i) => {
                    const up = m.change >= 0;
                    return (
                      <motion.tr
                        key={m.symbol}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.04 }}
                        className="border-b border-border last:border-0 hover:bg-secondary/40"
                      >
                        <td className="px-6 py-4 font-medium">{m.name}</td>
                        <td className="px-6 py-4 text-xs font-bold text-muted-foreground">{m.symbol}</td>
                        <td className="px-6 py-4 text-right font-mono">{m.value.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                        <td className={`px-6 py-4 text-right font-mono ${up ? "text-emerald-600" : "text-rose-600"}`}>
                          {up ? "+" : ""}{m.change.toFixed(2)}
                        </td>
                        <td className={`px-6 py-4 text-right font-bold ${up ? "text-emerald-600" : "text-rose-600"}`}>
                          <span className="inline-flex items-center gap-1">
                            {up ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                            {up ? "+" : ""}{m.changePercent.toFixed(2)}%
                          </span>
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">Data is illustrative and for editorial purposes only.</p>
        </div>
      </section>
    </div>
  );
}
