import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { categories } from "@/data/categories";
import { articles } from "@/data/articles";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/_site/categories")({
  head: () => ({
    meta: [
      { title: "All Categories — The Islamic Finance Magazine" },
      { name: "description", content: "Browse Islamic finance coverage by topic: Sukuk, Takaful, Halal Investing, Fintech, ESG and more." },
      { property: "og:title", content: "All Categories — The Islamic Finance Magazine" },
      { property: "og:description", content: "Every Shariah-compliant finance topic we cover." },
    ],
  }),
  component: CategoriesPage,
});

function CategoriesPage() {
  return (
    <div>
      <section className="bg-gradient-hero text-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs uppercase tracking-[0.25em] text-teal font-bold">Explore</div>
          <h1 className="mt-3 font-display font-bold text-4xl md:text-5xl text-balance">
            All categories
          </h1>
          <p className="mt-4 max-w-2xl text-white/75">
            Every story we publish is filed under one of these topics. Pick a thread and dive in.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat, i) => {
            const count = articles.filter((a) => a.category === cat.slug).length;
            return (
              <motion.div
                key={cat.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <Link
                  to="/category/$slug"
                  params={{ slug: cat.slug }}
                  className="block h-full p-6 rounded-2xl bg-card border border-border/60 hover:border-teal hover:shadow-elegant transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${cat.color}`}>
                      {cat.name}
                    </span>
                    <span className="text-xs text-muted-foreground">{count} {count === 1 ? "story" : "stories"}</span>
                  </div>
                  <h2 className="mt-4 font-display font-bold text-xl text-navy group-hover:text-teal transition-colors">
                    {cat.name}
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{cat.description}</p>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal">
                    Browse <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
