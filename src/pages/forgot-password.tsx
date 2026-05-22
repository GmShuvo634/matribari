import { Link } from "react-router-dom";
import { useState, type FormEvent } from "react";
import { AuthShell, Field, SubmitButton } from "@/components/auth-shell";

/* export const Route = createFileRoute("/forgot-password")({
  head: () => ({ meta: [{ title: "Forgot Password — MatriLab" }] }),
  component: ForgotPage,
}); */

function ForgotPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setSent(true); setLoading(false); }, 500);
  };

  return (
    <AuthShell
      title="Reset Password"
      subtitle="Enter your email and we'll send you a reset link"
      footer={<><Link to="/login" className="font-semibold text-primary hover:underline">Back to sign in</Link></>}
    >
      {sent ? (
        <div className="rounded-md bg-brand-soft/60 p-4 text-center text-sm text-ink">
          If an account exists for <strong>{email}</strong>, a reset link has been sent.
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-4">
          <Field label="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <SubmitButton loading={loading}>Send Reset Link</SubmitButton>
        </form>
      )}
    </AuthShell>
  );
}

export default ForgotPage;
