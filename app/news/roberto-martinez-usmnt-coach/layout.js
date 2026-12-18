
export const metadata = {
  title:
    "Roberto Martínez Is the USMNT’s New Coach: A Practical Choice With Real Risk | US11",

  description:
    "Roberto Martínez is set to take charge of the USMNT after leaving Portugal. His international experience brings promise, but questions remain about his ability to take the United States to the next level.",

  alternates: {
    canonical:
      "https://www.us11fc.com/news/roberto-martinez-usmnt-coach",
  },

  openGraph: {
    title:
      "Roberto Martínez Is the USMNT’s New Coach. It’s a Practical Choice That Still Carries Real Risk.",

    description:
      "The former Belgium and Portugal manager brings international experience to the United States, but questions remain over whether he can take the USMNT to the next level.",

    url: "https://www.us11fc.com/news/roberto-martinez-usmnt-coach",

    siteName: "US11 Football Club",

    images: [
      {
        url: "https://assets.goal.com/images/v3/imago-sport-1079100261/crop/MM5DGMBUGE5DCNZRGE5G433XMU5DAORRGU4A====/imago-image.jpeg?auto=webp&format=pjpg&width=2048&quality=60",
        width: 2048,
        alt: "Roberto Martínez, USMNT head coach",
      },
    ],

    locale: "en_US",
    type: "article",
    publishedTime: "2026-12-18",
    authors: ["Mio Ristić"],
    section: "USMNT",
    tags: [
      "USMNT",
      "Roberto Martínez",
      "United States Soccer",
      "Concacaf Nations League",
      "World Cup 2026",
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Roberto Martínez Is the USMNT’s New Coach | US11",

    description:
      "A practical appointment for the United States, but does Roberto Martínez have what it takes to take the USMNT to the next level?",

    images: [
      "https://assets.goal.com/images/v3/imago-sport-1079100261/crop/MM5DGMBUGE5DCNZRGE5G433XMU5DAORRGU4A====/imago-image.jpeg?auto=webp&format=pjpg&width=2048&quality=60",
    ],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "NewsArticle",

  headline:
    "Roberto Martínez Is the USMNT’s New Coach. It’s a Practical Choice That Still Carries Real Risk.",

  description:
    "The former Belgium and Portugal manager brings international experience to the United States, but questions remain over whether he can take the USMNT to the next level.",

  image: [
    "https://assets.goal.com/images/v3/imago-sport-1079100261/crop/MM5DGMBUGE5DCNZRGE5G433XMU5DAORRGU4A====/imago-image.jpeg?auto=webp&format=pjpg&width=2048&quality=60",
  ],

  datePublished: "2026-12-18",
  dateModified: "2026-12-18",

  author: {
    "@type": "Person",
    name: "Mio Ristić",
  },

  publisher: {
    "@type": "Organization",
    name: "US11 Football Club",
    logo: {
      "@type": "ImageObject",
      url: "https://www.us11fc.com/logo.png",
    },
  },

  mainEntityOfPage: {
    "@type": "WebPage",
    "@id":
      "https://www.us11fc.com/news/roberto-martinez-usmnt-coach",
  },

  articleSection: "USMNT",

  keywords: [
    "Roberto Martínez",
    "USMNT",
    "United States national soccer team",
    "USMNT head coach",
    "Concacaf Nations League",
    "US Soccer",
  ],
};

export default function RobertoMartinezLayout({ children }) {
  return (
    <>
      {children}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema),
        }}
      />
    </>
  );
}
