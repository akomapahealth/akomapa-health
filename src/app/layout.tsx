import localFont from "next/font/local";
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

// Two families (see docs/redesign/TYPOGRAPHY_EXPLORATION.md):
// Newsreader (opsz+wght) for display, quotes and numerals; Instrument Sans for UI and body.
const newsreader = localFont({
  src: [{ path: "../fonts/newsreader/Newsreader-Variable.woff2", weight: "300 500", style: "normal" }],
  variable: "--font-newsreader",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

// Italic is a separate family so it can skip preload; opsz is pinned at 48.
const newsreaderItalic = localFont({
  src: [{ path: "../fonts/newsreader/Newsreader-Italic-Display.woff2", weight: "300 500", style: "italic" }],
  variable: "--font-newsreader-italic",
  display: "swap",
  preload: false,
  adjustFontFallback: "Times New Roman",
});

const instrumentSans = localFont({
  src: [{ path: "../fonts/instrument-sans/InstrumentSans-Variable.woff2", weight: "400 600", style: "normal" }],
  variable: "--font-instrument-sans",
  display: "swap",
  adjustFontFallback: "Arial",
});

// Neither family draws the Akan open vowels. These tiny Noto subsets sit first in
// each stack and only claim (and only download for) ɛ ɔ Ɛ Ɔ. Literals: next/font requires them.
const akanSerif = localFont({
  src: [
    { path: "../fonts/akan-supplement/NotoSerif-Akan.woff2", weight: "100 900", style: "normal" },
    { path: "../fonts/akan-supplement/NotoSerif-Italic-Akan.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-akan-serif",
  declarations: [{ prop: "unicode-range", value: "U+0186, U+0190, U+0254, U+025B" }],
  preload: false,
  adjustFontFallback: false,
});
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
    other: [
      { rel: 'manifest', url: '/site.webmanifest' },
    ],
  },
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    siteName: SITE_NAME,
    // Routes without their own metadata get the generated brand card, never
    // the homepage screenshot, so a page can't masquerade as the homepage.
    images: [defaultSocialImage()],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [{ url: defaultSocialImage().url, alt: defaultSocialImage().alt }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const siteJsonLd = [buildOrganizationJsonLd(), buildWebsiteJsonLd()];

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SITE_INTRO_SCRIPT }} />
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
          newsreader.variable,
          newsreaderItalic.variable,
          instrumentSans.variable,
          akanSerif.variable,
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
