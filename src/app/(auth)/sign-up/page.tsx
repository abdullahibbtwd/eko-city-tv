import { SignUpForm } from "@/components/auth/sign-up-form";
import { AuthShell } from "@/components/auth/auth-shell";

export default function SignUpPage() {
  return (
    <AuthShell
      mode="sign-up"
      title="Create your account"
      description="One account unlocks both EKO TV and The City TV."
    >
      <SignUpForm />
    </AuthShell>
  );
}
