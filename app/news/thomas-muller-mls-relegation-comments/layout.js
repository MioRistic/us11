export const metadata = {
  title:
    'Müller Did Not Call for Relegation. He Just Described What Its Absence Feels Like',
  description:
    'Thomas Müller’s comments about pressure in MLS were observational, not a call for promotion and relegation. The reaction treated them as something else.',
  openGraph: {
    title:
      'Müller Did Not Call for Relegation. He Just Described What Its Absence Feels Like',
    description:
      'Thomas Müller’s comments about pressure in MLS were observational, not a call for promotion and relegation. The reaction treated them as something else.',
    url: 'https://www.us11fc.com/news/thomas-muller-mls-relegation-comments',
    siteName: 'US11',
    images: [
      {
        url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSE7xvnb4085TDLIpIkuNKwWIKmz5tzzy4_nF2xh9Aa4w&s=10',
        width: 1200,
        height: 675,
        alt: 'Thomas Müller with Vancouver Whitecaps',
      },
    ],
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Müller Did Not Call for Relegation. He Just Described What Its Absence Feels Like',
    description:
      'Thomas Müller’s comments about pressure in MLS were observational, not a call for promotion and relegation.',
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSE7xvnb4085TDLIpIkuNKwWIKmz5tzzy4_nF2xh9Aa4w&s=10',
    ],
    creator: '@us11fc',
  },
};

export default function ArticleLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline:
      'Müller Did Not Call for Relegation. He Just Described What Its Absence Feels Like',
    description:
      'Thomas Müller’s comments about pressure in MLS were observational, not a call for promotion and relegation. The reaction treated them as something else.',
    image: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSE7xvnb4085TDLIpIkuNKwWIKmz5tzzy4_nF2xh9Aa4w&s=10',
    ],
    datePublished: '2026-12-10T20:00:00+02:00',
    dateModified: '2026-12-10T20:00:00+02:00',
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
        'https://www.us11fc.com/news/thomas-muller-mls-relegation-comments',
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