import "./globals.css";
import { PrintContextProvider } from "@/context/PrintContext";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Inter as FontSans } from "next/font/google";
import React from "react";

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans"
});

export const metadata: Metadata = {
  title: "Igor Tigancov - CV",
  description:
    "Frontend Developer dedicated to crafting exceptional user experiences with a keen eye for detail."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          fontSans.variable
        )}
      >
        <PrintContextProvider>
          <main className='relative mx-auto scroll-my-12 space-y-14 overflow-auto p-4 md:p-16 print:p-12'>
            {children}
          </main>
        </PrintContextProvider>
        {/* Cloudflare Web Analytics. Module scripts are deferred by default. */}
        {process.env.CF_BEACON_TOKEN && (
          // eslint-disable-next-line @next/next/no-sync-scripts
          <script
            type='module'
            src='https://static.cloudflareinsights.com/beacon.min.js'
            data-cf-beacon={JSON.stringify({
              token: process.env.CF_BEACON_TOKEN
            })}
          />
        )}
      </body>
    </html>
  );
}
