import { Link, useNavigate } from "react-router-dom";
import { useState, type FormEvent } from "react";
import { AuthShell, Field, SubmitButton } from "@/components/auth-shell";
import { setUser } from "@/lib/demo-auth";

/* export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Login — MatriLab" }, { name: "description", content: "Sign in to your MatriLab account." }] }),
  component: LoginPage,
}); */

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("demo@matrilab.com");
  const [password, setPassword] = useState("demo1234");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) { setError("Please enter email and password."); return; }
    setLoading(true);
    setTimeout(() => {
      setUser({ name: email.split("@")[0], email });
      navigate("/dashboard");
    }, 500);
  };

  return (
    <AuthShell
      title="Welcome Back"
      subtitle="Sign in to continue your journey of love"
      footer={<>Don't have an account? <Link to="/register" className="font-semibold text-primary hover:underline">Register</Link></>}
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <Field label="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <Field label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-muted-foreground">
            <input type="checkbox" className="accent-[oklch(0.62_0.27_348)]" /> Remember me
          </label>
          <Link to="/forgot-password" className="font-semibold text-primary hover:underline">Forgot password?</Link>
        </div>
        {error && <div className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</div>}
        <div className="rounded-md border border-dashed border-primary/40 bg-brand-soft/40 px-3 py-2 text-xs text-muted-foreground">
          <strong className="text-primary">Demo:</strong> any email + password works, or use the prefilled values.
        </div>
        <SubmitButton loading={loading}>Sign In</SubmitButton>
      </form>
    </AuthShell>
  );
}

export default LoginPage;
