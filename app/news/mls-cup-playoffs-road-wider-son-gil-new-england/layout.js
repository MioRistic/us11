
export const metadata = {
  title:
    'The Road to MLS Cup Just Got Wider: LAFC’s Son Falls Silent, New England Finds Late Magic',
  description:
    'St. Louis eliminated LAFC after keeping Son Heung-min quiet, while Carles Gil’s 89th-minute free kick sent New England past Philadelphia and into the MLS Cup Playoffs’ final eight.',
  openGraph: {
    title:
      'The Road to MLS Cup Just Got Wider: LAFC’s Son Falls Silent, New England Finds Late Magic',
    description:
      'St. Louis eliminated LAFC after keeping Son Heung-min quiet, while Carles Gil’s late free kick sent New England into the Conference Semifinals.',
    url: 'https://www.us11fc.com/news/mls-cup-playoffs-road-wider-son-gil-new-england',
    siteName: 'US11',
    images: [
      {
        url: 'https://assets.goal.com/images/v3/getty-2291591608/crop/MM5DIMBQGM5DEMRVGI5G433XMU5DKMJXHIZDKMY=/GettyImages-2291591608.jpg?quality=60&auto=webp&format=pjpg&width=1920',
        width: 1920,
        height: 1080,
        alt: 'MLS Cup Playoffs 2026',
      },
    ],
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'The Road to MLS Cup Just Got Wider: LAFC’s Son Falls Silent, New England Finds Late Magic',
    description:
      'St. Louis eliminated LAFC, while Carles Gil’s late winner sent New England into the final eight.',
    images: [
      'https://assets.goal.com/images/v3/getty-2291591608/crop/MM5DIMBQGM5DEMRVGI5G433XMU5DKMJXHIZDKMY=/GettyImages-2291591608.jpg?quality=60&auto=webp&format=pjpg&width=1920',
    ],
    creator: '@us11fc',
  },
};

export default function ArticleLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline:
      'The Road to MLS Cup Just Got Wider: LAFC’s Son Falls Silent, New England Finds Late Magic',
    description:
      'St. Louis eliminated LAFC after keeping Son Heung-min quiet, while Carles Gil’s 89th-minute free kick sent New England past Philadelphia and into the MLS Cup Playoffs’ final eight.',
    image: [
      'https://assets.goal.com/images/v3/getty-2291591608/crop/MM5DIMBQGM5DEMRVGI5G433XMU5DKMJXHIZDKMY=/GettyImages-2291591608.jpg?quality=60&auto=webp&format=pjpg&width=1920',
    ],
    datePublished: '2026-12-03T09:00:00+01:00',
    dateModified: '2026-12-03T09:00:00+01:00',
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
        'https://www.us11fc.com/news/mls-cup-playoffs-road-wider-son-gil-new-england',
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
