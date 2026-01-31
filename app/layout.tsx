import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { ClerkProvider } from "@clerk/nextjs";
import { ToastProvider } from "@/components/providers/toaster-providers";
import { ConfettiProvider } from "@/components/providers/confett-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "LMS App",
  description: "Learning Management System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" className={inter.variable}>
        <body className={`min-h-screen bg-background font-sans text-foreground antialiased ${inter.className}`}>
          <ConfettiProvider />
          <ToastProvider />

          {/* App shell wrapper (optional but recommended for premium feel) */}
          <div className="min-h-screen app-shell">{children}</div>
        </body>
      </html>
    </ClerkProvider>
  );
}
