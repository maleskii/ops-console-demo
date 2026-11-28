import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Sidebar } from "@/components/Sidebar";
import { COMPANY } from "@/lib/data";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ops Console demo",
  description:
    "Demo of an internal operations console: P&L by channel, inventory cover, customer onboarding and monthly close. Fictitious data.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full">
        <div className="bg-brand px-4 py-1.5 text-center text-xs font-medium text-white">
          Demo with fictitious data. No real company or customer is shown.
        </div>
        <div className="mx-auto flex max-w-7xl flex-col md:flex-row">
          <aside className="md:sticky md:top-0 md:h-screen md:w-64 md:shrink-0 md:border-r md:border-line">
            <div className="px-6 pb-4 pt-6">
              <div className="text-xs font-semibold uppercase tracking-widest text-brand">Ops Console</div>
              <div className="text-lg font-bold">{COMPANY}</div>
            </div>
            <Sidebar />
          </aside>
          <main className="min-w-0 flex-1 px-4 py-6 md:px-8 md:py-8">{children}</main>
        </div>
      </body>
    </html>
  );
}
