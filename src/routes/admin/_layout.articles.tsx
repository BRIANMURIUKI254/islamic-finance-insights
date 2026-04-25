import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { articles as seed, Article } from "@/data/articles";
import { categories } from "@/data/categories";
import { authors } from "@/data/authors";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Route = createFileRoute("/admin/_layout/articles")({
  component: ArticlesAdmin,
});

function ArticlesAdmin() {
  const [list, setList] = useState<Article[]>(seed);
  const [editing, setEditing] = useState<Partial<Article> | null>(null);

  const save = () => {
    if (!editing?.title || !editing?.slug) return;
    if (list.find((x) => x.slug === editing.slug)) {
      setList(list.map((x) => (x.slug === editing.slug ? { ...x, ...editing } as Article : x)));
    } else {
      setList([{ ...editing, status: editing.status || "Draft" } as Article, ...list]);
    }
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <div className="text-xs uppercase tracking-widest text-teal font-bold">Content</div>
          <h1 className="font-display font-bold text-3xl text-navy">Articles</h1>
        </div>
        <button
          onClick={() => setEditing({ status: "Draft", category: "islamic-banking", authorId: authors[0].id, publishedAt: new Date().toISOString().slice(0, 10), readTime: 5, region: "Global", thumbnail: "" })}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-teal text-navy font-semibold rounded-lg hover:bg-teal-bright"
        >
          <Plus className="h-4 w-4" /> New article
        </button>
      </div>

      <div className="bg-card rounded-2xl shadow-card border border-border/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-secondary/50 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-6 py-3 text-left">Title</th>
                <th className="px-6 py-3 text-left">Category</th>
                <th className="px-6 py-3 text-left">Author</th>
                <th className="px-6 py-3 text-left">Status</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {list.map((a) => {
                const au = authors.find((x) => x.id === a.authorId);
                const cat = categories.find((c) => c.slug === a.category);
                return (
                  <tr key={a.slug} className="border-t border-border hover:bg-secondary/30">
                    <td className="px-6 py-3 font-medium max-w-md truncate">{a.title}</td>
                    <td className="px-6 py-3 text-sm">{cat?.name}</td>
                    <td className="px-6 py-3 text-sm">{au?.name}</td>
                    <td className="px-6 py-3">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                        a.status === "Draft" ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"
                      }`}>
                        {a.status || "Published"}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => setEditing(a)} className="p-1.5 hover:bg-secondary rounded">
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button onClick={() => setList(list.filter((x) => x.slug !== a.slug))} className="p-1.5 hover:bg-rose-100 hover:text-rose-700 rounded">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {editing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-navy/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setEditing(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card rounded-2xl shadow-elegant max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="px-6 py-4 border-b border-border flex justify-between">
                <h3 className="font-display font-bold text-xl text-navy">{editing.slug ? "Edit Article" : "New Article"}</h3>
                <button onClick={() => setEditing(null)}><X className="h-5 w-5" /></button>
              </div>
              <div className="p-6 space-y-4">
                <Field label="Title">
                  <input value={editing.title || ""} onChange={(e) => {
                    const v = e.target.value;
                    setEditing({ ...editing, title: v, slug: editing.slug || v.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") });
                  }} className="input" />
                </Field>
                <Field label="Slug">
                  <input value={editing.slug || ""} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} className="input" />
                </Field>
                <Field label="Excerpt">
                  <textarea value={editing.excerpt || ""} onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })} rows={2} className="input" />
                </Field>
                <Field label="Content">
                  <textarea value={editing.content || ""} onChange={(e) => setEditing({ ...editing, content: e.target.value })} rows={6} className="input" />
                </Field>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Category">
                    <select value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })} className="input">
                      {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
                    </select>
                  </Field>
                  <Field label="Author">
                    <select value={editing.authorId} onChange={(e) => setEditing({ ...editing, authorId: e.target.value })} className="input">
                      {authors.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
                    </select>
                  </Field>
                </div>
                <Field label="Thumbnail URL">
                  <input value={editing.thumbnail || ""} onChange={(e) => setEditing({ ...editing, thumbnail: e.target.value })} className="input" placeholder="https://..." />
                </Field>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={editing.status === "Published"}
                    onChange={(e) => setEditing({ ...editing, status: e.target.checked ? "Published" : "Draft" })}
                  />
                  <span className="text-sm">Published</span>
                </label>
              </div>
              <div className="px-6 py-4 border-t border-border flex justify-end gap-2">
                <button onClick={() => setEditing(null)} className="px-4 py-2 rounded-lg border border-border">Cancel</button>
                <button onClick={save} className="px-4 py-2 bg-navy text-white rounded-lg font-semibold">Save</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`.input { width: 100%; padding: 0.625rem 0.875rem; border-radius: 0.5rem; border: 1px solid var(--border); background: var(--card); font-size: 0.875rem; outline: none; } .input:focus { border-color: var(--teal); }`}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</label>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}
