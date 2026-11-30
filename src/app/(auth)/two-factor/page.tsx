import { TwoFactorVerifyForm } from "@/components/auth/two-factor-verify-form";
import { AuthShell } from "@/components/auth/auth-shell";

export default function TwoFactorPage() {
  return (
    <AuthShell
      title="Two-factor authentication"
      description="Enter the code from your authenticator app."
    >
      <TwoFactorVerifyForm />
    </AuthShell>
  );
}
