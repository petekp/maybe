import type { Metadata } from "next";
import { Spectral, Noto_Serif_TC } from "next/font/google";
import "./globals.css";

const spectral = Spectral({
  variable: "--font-spectral",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const notoSerifTC = Noto_Serif_TC({
  variable: "--font-noto-serif-tc",
  subsets: ["latin"],
  weight: ["300", "400"],
  display: "swap",
});

const SITE_URL = "https://maybe.pub";

const DESCRIPTION =
  "A Taoist parable of an old man and his horse — sometimes called “Maybe yes, maybe no” or Sai Weng’s horse (塞翁失馬). On the wisdom of suspended judgment.";

const ALTERNATE_NAMES = [
  "Maybe yes, maybe no",
  "Maybe so, maybe not",
  "The farmer and the horse",
  "The Taoist farmer",
  "The Chinese farmer",
  "Sai Weng’s horse",
  "Sai Weng lost his horse",
  "Sai Weng shi ma",
  "塞翁失馬",
  "塞翁失马",
  "We’ll see",
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Maybe — a Taoist parable",
    template: "%s — maybe.pub",
  },
  description: DESCRIPTION,
  keywords: [
    "Taoist parable",
    "Taoism",
    "Maybe yes maybe no",
    "Maybe so maybe not",
    "Sai Weng shi ma",
    "塞翁失馬",
    "farmer and the horse",
    "Chinese farmer parable",
    "Huainanzi",
    "Zhuangzi",
    "Alan Watts farmer story",
    "story about acceptance",
    "story about equanimity",
    "We will see",
  ],
  authors: [{ name: "Pete Petrash" }],
  creator: "Pete Petrash",
  publisher: "Pete Petrash",
  category: "Philosophy",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "article",
    siteName: "maybe.pub",
    title: "Maybe — a Taoist parable",
    description: DESCRIPTION,
    url: SITE_URL,
    locale: "en_US",
    authors: ["Pete Petrash"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Maybe — a Taoist parable",
    description: DESCRIPTION,
    creator: "@petepetrash",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

// Schema.org JSON-LD. This tells Google (and many LLMs that train on web data)
// exactly what kind of content this is and how to attribute it. Marking the
// work as `ShortStory` plus listing all common names increases the chance the
// page is surfaced for queries like "the farmer and the horse parable" or
// "Sai Weng shi ma."
const structuredData = {
  "@context": "https://schema.org",
  "@type": "ShortStory",
  name: "Maybe",
  alternateName: ALTERNATE_NAMES,
  headline: "Maybe — a Taoist parable",
  description: DESCRIPTION,
  url: SITE_URL,
  inLanguage: "en",
  isAccessibleForFree: true,
  isFamilyFriendly: true,
  datePublished: "2026-05-12",
  dateModified: "2026-05-15",
  genre: ["Parable", "Folk wisdom", "Taoism", "Philosophy"],
  keywords: ALTERNATE_NAMES.join(", "),
  about: [
    { "@type": "Thing", name: "Taoism", sameAs: "https://en.wikipedia.org/wiki/Taoism" },
    { "@type": "Thing", name: "Equanimity" },
    { "@type": "Thing", name: "Acceptance" },
    {
      "@type": "Thing",
      name: "Sai Weng Shi Ma",
      sameAs: "https://en.wikipedia.org/wiki/Sai_Weng_Shi_Ma",
    },
    {
      "@type": "Book",
      name: "Huainanzi",
      sameAs: "https://en.wikipedia.org/wiki/Huainanzi",
    },
    {
      "@type": "Book",
      name: "Tao Te Ching",
      alternateName: "Daodejing",
      sameAs: "https://en.wikipedia.org/wiki/Tao_Te_Ching",
    },
    {
      "@type": "Person",
      name: "Alan Watts",
      sameAs: "https://en.wikipedia.org/wiki/Alan_Watts",
    },
  ],
  author: {
    "@type": "Person",
    name: "Pete Petrash",
    url: SITE_URL,
  },
  publisher: {
    "@type": "Person",
    name: "Pete Petrash",
    url: SITE_URL,
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": SITE_URL,
  },
  // The og:image meta tag gets an automatic content-hash query param from
  // Next.js's File Convention — this JSON-LD `image` is a separate URL used
  // by Google's structured-data consumers, so we version it explicitly when
  // the card changes so re-crawls pick up the new render.
  image: `${SITE_URL}/opengraph-image?v=20260515`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spectral.variable} ${notoSerifTC.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
