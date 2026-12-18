
export const metadata = {
  title:
    "New York City FC Hire Lee Johnson After Robbie Keane Talks Stall | US11",

  description:
    "New York City FC appoint Lee Johnson as head coach after negotiations with Robbie Keane fail to produce an agreement. The former Lommel SK manager faces a new challenge in MLS.",

  alternates: {
    canonical:
      "https://www.us11fc.com/news/nycfc-hire-lee-johnson",
  },

  openGraph: {
    title:
      "New York City FC Hire Lee Johnson After Robbie Keane Talks Stall.",

    description:
      "NYCFC turn to the City Football Group network, appointing Lee Johnson after their pursuit of Robbie Keane ends without an agreement.",

    url: "https://www.us11fc.com/news/nycfc-hire-lee-johnson",

    siteName: "US11 Football Club",

    images: [
      {
        url: "https://static01.nyt.com/athletic/uploads/wp/2026/12/18121320/GettyImages-2276147516-1024x683.jpg?width=1440&quality=70&auto=webp",
        width: 1440,
        alt: "Lee Johnson, New York City FC head coach",
      },
    ],

    locale: "en_US",
    type: "article",
    publishedTime: "2026-12-18",
    authors: ["Mio Ristić"],
    section: "MLS",
    tags: [
      "New York City FC",
      "Lee Johnson",
      "Robbie Keane",
      "MLS",
      "City Football Group",
      "Etihad Park",
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "New York City FC Hire Lee Johnson After Robbie Keane Talks Stall | US11",

    description:
      "NYCFC appoint Lee Johnson after their pursuit of Robbie Keane ends without an agreement. Can the former Lommel manager succeed in MLS?",

    images: [
      "https://static01.nyt.com/athletic/uploads/wp/2026/12/18121320/GettyImages-2276147516-1024x683.jpg?width=1440&quality=70&auto=webp",
    ],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "NewsArticle",

  headline:
    "New York City FC Hire Lee Johnson After Robbie Keane Talks Stall.",

  description:
    "New York City FC appoint Lee Johnson as head coach after negotiations with Robbie Keane fail to produce an agreement.",

  image: [
    "https://static01.nyt.com/athletic/uploads/wp/2026/12/18121320/GettyImages-2276147516-1024x683.jpg?width=1440&quality=70&auto=webp",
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
    "@id": "https://www.us11fc.com/news/nycfc-hire-lee-johnson",
  },

  articleSection: "MLS",

  keywords: [
    "New York City FC",
    "Lee Johnson",
    "Robbie Keane",
    "NYCFC head coach",
    "MLS coaching news",
    "City Football Group",
    "Etihad Park",
  ],
};

export default function LeeJohnsonLayout({ children }) {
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
