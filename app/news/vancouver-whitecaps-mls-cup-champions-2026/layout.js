
export const metadata = {
  title: "Vancouver Whitecaps Are MLS Cup Champions for the First Time in Club History | US11",
  description:
    "Mathías Laborda scored the decisive goal as Vancouver Whitecaps defeated the New England Revolution 1-0 at BC Place to win their first MLS Cup title.",
  alternates: {
    canonical:
      "https://www.us11fc.com/news/vancouver-whitecaps-mls-cup-champions-2026",
  },
  openGraph: {
    title:
      "Vancouver Whitecaps Are MLS Cup Champions for the First Time in Club History",
    description:
      "Mathías Laborda scored in the second half as Vancouver defeated New England 1-0 at BC Place to claim the first MLS Cup title in club history.",
    url: "https://www.us11fc.com/news/vancouver-whitecaps-mls-cup-champions-2026",
    siteName: "US11",
    type: "article",
    publishedTime: "2026-12-19",
    authors: ["Mio Ristić"],
    images: [
      {
        url: "https://static01.nyt.com/athletic/uploads/wp/2026/12/18225326/GettyImages-2310614274-1024x683.jpg?width=1440&quality=70&auto=webp",
        width: 1440,
        alt: "Vancouver Whitecaps celebrate winning the 2026 MLS Cup",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Vancouver Whitecaps Are MLS Cup Champions for the First Time in Club History",
    description:
      "Vancouver Whitecaps defeat New England Revolution 1-0 to win their first MLS Cup title.",
    images: [
      "https://static01.nyt.com/athletic/uploads/wp/2026/12/18225326/GettyImages-2310614274-1024x683.jpg?width=1440&quality=70&auto=webp",
    ],
  },
};

export default function Layout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline:
      "Vancouver Whitecaps Are MLS Cup Champions for the First Time in Club History",
    description:
      "Mathías Laborda scored the decisive goal as Vancouver Whitecaps defeated the New England Revolution 1-0 at BC Place to win their first MLS Cup title.",
    image: [
      "https://static01.nyt.com/athletic/uploads/wp/2026/12/18225326/GettyImages-2310614274-1024x683.jpg?width=1440&quality=70&auto=webp",
    ],
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    author: {
      "@type": "Person",
      name: "Mio Ristić",
    },
    publisher: {
      "@type": "Organization",
      name: "US11",
      logo: {
        "@type": "ImageObject",
        url: "https://www.us11fc.com/logo.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":
        "https://www.us11fc.com/news/vancouver-whitecaps-mls-cup-champions-2026",
    },
    articleSection: "MLS News",
    keywords: [
      "Vancouver Whitecaps",
      "MLS Cup 2026",
      "New England Revolution",
      "Mathías Laborda",
      "MLS",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
