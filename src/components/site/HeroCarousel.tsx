import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { articles } from "@/data/articles";
import { authors } from "@/data/authors";
import { categories } from "@/data/categories";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function HeroCarousel() {
  const featured = articles.filter((a) => a.featured).slice(0, 3);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % featured.length), 6000);
    return () => clearInterval(t);
  }, [featured.length]);

  const article = featured[idx];
  const author = authors.find((a) => a.id === article.authorId);
  const cat = categories.find((c) => c.slug === article.category);

  return (
    <section className="relative bg-gradient-hero text-white overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -top-20 -right-20 h-96 w-96 rounded-full bg-teal blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-teal-bright blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[480px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={article.slug + "-text"}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-3 py-1 bg-teal text-navy text-xs font-bold uppercase tracking-widest rounded-full">
                {cat?.name} · Featured
              </span>
              <h1 className="mt-5 font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-balance">
                {article.title}
              </h1>
              <p className="mt-5 text-white/80 text-lg leading-relaxed max-w-xl">{article.excerpt}</p>
              <div className="mt-7 flex items-center gap-4">
                <Link
                  to="/article/$slug"
                  params={{ slug: article.slug }}
                  className="inline-flex items-center px-6 py-3 bg-teal text-navy font-semibold rounded-full hover:bg-teal-bright transition-all hover:shadow-glow"
                >
                  Read Story
                </Link>
                {author && (
                  <div className="flex items-center gap-2.5 text-sm text-white/80">
                    <img src={author.avatar} alt="" className="h-9 w-9 rounded-full ring-2 ring-teal/40" />
                    <div>
                      <div className="font-semibold text-white">{author.name}</div>
                      <div className="text-xs text-white/60">{article.readTime} min read</div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={article.slug + "-img"}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-[5/4] rounded-3xl overflow-hidden ring-1 ring-white/10 shadow-2xl">
                <img src={article.thumbnail} alt={article.title} className="w-full h-full object-cover" />
              </div>
              <div className="absolute -inset-1 bg-teal/20 rounded-3xl blur-2xl -z-10" />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-between">
          <div className="flex gap-2">
            {featured.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={`h-1.5 rounded-full transition-all ${i === idx ? "w-10 bg-teal" : "w-5 bg-white/30"}`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setIdx((i) => (i - 1 + featured.length) % featured.length)}
              className="h-10 w-10 rounded-full bg-white/10 hover:bg-teal hover:text-navy flex items-center justify-center transition-all"
              aria-label="Previous"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => setIdx((i) => (i + 1) % featured.length)}
              className="h-10 w-10 rounded-full bg-white/10 hover:bg-teal hover:text-navy flex items-center justify-center transition-all"
              aria-label="Next"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
