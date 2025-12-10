import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "FX-Sage | Frax + KRWQ Agent",
  description: "Global FX-hedged remittance with yield on Fraxtal.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-b from-slate-900 via-black to-slate-950 text-slate-50">
        {children}
      </body>
    </html>
  );
}

