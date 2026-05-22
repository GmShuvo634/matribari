import { Link, useNavigate } from "react-router-dom";
import { useState, type FormEvent } from "react";
import { AuthShell, Field, SubmitButton } from "@/components/auth-shell";
import { setUser } from "@/lib/demo-auth";

/* export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Register — MatriLab" }, { name: "description", content: "Create your MatriLab account." }] }),
  component: RegisterPage,
}); */

function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const upd = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [k]: e.target.value });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.email || !form.password) { setError("All fields are required."); return; }
    if (form.password.length < 6) { setError("Password must be at least 6 characters."); return; }
    if (form.password !== form.confirm) { setError("Passwords do not match."); return; }
    setLoading(true);
    setTimeout(() => {
      setUser({ name: form.name, email: form.email });
      navigate("/dashboard");
    }, 500);
  };

  return (
    <AuthShell
      title="Create Account"
      subtitle="Begin your journey to find your perfect match"
      footer={<>Already have an account? <Link to="/login" className="font-semibold text-primary hover:underline">Sign in</Link></>}
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <Field label="Full Name" value={form.name} onChange={upd("name")} required />
        <Field label="Email Address" type="email" value={form.email} onChange={upd("email")} required />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Password" type="password" value={form.password} onChange={upd("password")} required />
          <Field label="Confirm" type="password" value={form.confirm} onChange={upd("confirm")} required />
        </div>
        <label className="flex items-start gap-2 text-xs text-muted-foreground">
          <input type="checkbox" required className="mt-0.5 accent-[oklch(0.62_0.27_348)]" />
          <span>I agree to the <a href="#" className="text-primary hover:underline">Terms</a> and <a href="#" className="text-primary hover:underline">Privacy Policy</a>.</span>
        </label>
        {error && <div className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</div>}
        <SubmitButton loading={loading}>Create Account</SubmitButton>
      </form>
    </AuthShell>
  );
}

export default RegisterPage;
