import type { Metadata, Viewport } from "next";
import { GoogleTagManager } from "@/components/analytics/GoogleTagManager";
import "lenis/dist/lenis.css";
import "@/styles/tokens.css";
import "@/styles/base.css";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MotionController } from "@/components/motion/MotionController";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { TrackClicks } from "@/components/motion/TrackClicks";
import { practice, SITE_URL } from "@/content/site";
import { gelasio, hankenGrotesk } from "@/lib/fonts";
import styles from "./layout.module.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: practice.name,
  formatDetection: { telephone: false },
  // Google Business Profile website verification.
  other: {
    "business-profile-verification": [
      "fDRFY0PNoUDMPlIA0qIcfEIP9PrCPlSF_5tkwi95l2s",
      "zNFYP2FoRGf6k-nBfLpsPnHelR_0DCM55HAO4nulu5w",
      "tJTc625Kmzcp1eWnz_3rwBY4sdHwloaXxJpxZDg6qvY",
      "xKc4XcxC9Z29QbNb2E7tHdli1M0NDr9rGA-5U7G9Ou0",
      "JonoHTUtOHnJFlrF30108KQno0-6xXdn3bOYLMOF4BE",
      "VS7NCi1by9lcHP5pB225McDSzoxSR5Ap8TuNzKY68IA",
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-US" className={`${gelasio.variable} ${hankenGrotesk.variable}`}>
      {/* Browser extensions (e.g. ColorZilla's cz-shortcut-listen) add attributes to <body>
          before React hydrates; this only silences that attribute mismatch on this element. */}
      <body suppressHydrationWarning>
        <a href="#main" className={styles.skipLink}>
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className={styles.main}>
          {children}
        </main>
        <SiteFooter />
        <MobileActionBar />
        <SmoothScroll />
        <MotionController />
        <TrackClicks />
        <GoogleTagManager />
      </body>
    </html>
  );
}
