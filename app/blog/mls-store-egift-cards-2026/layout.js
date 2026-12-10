export const metadata = {
  title:
    'MLS Store eGift Cards ($10–$500): The Complete Team-by-Team Guide for 2026',
  description:
    'The full list of official MLS Store eGift Cards for every team plus general options. $10 to $500, instant email delivery, never expires.',
  openGraph: {
    title:
      'MLS Store eGift Cards ($10–$500): The Complete Team-by-Team Guide for 2026',
    description:
      'The full list of official MLS Store eGift Cards for every team plus general options. $10 to $500, instant email delivery, never expires.',
    url: 'https://www.us11fc.com/blog/mls-store-egift-cards-2026',
    siteName: 'US11',
    images: [
      {
        url: 'https://images.footballfanatics.com/mls-store-egift-card-$10-$500_pi3650000_ff_3650365-4c62b70101cb284e7101_full.jpg?_hv=2',
        width: 1200,
        height: 675,
        alt: 'MLS Store eGift Card',
      },
    ],
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'MLS Store eGift Cards ($10–$500): The Complete Team-by-Team Guide for 2026',
    description:
      'Official MLS Store eGift Cards for every team. $10–$500, instant delivery, never expires.',
    images: [
      'https://images.footballfanatics.com/mls-store-egift-card-$10-$500_pi3650000_ff_3650365-4c62b70101cb284e7101_full.jpg?_hv=2',
    ],
    creator: '@us11fc',
  },
};

export default function ArticleLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline:
      'MLS Store eGift Cards ($10–$500): The Complete Team-by-Team Guide for 2026',
    description:
      'The full list of official MLS Store eGift Cards for every team plus general options. $10 to $500, instant email delivery, never expires.',
    image: [
      'https://images.footballfanatics.com/mls-store-egift-card-$10-$500_pi3650000_ff_3650365-4c62b70101cb284e7101_full.jpg?_hv=2',
    ],
    datePublished: '2026-12-10T21:00:00+02:00',
    dateModified: '2026-12-10T21:00:00+02:00',
    author: {
      '@type': 'Person',
      name: 'Mio Ristić',
    },
    publisher: {
      '@type': 'Organization',
      name: 'US11',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.us11fc.com/logo.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://www.us11fc.com/blog/mls-store-egift-cards-2026',
    },
  };

  return (
    <>
      {children}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
