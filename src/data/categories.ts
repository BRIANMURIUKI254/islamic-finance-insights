export interface Category {
  slug: string;
  name: string;
  description: string;
  color: string;
}

export const categories: Category[] = [
  { slug: "islamic-banking", name: "Islamic Banking", description: "Shariah-compliant banking news and analysis", color: "bg-teal/15 text-teal" },
  { slug: "sukuk", name: "Sukuk", description: "Islamic bonds and capital markets", color: "bg-navy/10 text-navy" },
  { slug: "takaful", name: "Takaful", description: "Islamic insurance industry coverage", color: "bg-gold/15 text-gold" },
  { slug: "halal-investing", name: "Halal Investing", description: "Ethical and Shariah-screened investments", color: "bg-emerald-100 text-emerald-700" },
  { slug: "zakat-waqf", name: "Zakat & Waqf", description: "Charitable finance and endowments", color: "bg-rose-100 text-rose-700" },
  { slug: "global-markets", name: "Global Markets", description: "Worldwide Islamic finance markets", color: "bg-blue-100 text-blue-700" },
];
