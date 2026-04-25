import { createFileRoute } from "@tanstack/react-router";
import { HeroCarousel } from "@/components/site/HeroCarousel";
import { BreakingTicker } from "@/components/site/BreakingTicker";
import { ArticleCard } from "@/components/site/ArticleCard";
import { MarketSnapshot } from "@/components/site/MarketSnapshot";
import { NewsletterBanner } from "@/components/site/NewsletterBanner";
import { articles } from "@/data/articles";
import { categories } from "@/data/categories";
import { authors } from "@/data/authors";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "The Islamic Finance Magazine — Sukuk, Takaful & Halal Investing News" },
      { name: "description", content: "Authoritative global coverage of Islamic banking, Sukuk markets, Takaful, and Halal investing." },
      { property: "og:title", content: "The Islamic Finance Magazine" },
      { property: "og:description", content: "Trusted news on Sukuk, Takaful, and Shariah-compliant markets." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const editorsPick = articles.find((a) => a.featured)!;
  const editorAuthor = authors.find((a) => a.id === editorsPick.authorId);
  const latest = articles.slice(0, 6);

  return (
    <>
      <HeroCarousel />
      <BreakingTicker />

      {/* Categories Strip */}
      <section className="py-12 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-6">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs uppercase tracking-widest text-muted-foreground">Browse by Topic</span>
            <div className="h-px flex-1 bg-border" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.slug}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to="/category/$slug"
                  params={{ slug: cat.slug }}
                  className="block text-center px-4 py-5 rounded-xl border border-border hover:border-teal hover:bg-teal/5 transition-all group"
                >
                  <div className="font-display font-bold text-navy group-hover:text-teal text-sm">{cat.name}</div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="text-xs uppercase tracking-widest text-teal font-bold">The Latest</div>
              <h2 className="mt-2 font-display font-bold text-3xl md:text-4xl text-navy">Top Stories</h2>
            </div>
            <Link to="/news" className="text-sm font-semibold text-teal hover:gap-3 inline-flex items-center gap-2 transition-all">
              All news <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {latest.map((a, i) => (
              <ArticleCard key={a.slug} article={a} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Editor's Pick */}
      <section className="py-16 bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 -translate-y-1/2 -right-32 h-96 w-96 rounded-full bg-teal blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal/20 text-teal text-xs font-bold uppercase tracking-widest">
                <Star className="h-3 w-3 fill-teal" /> Editor's Pick
              </div>
              <h3 className="mt-5 font-display font-bold text-3xl md:text-4xl text-balance leading-tight">
                {editorsPick.title}
              </h3>
              <p className="mt-4 text-white/70 text-base leading-relaxed">{editorsPick.excerpt}</p>
              <div className="mt-6 flex items-center gap-3">
                {editorAuthor && (
                  <>
                    <img src={editorAuthor.avatar} alt="" className="h-10 w-10 rounded-full ring-2 ring-teal/50" />
                    <div className="text-sm">
                      <div className="font-semibold">{editorAuthor.name}</div>
                      <div className="text-white/60 text-xs">{editorAuthor.role}</div>
                    </div>
                  </>
                )}
              </div>
              <Link
                to="/article/$slug"
                params={{ slug: editorsPick.slug }}
                className="mt-7 inline-flex items-center gap-2 px-6 py-3 bg-teal text-navy font-semibold rounded-full hover:bg-teal-bright transition-all"
              >
                Read Full Story <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              <div className="aspect-[16/10] rounded-2xl overflow-hidden ring-1 ring-white/10">
                <img src={editorsPick.thumbnail} alt={editorsPick.title} className="w-full h-full object-cover" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <MarketSnapshot />
      <NewsletterBanner />
    </>
  );
}
