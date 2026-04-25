import { createFileRoute } from "@tanstack/react-router";
import { Download, Trash2, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { getSubscribers, removeSubscriber, type Subscriber } from "@/lib/subscribers";

export const Route = createFileRoute("/admin/_layout/subscribers")({
  component: SubscribersAdmin,
});

const seedSubs: Subscriber[] = [
  { email: "ahmed.k@gulfcap.com", plan: "Pro", joined: "2024-08-12" },
  { email: "fatima@reuters.com", plan: "Daily", joined: "2024-09-01" },
  { email: "yusuf@dib.ae", plan: "Enterprise", joined: "2024-06-22" },
  { email: "sarah@kfh.com", plan: "Pro", joined: "2024-10-05" },
];

function SubscribersAdmin() {
  const [subs, setSubs] = useState<Subscriber[]>([]);

  const refresh = () => {
    const stored = getSubscribers();
    setSubs([...seedSubs, ...stored]);
  };

  useEffect(() => {
    refresh();
    const onChange = () => refresh();
    window.addEventListener("ifm-subscribers-changed", onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener("ifm-subscribers-changed", onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);

  const exportCsv = () => {
    const header = "email,plan,joined\n";
    const rows = subs.map((s) => `${s.email},${s.plan},${s.joined}`).join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `subscribers-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleRemove = (email: string) => {
    removeSubscriber(email);
    refresh();
  };

  const liveCount = subs.length - seedSubs.length;

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <div className="text-xs uppercase tracking-widest text-teal font-bold">Audience</div>
          <h1 className="font-display font-bold text-3xl text-navy">Subscribers</h1>
          <p className="mt-2 text-sm text-muted-foreground inline-flex items-center gap-2">
            <Users className="h-4 w-4" />
            {subs.length} total · {liveCount} from this device
          </p>
        </div>
        <button
          onClick={exportCsv}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-navy text-white rounded-lg hover:bg-navy-deep"
        >
          <Download className="h-4 w-4" /> Export CSV
        </button>
      </div>

      <div className="bg-card rounded-2xl shadow-card border border-border/50 overflow-hidden">
        <table className="w-full">
          <thead className="bg-secondary/50 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-6 py-3 text-left">Email</th>
              <th className="px-6 py-3 text-left">Plan</th>
              <th className="px-6 py-3 text-left">Joined</th>
              <th className="px-6 py-3 text-left">Source</th>
              <th className="px-6 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {subs.map((s, idx) => {
              const isLive = idx >= seedSubs.length;
              return (
                <tr key={s.email} className="border-t border-border hover:bg-secondary/30">
                  <td className="px-6 py-3 text-sm font-medium">{s.email}</td>
                  <td className="px-6 py-3">
                    <span className="px-2 py-1 bg-teal/15 text-teal text-[10px] font-bold uppercase rounded-full">{s.plan}</span>
                  </td>
                  <td className="px-6 py-3 text-sm text-muted-foreground">{s.joined}</td>
                  <td className="px-6 py-3 text-xs text-muted-foreground">
                    {isLive ? "Newsletter form" : "Seed data"}
                  </td>
                  <td className="px-6 py-3 text-right">
                    {isLive && (
                      <button
                        onClick={() => handleRemove(s.email)}
                        className="p-1.5 text-muted-foreground hover:text-destructive transition-colors"
                        aria-label="Remove subscriber"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
