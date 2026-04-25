import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Save } from "lucide-react";

export const Route = createFileRoute("/admin/_layout/settings")({
  component: SettingsAdmin,
});

function SettingsAdmin() {
  const [siteName, setSiteName] = useState("The Islamic Finance Magazine");
  const [tagline, setTagline] = useState("Trusted Sukuk, Takaful & Halal investing news.");
  const [email, setEmail] = useState("editor@islamicfinance.com");
  const [saved, setSaved] = useState(false);

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <div className="text-xs uppercase tracking-widest text-teal font-bold">Configuration</div>
        <h1 className="font-display font-bold text-3xl text-navy">Settings</h1>
      </div>

      <form
        onSubmit={(e) => { e.preventDefault(); setSaved(true); setTimeout(() => setSaved(false), 2000); }}
        className="bg-card rounded-2xl shadow-card border border-border/50 p-6 space-y-5"
      >
        <Field label="Site Name">
          <input value={siteName} onChange={(e) => setSiteName(e.target.value)} className="input" />
        </Field>
        <Field label="Tagline">
          <input value={tagline} onChange={(e) => setTagline(e.target.value)} className="input" />
        </Field>
        <Field label="Contact Email">
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input" />
        </Field>

        <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-navy text-white font-semibold rounded-lg hover:bg-navy-deep">
          <Save className="h-4 w-4" /> {saved ? "Saved ✓" : "Save changes"}
        </button>
      </form>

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
