import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/cormorant-garamond/wght.css";
import "./globals.css";

import type { Metadata, Viewport } from "next";
import { AnimateUIProvider } from "@animate-ui/react/provider";
import { LanguageProvider } from "@/components/providers/language-provider";
import { SkipLink } from "@/components/layout/skip-link";
import { PORTRAIT_PATH } from "@/lib/site";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

const title = "Nguyễn Hồ Đức Huy | Hotel Receptionist & Hospitality Professional";
const description =
  "Portfolio of Nguyen Ho Duc Huy — a hospitality professional with hands-on restaurant and hotel experience, seeking Front Desk and Night Receptionist opportunities in Viet Nam.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Nguyễn Hồ Đức Huy",
  },
  description,
  applicationName: "Nguyen Ho Duc Huy — Hospitality Portfolio",
  authors: [{ name: "Nguyen Ho Duc Huy" }],
  creator: "Nguyen Ho Duc Huy",
  keywords: [
    "Nguyen Ho Duc Huy",
    "Hotel Receptionist",
    "Night Receptionist",
    "Front Desk",
    "Hospitality",
    "Hotel portfolio",
    "Viet Nam hospitality",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "/",
    siteName: "Nguyen Ho Duc Huy — Hospitality Portfolio",
    title,
    description,
    images: [
      {
        url: PORTRAIT_PATH,
        width: 1024,
        height: 1024,
        alt: "Portrait of Nguyen Ho Duc Huy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [PORTRAIT_PATH],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F4F0E8",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <AnimateUIProvider reducedMotion="user">
          <LanguageProvider>
            <SkipLink />
            {children}
          </LanguageProvider>
        </AnimateUIProvider>
      </body>
    </html>
  );
}
