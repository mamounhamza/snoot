import "@fontsource/bodoni-moda/latin-800.css";
import "@fontsource/bodoni-moda/latin-ext-800.css";
import "@fontsource/familjen-grotesk/latin-400.css";
import "@fontsource/familjen-grotesk/latin-600.css";
import "@fontsource/familjen-grotesk/latin-ext-400.css";
import "@fontsource/familjen-grotesk/latin-ext-600.css";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import { app } from "@/config/app";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { currentUser } from "@/server/session";
import { hasDemoData } from "@/server/demo";

// Every page reads the database, so none are built ahead of time. The build must work without one.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(app.url),
  title: { default: `${app.name}: ${app.tagline}`, template: `%s | ${app.name}` },
  description: app.description,
  applicationName: app.name,
  appleWebApp: { capable: true, title: app.name, statusBarStyle: "default" },
  icons: { icon: "/icon.svg", apple: "/icons/180" },
  openGraph: { siteName: app.name, type: "website" },
};

export const viewport: Viewport = { themeColor: "#ffffff", viewportFit: "cover" };

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const user = await currentUser();
  return (
    <html lang="en">
      <body className={`flex min-h-dvh flex-col ${user ? "pb-24 md:pb-0" : ""}`}>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:p-3">
          Skip to content
        </a>
        {(await hasDemoData()) && (
          <p className="bg-ink px-4 py-2 text-center text-sm font-semibold text-paper">
            Demo data: the people and votes here are made up.
          </p>
        )}
        <Navigation signedIn={user !== null} />
        <main id="main" className="flex-1 overflow-x-clip">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
