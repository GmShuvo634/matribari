import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import type { ReactNode } from "react";

export function AuthShell({ title, subtitle, children, footer }: { title: string; subtitle?: string; children: ReactNode; footer?: ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-soft/40 p-4">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-soft via-background to-brand-soft" />
      <div className="w-full max-w-md rounded-3xl border border-border bg-card p-8 shadow-card">
        <Link to="/" className="mb-6 flex items-center justify-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-brand text-white">
            <Heart className="h-5 w-5 fill-current" />
          </div>
          <div className="font-display text-2xl font-bold">
            <span className="text-ink">Matri</span><span className="text-gradient-brand">Lab</span>
          </div>
        </Link>
        <h1 className="text-center font-display text-3xl font-bold text-ink">{title}</h1>
        {subtitle && <p className="mt-2 text-center text-sm text-muted-foreground">{subtitle}</p>}
        <div className="mt-6">{children}</div>
        {footer && <div className="mt-6 text-center text-sm text-muted-foreground">{footer}</div>}
      </div>
    </div>
  );
}

export function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink">{label}</span>
      <input
        {...props}
        className="w-full rounded-md border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
      />
    </label>
  );
}

export function SubmitButton({ children, loading }: { children: ReactNode; loading?: boolean }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="w-full rounded-md bg-gradient-brand py-3 text-sm font-semibold text-primary-foreground shadow-card transition hover:opacity-90 disabled:opacity-60"
    >
      {loading ? "Please wait..." : children}
    </button>
  );
}
