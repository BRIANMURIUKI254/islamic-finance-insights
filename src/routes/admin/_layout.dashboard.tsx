import { createFileRoute } from "@tanstack/react-router";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { articles } from "@/data/articles";
import { authors } from "@/data/authors";
import { FileText, Eye, Mail, MessageSquare, Plus } from "lucide-react";

export const Route = createFileRoute("/admin/_layout/dashboard")({
  component: Dashboard,
});

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const mv = useMotionValue(0);
  const display = useTransform(mv, (v) => Math.round(v).toLocaleString() + suffix);
  useEffect(() => {
    if (inView) {
      const ctrl = animate(mv, to, { duration: 1.6, ease: "easeOut" });
      return ctrl.stop;
    }
  }, [inView, to, mv]);
  return <motion.span ref={ref}>{display}</motion.span>;
}

function Dashboard() {
  const stats = [
    { label: "Total Articles", value: 248, icon: FileText, suffix: "" },
    { label: "Monthly Visitors", value: 184500, icon: Eye, suffix: "" },
    { label: "Subscribers", value: 48230, icon: Mail, suffix: "" },
    { label: "Comments", value: 3142, icon: MessageSquare, suffix: "" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between">
        <div>
          <div className="text-xs uppercase tracking-widest text-teal font-bold">Overview</div>
          <h1 className="font-display font-bold text-3xl text-navy">Dashboard</h1>
        </div>
        <button className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 bg-teal text-navy font-semibold rounded-lg hover:bg-teal-bright">
          <Plus className="h-4 w-4" /> Quick publish
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-card rounded-2xl p-6 shadow-card border border-border/50"
          >
            <div className="flex items-center justify-between">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{s.label}</div>
              <div className="h-9 w-9 rounded-lg bg-teal/15 text-teal flex items-center justify-center">
                <s.icon className="h-4 w-4" />
              </div>
            </div>
            <div className="mt-3 font-display font-bold text-3xl text-navy">
              <CountUp to={s.value} suffix={s.suffix} />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-card rounded-2xl shadow-card border border-border/50 overflow-hidden">
        <div className="px-6 py-4 border-b border-border flex items-center justify-between">
          <h3 className="font-display font-bold text-lg text-navy">Recent Articles</h3>
          <span className="text-xs text-muted-foreground">Last 7 published</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-secondary/50 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-6 py-3 text-left">Title</th>
                <th className="px-6 py-3 text-left">Author</th>
                <th className="px-6 py-3 text-left">Date</th>
                <th className="px-6 py-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {articles.slice(0, 7).map((a) => {
                const au = authors.find((x) => x.id === a.authorId);
                return (
                  <tr key={a.slug} className="border-t border-border hover:bg-secondary/30">
                    <td className="px-6 py-3 font-medium max-w-md truncate">{a.title}</td>
                    <td className="px-6 py-3 text-sm">{au?.name}</td>
                    <td className="px-6 py-3 text-sm text-muted-foreground">{a.publishedAt}</td>
                    <td className="px-6 py-3">
                      <span className="px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase">Published</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
