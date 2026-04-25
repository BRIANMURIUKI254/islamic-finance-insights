import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { articles } from "@/data/articles";
import { categories } from "@/data/categories";
import { ArticleCard } from "@/components/site/ArticleCard";
import { Search } from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/_site/news")({
  head: () => ({
    meta: [
      { title: "Latest News — The Islamic Finance Magazine" },
      { name: "description", content: "Browse the latest news on Sukuk, Takaful, Islamic banking and Halal investing." },
      { property: "og:title", content: "Latest News — The Islamic Finance Magazine" },
    ],
  }),
  component: NewsPage,
});

const PAGE_SIZE = 9;

function NewsPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [region, setRegion] = useState("all");
  const [page, setPage] = useState(1);

  const regions = useMemo(() => Array.from(new Set(articles.map((a) => a.region))), []);

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      if (cat !== "all" && a.category !== cat) return false;
      if (region !== "all" && a.region !== region) return false;
      if (q && !(`${a.title} ${a.excerpt}`.toLowerCase().includes(q.toLowerCase()))) return false;
      return true;
    });
  }, [q, cat, region]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const slice = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div>
      <section className="bg-gradient-hero text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs uppercase tracking-widest text-teal font-bold">Newsroom</div>
          <h1 className="mt-2 font-display font-bold text-4xl md:text-5xl">All News</h1>
          <p className="mt-3 text-white/70 max-w-2xl">Filter by category, region, or search the archive.</p>
        </div>
      </section>

      <section className="py-10 border-b border-border bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="h-4 w-4 absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => { setQ(e.target.value); setPage(1); }}
              placeholder="Search articles..."
              className="w-full pl-11 pr-4 py-3 rounded-full border border-border bg-card focus:outline-none focus:border-teal"
            />
          </div>
          <select
            value={cat}
            onChange={(e) => { setCat(e.target.value); setPage(1); }}
            className="px-4 py-3 rounded-full border border-border bg-card focus:outline-none focus:border-teal"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
          </select>
          <select
            value={region}
            onChange={(e) => { setRegion(e.target.value); setPage(1); }}
            className="px-4 py-3 rounded-full border border-border bg-card focus:outline-none focus:border-teal"
          >
            <option value="all">All Regions</option>
            {regions.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {slice.length === 0 ? (
            <p className="text-center text-muted-foreground py-20">No articles match your filters.</p>
          ) : (
            <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
              {slice.map((a, i) => <ArticleCard key={a.slug} article={a} index={i} />)}
            </motion.div>
          )}

          {pages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-2">
              {Array.from({ length: pages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`h-10 w-10 rounded-full font-semibold text-sm transition-all ${
                    page === i + 1 ? "bg-navy text-white" : "bg-secondary hover:bg-teal hover:text-navy"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}

          <div className="mt-6 text-center text-xs text-muted-foreground">
            Showing {slice.length} of {filtered.length} articles · <Link to="/" className="text-teal hover:underline">Back home</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
