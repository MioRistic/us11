export const metadata = {
  title:
    'Vancouver and New England Reach MLS Cup. One Club Is Trying to Finish the Job. The Other Is Still Waiting for Its First.',
  description:
    'Vancouver Whitecaps are back in the MLS Cup final. New England Revolution are there for the sixth time. Only one of those stories ends with a trophy on Friday night at BC Place.',
  openGraph: {
    title:
      'Vancouver and New England Reach MLS Cup. One Club Is Trying to Finish the Job. The Other Is Still Waiting for Its First.',
    description:
      'Vancouver Whitecaps are back in the MLS Cup final. New England Revolution are there for the sixth time. Only one of those stories ends with a trophy on Friday night at BC Place.',
    url: 'https://www.us11fc.com/news/vancouver-new-england-mls-cup',
    siteName: 'US11',
    images: [
      {
        url: 'https://www.us11fc.com/images/getty-muller.webp',
        width: 1200,
        height: 675,
        alt: 'Vancouver Whitecaps and New England Revolution',
      },
    ],
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Vancouver and New England Reach MLS Cup. One Club Is Trying to Finish the Job. The Other Is Still Waiting for Its First.',
    description:
      'Vancouver Whitecaps are back in the MLS Cup final. New England Revolution are there for the sixth time.',
    images: [
      'https://www.us11fc.com/images/getty-muller.webp',
    ],
    creator: '@us11fc',
  },
};

export default function ArticleLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline:
      'Vancouver and New England Reach MLS Cup. One Club Is Trying to Finish the Job. The Other Is Still Waiting for Its First.',
    description:
      'Vancouver Whitecaps are back in the MLS Cup final. New England Revolution are there for the sixth time. Only one of those stories ends with a trophy on Friday night at BC Place.',
    image: [
      'https://www.us11fc.com/images/getty-muller.webp',
    ],
    datePublished: '2026-12-14T18:00:00+02:00',
    dateModified: '2026-12-14T18:00:00+02:00',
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
        'https://www.us11fc.com/news/vancouver-new-england-mls-cup',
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
