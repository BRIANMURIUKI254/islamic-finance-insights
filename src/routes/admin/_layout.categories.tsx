import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { categories as seed } from "@/data/categories";
import { Plus, Trash2 } from "lucide-react";

export const Route = createFileRoute("/admin/_layout/categories")({
  component: CategoriesAdmin,
});

function CategoriesAdmin() {
  const [list, setList] = useState(seed);
  const [name, setName] = useState("");

  const add = () => {
    if (!name.trim()) return;
    setList([...list, { slug: name.toLowerCase().replace(/\s+/g, "-"), name, description: "", color: "bg-secondary text-foreground" }]);
    setName("");
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs uppercase tracking-widest text-teal font-bold">Taxonomy</div>
        <h1 className="font-display font-bold text-3xl text-navy">Categories</h1>
      </div>

      <div className="bg-card rounded-2xl shadow-card border border-border/50 p-6">
        <div className="flex gap-2 mb-6">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="New category name"
            className="flex-1 px-4 py-2.5 rounded-lg border border-border focus:outline-none focus:border-teal"
          />
          <button onClick={add} className="inline-flex items-center gap-1 px-4 py-2.5 bg-teal text-navy font-semibold rounded-lg hover:bg-teal-bright">
            <Plus className="h-4 w-4" /> Add
          </button>
        </div>
        <ul className="divide-y divide-border">
          {list.map((c) => (
            <li key={c.slug} className="flex items-center justify-between py-3">
              <div>
                <div className="font-semibold">{c.name}</div>
                <div className="text-xs text-muted-foreground">/{c.slug}</div>
              </div>
              <button onClick={() => setList(list.filter((x) => x.slug !== c.slug))} className="p-2 hover:bg-rose-100 hover:text-rose-700 rounded">
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
