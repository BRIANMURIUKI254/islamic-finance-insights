import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { articles, getArticleBySlug } from "@/data/articles";
import { authors } from "@/data/authors";
import { categories } from "@/data/categories";
import { Clock, Calendar, Twitter, Facebook, Linkedin, Link2, BookOpen, X } from "lucide-react";

export const Route = createFileRoute("/_site/article/$slug")({
  loader: ({ params }) => {
    const article = getArticleBySlug(params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.article.title} — The Islamic Finance Magazine` },
          { name: "description", content: loaderData.article.excerpt },
          { property: "og:title", content: loaderData.article.title },
          { property: "og:description", content: loaderData.article.excerpt },
          { property: "og:image", content: loaderData.article.thumbnail },
          { property: "og:type", content: "article" },
        ]
      : [],
  }),
  component: ArticlePage,
  notFoundComponent: () => (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <h1 className="font-display text-3xl mb-3">Article not found</h1>
        <Link to="/news" className="text-teal hover:underline">Back to news</Link>
      </div>
    </div>
  ),
});

function ArticlePage() {
  const { article } = Route.useLoaderData();
  const author = authors.find((a) => a.id === article.authorId)!;
  const cat = categories.find((c) => c.slug === article.category)!;
  const related = articles.filter((a) => a.category === article.category && a.slug !== article.slug).slice(0, 3);
  const [readerMode, setReaderMode] = useState(false);

  return (
    <article>
      {/* Floating reader-mode toggle */}
      <button
        onClick={() => setReaderMode(true)}
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-navy text-white shadow-elegant hover:bg-teal hover:text-navy transition-all"
        aria-label="Enter reading mode"
      >
        <BookOpen className="h-4 w-4" />
        <span className="text-sm font-semibold hidden sm:inline">Reading mode</span>
      </button>

      <AnimatePresence>
        {readerMode && (
          <ReaderMode
            article={article}
            author={author}
            cat={cat}
            onClose={() => setReaderMode(false)}
          />
        )}
      </AnimatePresence>

      <div className="bg-navy text-white py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/news" className="text-xs text-teal hover:underline">← All News</Link>
          <span className={`inline-block mt-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${cat.color}`}>
            {cat.name}
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 font-display font-bold text-3xl md:text-5xl leading-tight text-balance"
          >
            {article.title}
          </motion.h1>
          <p className="mt-5 text-lg text-white/75">{article.excerpt}</p>
          <div className="mt-7 flex flex-wrap items-center gap-5 text-sm">
            <div className="flex items-center gap-3">
              <img src={author.avatar} alt="" className="h-11 w-11 rounded-full ring-2 ring-teal/40" />
              <div>
                <div className="font-semibold">{author.name}</div>
                <div className="text-white/60 text-xs">{author.role}</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-white/60">
              <Calendar className="h-4 w-4" />
              {new Date(article.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
            </div>
            <div className="flex items-center gap-2 text-white/60">
              <Clock className="h-4 w-4" /> {article.readTime} min read
            </div>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10"
      >
        <div className="aspect-[16/9] rounded-2xl overflow-hidden shadow-elegant">
          <img src={article.thumbnail} alt={article.title} className="w-full h-full object-cover" />
        </div>
      </motion.div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid lg:grid-cols-[1fr_280px] gap-12">
        <div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="prose prose-lg max-w-none font-body"
          >
            {article.content.split("\n\n").map((p: string, i: number) => (
              <p key={i} className="text-lg leading-relaxed text-foreground/85 mb-5">{p}</p>
            ))}
          </motion.div>

          <div className="mt-10 flex items-center gap-3 pb-8 border-b border-border">
            <span className="text-sm font-semibold text-muted-foreground">Share:</span>
            {[Twitter, Facebook, Linkedin, Link2].map((Icon, i) => (
              <button key={i} className="h-10 w-10 rounded-full border border-border hover:bg-teal hover:text-navy hover:border-teal flex items-center justify-center transition-all">
                <Icon className="h-4 w-4" />
              </button>
            ))}
          </div>

          {/* Author */}
          <div className="mt-10 p-6 bg-secondary rounded-2xl flex gap-5">
            <img src={author.avatar} alt="" className="h-16 w-16 rounded-full" />
            <div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">Written by</div>
              <div className="font-display font-bold text-lg text-navy">{author.name}</div>
              <p className="mt-1 text-sm text-muted-foreground">{author.bio}</p>
            </div>
          </div>

          {/* Comments */}
          <div className="mt-12">
            <h3 className="font-display font-bold text-2xl text-navy mb-5">Comments (3)</h3>
            <div className="space-y-5">
              {[
                { name: "Hassan Al-Khoury", avatar: "https://i.pravatar.cc/100?img=15", text: "Excellent analysis. The growth in green Sukuk is particularly noteworthy." },
                { name: "Nadia Iqbal", avatar: "https://i.pravatar.cc/100?img=20", text: "Would love to see follow-up coverage on the Asia angle." },
                { name: "Imran Khan", avatar: "https://i.pravatar.cc/100?img=14", text: "Great data points. JazakAllah khair for the thorough reporting." },
              ].map((c, i) => (
                <div key={i} className="flex gap-4 p-5 border border-border rounded-xl">
                  <img src={c.avatar} alt="" className="h-10 w-10 rounded-full" />
                  <div>
                    <div className="font-semibold text-sm">{c.name}</div>
                    <p className="mt-1 text-sm text-foreground/80">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside>
          <h4 className="font-display font-bold text-lg text-navy mb-4">Related</h4>
          <div className="space-y-5">
            {related.map((r) => (
              <Link key={r.slug} to="/article/$slug" params={{ slug: r.slug }} className="block group">
                <div className="aspect-video rounded-lg overflow-hidden mb-2">
                  <img src={r.thumbnail} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="font-semibold text-sm group-hover:text-teal transition-colors leading-snug">{r.title}</div>
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </article>
  );
}

type ReaderProps = {
  article: { title: string; content: string; readTime: number; publishedAt: string };
  author: { name: string; role: string };
  cat: { name: string; color: string };
  onClose: () => void;
};

function ReaderMode({ article, author, cat, onClose }: ReaderProps) {
  const [fontScale, setFontScale] = useState(1);
  const [theme, setTheme] = useState<"light" | "sepia" | "dark">("light");

  const themes = {
    light: "bg-white text-neutral-900",
    sepia: "bg-[#f4ecd8] text-[#3a2f1d]",
    dark: "bg-neutral-950 text-neutral-100",
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className={`fixed inset-0 z-[100] overflow-y-auto ${themes[theme]}`}
    >
      <div className="sticky top-0 z-10 backdrop-blur border-b border-current/10 bg-inherit">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <div className="text-xs uppercase tracking-widest font-bold opacity-70">
            Reading mode
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-full border border-current/20">
              <button
                onClick={() => setFontScale((s) => Math.max(0.85, s - 0.1))}
                className="px-2 text-sm font-bold opacity-70 hover:opacity-100"
                aria-label="Decrease font size"
              >
                A−
              </button>
              <span className="text-xs opacity-50 w-10 text-center">{Math.round(fontScale * 100)}%</span>
              <button
                onClick={() => setFontScale((s) => Math.min(1.5, s + 0.1))}
                className="px-2 text-base font-bold opacity-70 hover:opacity-100"
                aria-label="Increase font size"
              >
                A+
              </button>
            </div>
            <div className="flex items-center gap-1 px-1 py-1 rounded-full border border-current/20">
              {(["light", "sepia", "dark"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTheme(t)}
                  className={`px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider rounded-full transition-colors ${
                    theme === t ? "bg-current/20" : "opacity-60 hover:opacity-100"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-current/10 transition-colors"
              aria-label="Exit reading mode"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <div
        className="max-w-3xl mx-auto px-6 sm:px-8 py-12"
        style={{ fontSize: `${fontScale}rem` }}
      >
        <span
          className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${cat.color}`}
        >
          {cat.name}
        </span>
        <h1
          className="mt-5 font-display font-bold leading-tight text-balance"
          style={{ fontSize: `${fontScale * 2.5}rem` }}
        >
          {article.title}
        </h1>
        <div className="mt-5 text-sm opacity-60">
          By {author.name} · {author.role} ·{" "}
          {new Date(article.publishedAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}{" "}
          · {article.readTime} min read
        </div>
        <div className="mt-10 space-y-6 leading-[1.8]" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
          {article.content.split("\n\n").map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div className="mt-16 pt-8 border-t border-current/15 text-sm opacity-60 text-center">
          End of article · Press Esc or × to exit reading mode
        </div>
      </div>
    </motion.div>
  );
}

