import { SignUpForm } from "@/components/auth/sign-up-form";
import { AuthShell } from "@/components/auth/auth-shell";

export default function SignUpPage() {
  return (
    <AuthShell
      title="Create an account"
      description="One account works for both EKO TV and City TV."
    >
      <SignUpForm />
    </AuthShell>
  );
}
