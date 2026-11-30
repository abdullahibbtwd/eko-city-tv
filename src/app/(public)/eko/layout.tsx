import { DM_Sans, Fraunces } from "next/font/google";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-eko-display",
});

const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-eko-body",
});

export default function EkoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${display.variable} ${body.variable} flex flex-1 flex-col`}
      style={
        {
          "--brand-primary": "#166534",
          "--brand-accent": "#86efac",
          "--brand-surface": "#f0fdf4",
          "--brand-ink": "#14532d",
          "--brand-border": "#bbf7d0",
          "--background": "var(--brand-surface)",
          "--foreground": "var(--brand-ink)",
          "--primary": "var(--brand-primary)",
          "--primary-foreground": "#ffffff",
          "--border": "var(--brand-border)",
          fontFamily: "var(--font-eko-body), sans-serif",
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}
