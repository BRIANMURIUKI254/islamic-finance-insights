import { createFileRoute } from "@tanstack/react-router";
import { Download } from "lucide-react";

export const Route = createFileRoute("/admin/_layout/subscribers")({
  component: SubscribersAdmin,
});

const mockSubs = [
  { email: "ahmed.k@gulfcap.com", name: "Ahmed Karim", plan: "Pro", joined: "2024-08-12" },
  { email: "fatima@reuters.com", name: "Fatima Noor", plan: "Daily", joined: "2024-09-01" },
  { email: "yusuf@dib.ae", name: "Yusuf Mohammed", plan: "Enterprise", joined: "2024-06-22" },
  { email: "sarah@kfh.com", name: "Sarah Al-Sabah", plan: "Pro", joined: "2024-10-05" },
  { email: "omar@maybank.com", name: "Omar bin Ahmad", plan: "Daily", joined: "2025-01-15" },
  { email: "noor@adib.ae", name: "Noor Al-Hashemi", plan: "Pro", joined: "2025-02-03" },
  { email: "tariq@cimb.com", name: "Tariq Hussein", plan: "Enterprise", joined: "2024-11-18" },
  { email: "leila@bahrainfin.bh", name: "Leila Mansour", plan: "Daily", joined: "2025-03-22" },
];

function SubscribersAdmin() {
  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <div className="text-xs uppercase tracking-widest text-teal font-bold">Audience</div>
          <h1 className="font-display font-bold text-3xl text-navy">Subscribers</h1>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-navy text-white rounded-lg hover:bg-navy-deep">
          <Download className="h-4 w-4" /> Export CSV
        </button>
      </div>

      <div className="bg-card rounded-2xl shadow-card border border-border/50 overflow-hidden">
        <table className="w-full">
          <thead className="bg-secondary/50 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-6 py-3 text-left">Name</th>
              <th className="px-6 py-3 text-left">Email</th>
              <th className="px-6 py-3 text-left">Plan</th>
              <th className="px-6 py-3 text-left">Joined</th>
            </tr>
          </thead>
          <tbody>
            {mockSubs.map((s) => (
              <tr key={s.email} className="border-t border-border hover:bg-secondary/30">
                <td className="px-6 py-3 font-medium">{s.name}</td>
                <td className="px-6 py-3 text-sm text-muted-foreground">{s.email}</td>
                <td className="px-6 py-3">
                  <span className="px-2 py-1 bg-teal/15 text-teal text-[10px] font-bold uppercase rounded-full">{s.plan}</span>
                </td>
                <td className="px-6 py-3 text-sm text-muted-foreground">{s.joined}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
