import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Article } from "@/data/articles";
import { categories } from "@/data/categories";
import { authors } from "@/data/authors";
import { Clock } from "lucide-react";

export function ArticleCard({ article, index = 0 }: { article: Article; index?: number }) {
  const cat = categories.find((c) => c.slug === article.category);
  const author = authors.find((a) => a.id === article.authorId);

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elegant transition-all duration-500 hover:-translate-y-1"
    >
      <Link to="/article/$slug" params={{ slug: article.slug }} className="block">
        <div className="aspect-[16/10] overflow-hidden bg-secondary">
          <img
            src={article.thumbnail}
            alt={article.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </div>
        <div className="p-6">
          {cat && (
            <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${cat.color}`}>
              {cat.name}
            </span>
          )}
          <h3 className="mt-3 font-display font-bold text-xl leading-snug text-balance group-hover:text-teal transition-colors">
            {article.title}
          </h3>
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{article.excerpt}</p>
          <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              {author && <img src={author.avatar} alt="" className="h-7 w-7 rounded-full" />}
              <span className="font-medium">{author?.name}</span>
            </div>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {article.readTime} min
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
