import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import logo from "@/assets/logo.png";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [{ title: "Admin Login — IFM" }],
  }),
  component: AdminLogin,
});

function AdminLogin() {
  const { isAuthed, login } = useAdminAuth();
  const router = useRouter();
  const [email, setEmail] = useState("admin@islamicfinance.com");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isAuthed) router.navigate({ to: "/admin/dashboard" });
  }, [isAuthed, router]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(email, password)) {
      router.navigate({ to: "/admin/dashboard" });
    } else {
      setError("Invalid credentials. Try admin@islamicfinance.com / password123");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-hero px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-card rounded-3xl shadow-elegant p-8"
      >
        <div className="flex flex-col items-center text-center">
          <img src={logo} alt="" className="h-16 w-16 rounded-full ring-2 ring-teal/40" />
          <h1 className="mt-4 font-display font-bold text-2xl text-navy">Admin Console</h1>
          <p className="text-sm text-muted-foreground">Sign in to manage the publication.</p>
        </div>
        <form onSubmit={submit} className="mt-7 space-y-4">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:border-teal"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:border-teal"
            />
          </div>
          {error && <p className="text-xs text-rose-600">{error}</p>}
          <button type="submit" className="w-full py-3 bg-navy text-white font-semibold rounded-lg hover:bg-navy-deep flex items-center justify-center gap-2">
            <Lock className="h-4 w-4" /> Sign in
          </button>
        </form>
        <p className="mt-5 text-xs text-center text-muted-foreground">
          Demo credentials are pre-filled.
        </p>
      </motion.div>
    </div>
  );
}
