import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { twoFactor } from "better-auth/plugins";
import { env } from "@/lib/env";
import { hashPassword, verifyPassword } from "@/lib/password";
import { prisma } from "@/lib/prisma";

/**
 * TODO: Switch email sending from console stubs to Resend
 * using env.RESEND_API_KEY and env.EMAIL_FROM.
 */
async function sendEmailStub(kind: string, to: string, url: string) {
  console.log(`\n[email stub:${kind}] to=${to}\n${url}\n`);
}

export const auth = betterAuth({
  appName: "EKO TV / City TV",
  baseURL: env.BETTER_AUTH_URL,
  secret: env.BETTER_AUTH_SECRET,
  database: prismaAdapter(prisma, { provider: "postgresql" }),
  user: {
    additionalFields: {
      phone: {
        type: "string",
        required: false,
        input: true,
      },
      status: {
        type: "string",
        required: false,
        defaultValue: "ACTIVE",
        input: false,
      },
    },
  },
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 10,
    requireEmailVerification: true,
    password: {
      hash: hashPassword,
      verify: verifyPassword,
    },
    sendResetPassword: async ({ user, url }) => {
      // TODO: Switch to Resend
      await sendEmailStub("password-reset", user.email, url);
    },
  },
  emailVerification: {
    sendOnSignUp: true,
    sendVerificationEmail: async ({ user, url }) => {
      // TODO: Switch to Resend
      await sendEmailStub("email-verification", user.email, url);
    },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 14, // 14 days
    updateAge: 60 * 60 * 24, // refresh expiry once per day of activity
  },
  rateLimit: {
    enabled: true,
    window: 60,
    max: 100,
    storage: "memory",
  },
  plugins: [
    twoFactor({
      issuer: "EKO TV / City TV",
    }),
    nextCookies(), // must be last
  ],
});

export type Session = typeof auth.$Infer.Session;
