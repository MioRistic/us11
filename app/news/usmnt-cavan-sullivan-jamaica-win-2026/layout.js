
export const metadata = {
  title:
    'Cavan Sullivan Makes History as USMNT Close 2026 With Dominant Win Over Jamaica',
  description:
    'Cavan Sullivan scored twice as the United States defeated Jamaica 4-0 in Fort Lauderdale, extending their winning streak to seven matches and giving Steve Cherundolo a perfect start as interim head coach.',
  openGraph: {
    title:
      'Cavan Sullivan Makes History as USMNT Close 2026 With Dominant Win Over Jamaica',
    description:
      'The 17-year-old scored twice as the United States defeated Jamaica 4-0, closing 2026 with seven consecutive victories.',
    url: 'https://www.us11fc.com/news/usmnt-cavan-sullivan-jamaica-win-2026',
    siteName: 'US11',
    images: [
      {
        url: 'https://www.us11fc.com/images/usmnt-jamaica.webp',
        width: 1200,
        height: 675,
        alt: 'United States men’s national team against Jamaica',
      },
    ],
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Cavan Sullivan Makes History as USMNT Close 2026 With Dominant Win Over Jamaica',
    description:
      'Sullivan scored twice as the USMNT defeated Jamaica 4-0, finishing the year with seven straight wins.',
    images: [
      'https://www.us11fc.com/images/usmnt-jamaica.webp',
    ],
    creator: '@us11fc',
  },
};

export default function ArticleLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline:
      'Cavan Sullivan Makes History as USMNT Close 2026 With Dominant Win Over Jamaica',
    description:
      'Cavan Sullivan scored twice as the United States defeated Jamaica 4-0 in Fort Lauderdale, extending their winning streak to seven matches and giving Steve Cherundolo a perfect start as interim head coach.',
    image: [
      'https://www.us11fc.com/images/usmnt-jamaica.webp',
    ],
    datePublished: '2026-12-14',
    dateModified: '2026-12-14',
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
        'https://www.us11fc.com/news/usmnt-cavan-sullivan-jamaica-win-2026',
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
