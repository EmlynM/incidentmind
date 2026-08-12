import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "IncidentMind | AI Incident Response Agent",
  description: "Your incident response agent with a memory.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-[#0a0a0f] text-slate-200 antialiased h-screen flex overflow-hidden`}>
        <Sidebar />
        <main className="flex-1 overflow-y-auto bg-gradient-to-br from-[#0a0a0f] to-[#12121a]">
          {children}
        </main>
      </body>
    </html>
  );
}
