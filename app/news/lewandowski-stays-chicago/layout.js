
export const metadata = {
  title:
    "Lewandowski Stays in Chicago: Bayern Rule Out January Return | US11",

  description:
    "Bayern Munich have ruled out a January move for Robert Lewandowski, leaving Chicago Fire with their star striker ahead of the 2027 MLS season.",

  alternates: {
    canonical:
      "https://www.us11fc.com/news/lewandowski-stays-chicago",
  },

  openGraph: {
    title:
      "Lewandowski Stays in Chicago. Bayern Closed the Door, and the Fire Get to Keep Their Star.",
    description:
      "Bayern Munich have ruled out a January move for Robert Lewandowski, leaving Chicago Fire with their star striker ahead of the 2027 MLS season.",
    url: "https://www.us11fc.com/news/lewandowski-stays-chicago",
    siteName: "US11 Football Club",
    images: [
      {
        url: "https://assets.goal.com/images/v3/getty-2306419870/crop/MM5DIMBQGA5DEMRVGA5G433XMU5DAORRGA3Q====/GettyImages-2306419870.jpg?quality=60&auto=webp&format=pjpg&width=2160",
        width: 2160,
        height: 1215,
        alt: "Robert Lewandowski",
      },
    ],
    locale: "en_US",
    type: "article",
    publishedTime: "2026-12-18T18:00:00+02:00",
    modifiedTime: "2026-12-18T18:00:00+02:00",
    authors: ["Mio Ristić"],
    section: "MLS",
    tags: [
      "Robert Lewandowski",
      "Chicago Fire",
      "Bayern Munich",
      "MLS",
      "Major League Soccer",
      "Transfer News",
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Lewandowski Stays in Chicago: Bayern Rule Out January Return",
    description:
      "Bayern Munich have ruled out a January move for Robert Lewandowski, leaving Chicago Fire with their star striker.",
    images: [
      "https://assets.goal.com/images/v3/getty-2306419870/crop/MM5DIMBQGA5DEMRVGA5G433XMU5DAORRGA3Q====/GettyImages-2306419870.jpg?quality=60&auto=webp&format=pjpg&width=2160",
    ],
  },
};

export default function ArticleLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline:
      "Lewandowski Stays in Chicago. Bayern Closed the Door, and the Fire Get to Keep Their Star.",
    description:
      "Bayern Munich have ruled out a January move for Robert Lewandowski, leaving Chicago Fire with their star striker ahead of the 2027 MLS season.",
    image: [
      "https://assets.goal.com/images/v3/getty-2306419870/crop/MM5DIMBQGA5DEMRVGA5G433XMU5DAORRGA3Q====/GettyImages-2306419870.jpg?quality=60&auto=webp&format=pjpg&width=2160",
    ],
    datePublished: "2026-12-18T18:00:00+02:00",
    dateModified: "2026-12-18T18:00:00+02:00",
    author: {
      "@type": "Person",
      name: "Mio Ristić",
      url: "https://www.us11fc.com/about",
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
      "@id": "https://www.us11fc.com/news/lewandowski-stays-chicago",
    },
    articleSection: "MLS",
    keywords: [
      "Robert Lewandowski",
      "Chicago Fire",
      "Bayern Munich",
      "MLS",
      "MLS transfer news",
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
