import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";
import { AuthShell } from "@/components/auth/auth-shell";

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      title="Forgot password"
      description="We'll send a reset link if an account exists for that email."
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
