import Script from "next/script";

const GTM_ID = "GTM-W726RFKJ";

/**
 * Google Tag Manager container, as supplied (Google tag snippet for this container).
 * Loaded after hydration so it never delays the first paint or LCP; events that
 * TrackClicks and ThankYouEvent push before it arrives wait in window.dataLayer and
 * are picked up when the container loads. Production builds only, so local
 * development does not send hits.
 */
export function GoogleTagManager() {
  if (process.env.NODE_ENV !== "production") return null;

  return (
    <>
      <Script id="gtm-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
      </Script>
      <Script id="gtm" src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} strategy="afterInteractive" />
    </>
  );
}
