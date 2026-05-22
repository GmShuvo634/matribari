import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Heart, LogOut, Settings, User, Mail, Bell, Search } from "lucide-react";
import { useDemoAuth, setUser } from "@/lib/demo-auth";

/* export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — MatriLab" }] }),
  component: DashboardPage,
}); */

function DashboardPage() {
  const user = useDemoAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user === null && typeof window !== "undefined") {
      const stored = localStorage.getItem("matrilab_demo_user");
      if (!stored) navigate("/login");
    }
  }, [user, navigate]);

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Link to="/login" className="text-primary hover:underline">Redirecting to login...</Link>
      </div>
    );
  }

  const stats = [
    { label: "Profile Views", value: 124, icon: User },
    { label: "Interests Sent", value: 18, icon: Heart },
    { label: "Messages", value: 7, icon: Mail },
    { label: "Matches", value: 12, icon: Search },
  ];

  return (
    <div className="min-h-screen bg-brand-soft/30">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-brand text-white">
              <Heart className="h-5 w-5 fill-current" />
            </div>
            <div className="font-display text-2xl font-bold">
              <span className="text-ink">Matri</span><span className="text-gradient-brand">Lab</span>
            </div>
          </Link>
          <div className="flex items-center gap-3">
            <button className="rounded-full border border-border p-2 text-muted-foreground hover:text-primary"><Bell className="h-4 w-4" /></button>
            <div className="flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-brand text-xs font-bold text-primary-foreground">
                {user.name[0]?.toUpperCase()}
              </div>
              <span className="text-sm font-medium text-ink">{user.name}</span>
            </div>
            <button
              onClick={() => { setUser(null); navigate("/"); }}
              className="flex items-center gap-1.5 rounded-md border border-border px-3 py-2 text-sm font-medium hover:border-primary hover:text-primary"
            >
              <LogOut className="h-4 w-4" /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-10">
        <div className="rounded-3xl bg-gradient-brand p-8 text-primary-foreground shadow-card">
          <h1 className="font-display text-3xl font-bold">Welcome back, {user.name}!</h1>
          <p className="mt-2 opacity-90">Complete your profile to get better matches.</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <button className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-primary hover:bg-white/90">Complete Profile</button>
            <button className="rounded-md border border-white/40 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10">Browse Matches</button>
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{s.label}</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-soft text-primary"><s.icon className="h-4 w-4" /></span>
              </div>
              <div className="mt-3 font-display text-3xl font-bold text-ink">{s.value}</div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft lg:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-ink">Account Information</h2>
              <button className="flex items-center gap-1 text-sm text-primary hover:underline"><Settings className="h-4 w-4" /> Edit</button>
            </div>
            <dl className="grid gap-4 sm:grid-cols-2">
              <div><dt className="text-xs uppercase tracking-wider text-muted-foreground">Name</dt><dd className="mt-1 font-medium text-ink">{user.name}</dd></div>
              <div><dt className="text-xs uppercase tracking-wider text-muted-foreground">Email</dt><dd className="mt-1 font-medium text-ink">{user.email}</dd></div>
              <div><dt className="text-xs uppercase tracking-wider text-muted-foreground">Plan</dt><dd className="mt-1 font-medium text-primary">Free</dd></div>
              <div><dt className="text-xs uppercase tracking-wider text-muted-foreground">Member Since</dt><dd className="mt-1 font-medium text-ink">Today</dd></div>
            </dl>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
            <h2 className="font-display text-xl font-semibold text-ink">Upgrade Plan</h2>
            <p className="mt-2 text-sm text-muted-foreground">Unlock unlimited matches and premium features.</p>
            <button className="mt-4 w-full rounded-md bg-gradient-brand py-2.5 text-sm font-semibold text-primary-foreground">View Packages</button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default DashboardPage;
