import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { articles } from "@/data/articles";
import { categories } from "@/data/categories";
import { ArticleCard } from "@/components/site/ArticleCard";

export const Route = createFileRoute("/_site/category/$slug")({
  loader: ({ params }) => {
    const cat = categories.find((c) => c.slug === params.slug);
    if (!cat) throw notFound();
    return { category: cat };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.category.name} — The Islamic Finance Magazine` },
          { name: "description", content: loaderData.category.description },
          { property: "og:title", content: `${loaderData.category.name} News` },
        ]
      : [],
  }),
  component: CategoryPage,
  notFoundComponent: () => (
    <div className="min-h-[60vh] flex items-center justify-center">
      <Link to="/news" className="text-teal hover:underline">Category not found — back to news</Link>
    </div>
  ),
});

function CategoryPage() {
  const { category } = Route.useLoaderData();
  const list = articles.filter((a) => a.category === category.slug);

  return (
    <div>
      <section className="bg-gradient-hero text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs uppercase tracking-widest text-teal font-bold">Topic</div>
          <h1 className="mt-2 font-display font-bold text-4xl md:text-5xl">{category.name}</h1>
          <p className="mt-3 text-white/70 max-w-2xl">{category.description}</p>
        </div>
      </section>
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {list.length === 0 ? (
            <p className="text-center text-muted-foreground py-20">No articles yet in this category.</p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
              {list.map((a, i) => <ArticleCard key={a.slug} article={a} index={i} />)}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
