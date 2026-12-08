import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SocialLayer by Juicer — Unified White-Label Social Media API Sandbox",
  description:
    "Interactive white-label social aggregation, 13-network publishing, and brand listening API sandbox for B2B platforms.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 selection:bg-indigo-500/20">
        {children}
      </body>
    </html>
  );
}
