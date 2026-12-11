export const metadata = {
  title:
    'Andrea Radrizzani Thinks Like an Investor. That Is the Useful Part of His Latest Comments.',
  description:
    'The former Leeds owner appeared on the Business of Sport podcast. His view of football is still more commercial than sporting.',
  openGraph: {
    title:
      'Andrea Radrizzani Thinks Like an Investor. That Is the Useful Part of His Latest Comments.',
    description:
      'The former Leeds owner appeared on the Business of Sport podcast. His view of football is still more commercial than sporting.',
    url: 'https://www.us11fc.com/news/andrea-radrizzani-business-of-sport-podcast',
    siteName: 'US11',
    images: [
      {
        url: 'https://www.us11fc.com/images/radrizzani.jpg',
        width: 1200,
        height: 675,
        alt: 'Andrea Radrizzani',
      },
    ],
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Andrea Radrizzani Thinks Like an Investor. That Is the Useful Part of His Latest Comments.',
    description:
      'The former Leeds owner appeared on the Business of Sport podcast. His view of football is still more commercial than sporting.',
    images: [
      'https://www.us11fc.com/images/radrizzani.jpg',
    ],
    creator: '@us11fc',
  },
};

export default function ArticleLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline:
      'Andrea Radrizzani Thinks Like an Investor. That Is the Useful Part of His Latest Comments.',
    description:
      'The former Leeds owner appeared on the Business of Sport podcast. His view of football is still more commercial than sporting.',
    image: [
      'https://www.us11fc.com/images/radrizzani.jpg',
    ],
    datePublished: '2026-12-11T17:00:00+02:00',
    dateModified: '2026-12-11T17:00:00+02:00',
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
      '@id':
        'https://www.us11fc.com/news/andrea-radrizzani-business-of-sport-podcast',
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