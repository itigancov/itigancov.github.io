import "./globals.css";
import { NEW_TAB_HINT_ID } from "@/components/external-link";
import { PrintContextProvider } from "@/context/PrintContext";
import { CV_DATA } from "@/data/cv";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import React from "react";

const fontSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans"
});

const fontMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono"
});

const title = `${CV_DATA.name} — ${CV_DATA.role}`;

export const metadata: Metadata = {
  metadataBase: new URL("https://itigancov.github.io"),
  title,
  description: CV_DATA.description,
  openGraph: {
    type: "profile",
    url: "/",
    title,
    description: CV_DATA.description
  },
  twitter: { card: "summary_large_image" }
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
          fontSans.variable,
          fontMono.variable
        )}
      >
        <PrintContextProvider>
          <main className='mx-auto flex w-full max-w-2xl flex-col gap-16 px-5 py-12 sm:px-8 md:py-20 print:max-w-none print:gap-8 print:p-12'>
            {children}
          </main>
        </PrintContextProvider>
        <span id={NEW_TAB_HINT_ID} hidden>
          Opens in a new tab
        </span>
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
