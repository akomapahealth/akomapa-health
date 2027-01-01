import localFont from "next/font/local";
import { headers } from "next/headers";
import { SITE_INTRO_SCRIPT } from "@/components/motion/SiteIntro";
import './globals.css';
import type { Metadata } from 'next';
import { cn } from "@/lib/utils";
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { MotionConfigProvider } from '@/components/motion/MotionConfigProvider';
import { AnnouncementProvider } from '@/components/announcement/AnnouncementProvider';
import { ConsentProvider } from '@/components/consent/ConsentProvider';
import CookieBanner from '@/components/consent/CookieBanner';
import ConsentedAnalytics from '@/components/consent/ConsentedAnalytics';
import DeferredGlobalWidgets from '@/components/global/DeferredGlobalWidgets';
import { THEME_STORAGE_KEY } from '@/config/storage-keys';
import {
  DEFAULT_DESCRIPTION,
  defaultSocialImage,
  DEFAULT_TITLE,
  SITE_NAME,
  SITE_URL,
  buildOrganizationJsonLd,
  buildWebsiteJsonLd,
  serializeJsonLd,
} from "@/lib/seo";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

// Display voice: Bricolage Grotesque (OFL, opsz+wght variable) replaces the
// heavy rounded Chillax headings. Source Serif 4 italic is a rare editorial accent.
const bricolage = localFont({
  src: [
    {
      path: "../fonts/bricolage-grotesque/BricolageGrotesque-Latin-Variable.woff2",
      weight: "200 800",
      style: "normal",
    },
  ],
  variable: "--font-bricolage",
  display: "swap",
  adjustFontFallback: "Arial",
});

const sourceSerif = localFont({
  src: [
    {
      path: "../fonts/source-serif-4/SourceSerif4-Latin-Italic-Variable.woff2",
      weight: "200 900",
      style: "italic",
    },
  ],
  variable: "--font-source-serif",
  display: "swap",
  preload: false,
  adjustFontFallback: "Times New Roman",
});

const plusJakartaSans = localFont({
  src: [
    {
      path: "../fonts/plus-jakarta-sans/PlusJakartaSans-Latin.woff2",
      weight: "300 700",
      style: "normal",
    },
  ],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

// Neither family draws the Akan open vowels. This tiny Noto Sans subset leads each stack
// and only claims (and only downloads for) ɛ ɔ Ɛ Ɔ. Literals: next/font requires them.
const akanSans = localFont({
  src: [{ path: "../fonts/akan-supplement/NotoSans-Akan.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-akan-sans",
  declarations: [{ prop: "unicode-range", value: "U+0186, U+0190, U+0254, U+025B" }],
  preload: false,
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: '%s | Akomapa Health',
    default: DEFAULT_TITLE,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  robots: { index: true, follow: true, googleBot: { 'max-image-preview': 'large' } },
  keywords: [
    'global health leadership',
    'ethical health leaders',
    'community-driven healthcare',
    'leadership education',
    'health equity',
    'global health research',
    'equitable partnerships',
    'non-communicable diseases',
  ],
  authors: [{ name: 'Akomapa Health' }],
  creator: 'Akomapa Health',
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon-32x32.png',
  },
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    siteName: SITE_NAME,
    images: [defaultSocialImage()],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [{ url: defaultSocialImage().url, alt: defaultSocialImage().alt }],
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Set by src/proxy.ts. Reading headers() makes every page render per request, which the CSP nonce requires.
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const siteJsonLd = [buildOrganizationJsonLd(), buildWebsiteJsonLd()];

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: SITE_INTRO_SCRIPT }} />
        {/* framer-motion server-renders entrance states as inline opacity:0;
            without JS that content would never appear. */}
        <noscript
          dangerouslySetInnerHTML={{
            __html:
              '<style>main [style*="opacity:0"]{opacity:1!important;transform:none!important}</style>',
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(siteJsonLd),
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          bricolage.variable,
          sourceSerif.variable,
          plusJakartaSans.variable,
          akanSans.variable
        )}
      >
        <ThemeProvider defaultTheme="system" storageKey={THEME_STORAGE_KEY}>
          <MotionConfigProvider>
            <ConsentProvider>
              {/* First in the DOM so assistive tech meets the choice before page content. */}
              <CookieBanner />
              <AnnouncementProvider>
                {children}
                <DeferredGlobalWidgets />
              </AnnouncementProvider>
              {GA_MEASUREMENT_ID && <ConsentedAnalytics gaId={GA_MEASUREMENT_ID} />}
            </ConsentProvider>
          </MotionConfigProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
