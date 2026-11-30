import { Manrope, Space_Grotesk } from "next/font/google";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-city-display",
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-city-body",
});

export default function CityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${display.variable} ${body.variable} flex flex-1 flex-col`}
      style={
        {
          "--brand-primary": "#0369a1",
          "--brand-accent": "#7dd3fc",
          "--brand-surface": "#f0f9ff",
          "--brand-ink": "#0c4a6e",
          "--brand-border": "#bae6fd",
          "--background": "var(--brand-surface)",
          "--foreground": "var(--brand-ink)",
          "--primary": "var(--brand-primary)",
          "--primary-foreground": "#ffffff",
          "--border": "var(--brand-border)",
          fontFamily: "var(--font-city-body), sans-serif",
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}
