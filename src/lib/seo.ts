import type { Metadata } from "next";
import { dict, type Lang } from "@/lib/i18n";

export const SITE_URL = "https://sapastay.ai.id";
export const PUBLIC_EMAIL = "halo@sapastay.ai.id";
export const SIGNUP_URL = "https://app.sapastay.ai.id/signup";

export const SITE_TITLES: Record<Lang, string> = {
  en: "sapastay — WhatsApp AI Receptionist for Hotels & Villas",
  id: "sapastay — AI WhatsApp untuk Hotel, Villa & Resort",
};

export const SITE_DESCRIPTIONS: Record<Lang, string> = {
  en: "WhatsApp AI receptionist for boutique hotels, villas & resorts in Indonesia — guests answered from your profile, with instant human takeover. Try the demo.",
  id: "Receptionist AI WhatsApp untuk hotel butik, villa & resort di Indonesia. Tamu dijawab dari profil properti Anda — tim mengambil alih kapan saja. Coba demo.",
};

const APP_DESCRIPTIONS: Record<Lang, string> = {
  en: "WhatsApp AI receptionist for boutique hotels, villas and resorts. Answers guests from the property's own profile and hands over to the team whenever a human is needed.",
  id: "Receptionist AI WhatsApp untuk hotel butik, villa, dan resort. Menjawab tamu dari profil properti sendiri dan menyerahkan ke tim kapan pun manusia dibutuhkan.",
};

/** Brand tagline, mirrored from dict[lang].hero (titleA + titleEm). */
const SLOGANS: Record<Lang, string> = {
  en: "Warm welcomes, every stay.",
  id: "Sambutan hangat, di setiap inap.",
};

const FEATURE_LISTS: Record<Lang, string[]> = {
  en: [
    "Answers guests on WhatsApp from your property profile — never invented",
    "Maps pin and booking link inside replies",
    "Shared inbox with instant human takeover",
    "Optional live availability via your PMS (Complete plan)",
  ],
  id: [
    "Menjawab tamu di WhatsApp dari profil properti Anda — tidak pernah mengarang",
    "Pin Maps dan link booking di dalam balasan",
    "Inbox bersama dengan tim yang mengambil alih kapan saja",
    "Ketersediaan live via PMS opsional (paket Lengkap)",
  ],
};

/** Trial + prepaid terms, mirrored from dict[lang].pricing (notes + prepaid). */
const OFFER_NOTES: Record<Lang, string> = {
  en: "14-day free trial with a one-time Rp50,000 AI credit, no credit card required. Prepay 3, 6 or 12 months for 5%, 10% or 15% off the monthly platform fee; the monthly AI credit stays included for every prepaid month.",
  id: "Uji coba gratis 14 hari dengan kredit AI Rp50.000 sekali pakai, tanpa kartu kredit. Bayar di muka 3, 6, atau 12 bulan untuk diskon 5%, 10%, atau 15% dari biaya bulanan; kredit AI bulanan tetap termasuk di setiap bulan prabayar.",
};

const KEYWORDS: Record<Lang, string[]> = {
  en: [
    "WhatsApp AI receptionist",
    "hotel WhatsApp automation",
    "AI front desk for hotels",
    "villa guest messaging",
    "WhatsApp chatbot for hotels Indonesia",
  ],
  id: [
    "AI WhatsApp hotel",
    "otomatisasi WhatsApp hotel",
    "resepsionis AI hotel",
    "chatbot WhatsApp villa",
    "menjawab tamu hotel otomatis",
  ],
};

/**
 * Path for each locale. Indonesian is the primary audience, so "/" is the
 * default (ID) page and English lives under "/en". The old "/id" URL 301s to
 * "/" in middleware — it was submitted to Search Console and Bing, so it must
 * not be dropped on the floor — and "/en" mirrors the previous English path.
 */
const LOCALE_PATHS: Record<Lang, string> = {
  id: "/",
  en: "/en",
};

/** Full per-locale metadata for the landing page (canonical + hreflang). */
export function landingMetadata(lang: Lang): Metadata {
  const path = LOCALE_PATHS[lang];
  const title = SITE_TITLES[lang];
  const description = SITE_DESCRIPTIONS[lang];
  return {
    title,
    description,
    keywords: KEYWORDS[lang],
    alternates: {
      canonical: path,
      languages: {
        id: "/",
        en: "/en",
        "x-default": "/",
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "website",
      url: path,
      siteName: "sapastay",
      title,
      description,
      locale: lang === "id" ? "id_ID" : "en_US",
      images: [
        {
          url: "/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: `sapastay — ${SLOGANS[lang]}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image.png"],
    },
  };
}

const idr = (s: string) => Number(s.replace(/[^0-9]/g, ""));

/**
 * Structured data mirrored from the visible copy in lib/i18n (dict[lang]),
 * so schema always matches the rendered page in that language.
 */
export function buildJsonLd(lang: Lang) {
  const d = dict[lang];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "sapastay",
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/icon.svg`,
        slogan: SLOGANS[lang],
        description: SITE_DESCRIPTIONS[lang],
        email: PUBLIC_EMAIL,
        contactPoint: {
          "@type": "ContactPoint",
          email: PUBLIC_EMAIL,
          contactType: "customer service",
          availableLanguage: ["en", "id"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "sapastay",
        url: `${SITE_URL}/`,
        inLanguage: lang,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#app`,
        name: "sapastay",
        url: `${SITE_URL}${LOCALE_PATHS[lang]}`,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description: APP_DESCRIPTIONS[lang],
        featureList: FEATURE_LISTS[lang],
        offers: [
          {
            "@type": "Offer",
            name: d.pricing.essential.name,
            url: SIGNUP_URL,
            priceCurrency: "IDR",
            price: idr(d.pricing.essential.price),
            availability: "https://schema.org/InStock",
            description: OFFER_NOTES[lang],
          },
          {
            "@type": "Offer",
            name: d.pricing.complete.name,
            url: SIGNUP_URL,
            priceCurrency: "IDR",
            price: idr(d.pricing.complete.price),
            availability: "https://schema.org/InStock",
            description: OFFER_NOTES[lang],
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}${LOCALE_PATHS[lang]}/#faq`,
        inLanguage: lang,
        mainEntity: d.faq.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}
