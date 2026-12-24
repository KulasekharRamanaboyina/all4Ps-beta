import "./globals.css";
import type { Metadata } from "next";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollTopButton from "./components/ScrollTopButton";
import VisibilityTitle from "./components/VisibilityTitle";
import Script from "next/script";
import { Inter, Manrope } from "next/font/google";
import ParticleBackground from "./components/ParticleBackground";

/* ================= FONT SETUP (FIXED) ================= */
const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
  variable: "--font-manrope",
});

/* ================= METADATA -added ================= */
export const metadata: Metadata = {
  metadataBase: new URL("https://www.all4ps.co"),

  title: {
    default: "all4Ps | B2B Growth & Marketing Strategy Agency",
    template: "%s | all4Ps",
  },
  description:
    "We help SaaS, tech, and industrial companies drive pipeline and revenue through intentional B2B marketing.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "all4Ps | B2B Growth & Marketing Strategy Agency",
    description:
      "We help SaaS, tech, and industrial companies drive pipeline and revenue through intentional B2B marketing.",
    url: "https://www.all4ps.co",
    siteName: "all4Ps",
    type: "website",
    images: [
      {
        url: "https://www.all4ps.co/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
  },

  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
    const isProduction = process.env.NODE_ENV === "production";
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className="font-sans relative bg-[#05030A] text-white overflow-x-hidden">
       {isProduction && (
  <>
    <Script id="gtm" strategy="afterInteractive">
      {`
        (function(w,d,s,l,i){w[l]=w[l]||[];
        w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});
        var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
        j.async=true;
        j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
        f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','GTM-MQ34XNL7');
      `}
    </Script>

    <noscript>
      <iframe
        src="https://www.googletagmanager.com/ns.html?id=GTM-MQ34XNL7"
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
      />
    </noscript>
  </>
)}
        <ParticleBackground />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=27233108489626598&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {/* ================= Google Analytics ================= */}
      {isProduction && (
  <>
    <Script
      src="https://www.googletagmanager.com/gtag/js?id=G-WF2VTZ5Z21"
      strategy="afterInteractive"
    />

    <Script id="google-analytics" strategy="afterInteractive">
      {`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-WF2VTZ5Z21');
      `}
    </Script>
  </>
)}
        {/* ================= Meta Pixel ================= */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');

    fbq('init', '27233108489626598');
    fbq('track', 'PageView');
  `}
        </Script>

        {/* ================= Header ================= */}
        <Navbar />
        <VisibilityTitle />

        {/* ================= Page Content ================= */}
        <main className="pt-2">{children}</main>

        <ScrollTopButton />
        <Footer />

        {/* ================= Organization Schema ================= */}

        <Script
          id="organization-schema"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "all4Ps",
              url: "https://www.all4ps.co",
              logo: "https://www.all4ps.co/images/logo-black.png",
              description:
                "all4Ps is a B2B growth and marketing strategy agency helping SaaS, tech, and industrial companies drive pipeline and revenue.",
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "Business Inquiries",
                email: "grow@all4ps.co",
              },
              address: {
                "@type": "PostalAddress",
                addressCountry: "India",
              },
              sameAs: [
                "https://www.linkedin.com/company/all4ps",
                "https://www.instagram.com/all4ps",
                "https://twitter.com/all4ps",
                "https://www.facebook.com/all4ps",
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
