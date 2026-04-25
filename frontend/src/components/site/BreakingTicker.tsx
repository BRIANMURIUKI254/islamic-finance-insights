import { breakingNews } from "@/data/markets";
import { Zap } from "lucide-react";

export function BreakingTicker() {
  const items = [...breakingNews, ...breakingNews];
  return (
    <div className="bg-navy text-white border-y border-teal/30 overflow-hidden">
      <div className="flex items-center">
        <div className="bg-teal text-navy font-bold text-xs uppercase tracking-wider px-4 py-2.5 flex items-center gap-2 shrink-0 z-10">
          <Zap className="h-3.5 w-3.5 fill-navy" />
          Breaking
        </div>
        <div className="flex-1 overflow-hidden relative">
          <div className="ticker-track flex whitespace-nowrap py-2.5">
            {items.map((item, i) => (
              <span key={i} className="px-8 text-sm flex items-center gap-3">
                <span className="h-1 w-1 rounded-full bg-teal" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
