import { createFileRoute, Link, Outlet, redirect, useRouter } from "@tanstack/react-router";
import { LayoutDashboard, FileText, Tags, Users, Settings, LogOut, Newspaper } from "lucide-react";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { motion } from "framer-motion";
import { useState } from "react";

export const Route = createFileRoute("/admin/_layout")({
  beforeLoad: () => {
    if (typeof window !== "undefined" && window.localStorage.getItem("ifm_admin_session") !== "1") {
      throw redirect({ to: "/admin" });
    }
  },
  component: AdminLayout,
});

const nav = [
  { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/articles", label: "Articles", icon: FileText },
  { to: "/admin/categories", label: "Categories", icon: Tags },
  { to: "/admin/subscribers", label: "Subscribers", icon: Users },
  { to: "/admin/settings", label: "Settings", icon: Settings },
] as const;

function AdminLayout() {
  const { logout } = useAdminAuth();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-secondary/30">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ x: 0 }}
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-navy text-white flex flex-col transform transition-transform ${
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="px-6 py-5 border-b border-white/10 flex items-center gap-2">
          <Newspaper className="h-5 w-5 text-teal" />
          <div>
            <div className="text-[10px] uppercase tracking-widest text-teal">Admin</div>
            <div className="font-display font-bold">IFM Console</div>
          </div>
        </div>
        <nav className="flex-1 px-3 py-5 space-y-1">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              activeProps={{ className: "bg-teal text-navy" }}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-white/80 hover:bg-white/10 transition-colors"
            >
              <n.icon className="h-4 w-4" />
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-white/10 space-y-2">
          <Link to="/" className="block text-xs text-white/60 hover:text-teal">← View site</Link>
          <button
            onClick={() => { logout(); router.navigate({ to: "/admin" }); }}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-sm"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </motion.aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="lg:hidden bg-card border-b border-border px-4 py-3 flex items-center justify-between">
          <button onClick={() => setOpen(!open)} className="p-2">
            <LayoutDashboard className="h-5 w-5" />
          </button>
          <span className="font-display font-bold text-navy">Admin</span>
        </header>
        <main className="flex-1 p-6 lg:p-10 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
