export const metadata = {
  title:
    '8 Vintage MLS and USMNT Shirts That Still Tell the Story of American Soccer',
  description:
    'A look at eight vintage MLS and USMNT shirts in collaboration with Classic Football Shirts. From the 1994 USA home kit to Beckham’s Galaxy shirt and championship seasons.',
  openGraph: {
    title:
      '8 Vintage MLS and USMNT Shirts That Still Tell the Story of American Soccer',
    description:
      'In collaboration with Classic Football Shirts. Eight vintage kits that capture key moments in American soccer history.',
    url: 'https://www.us11fc.com/blog/vintage-mls-usmnt-shirts',
    siteName: 'US11',
    images: [
      {
        url: 'https://www.us11fc.com/images/beckham1.jpg',
        width: 1200,
        height: 675,
        alt: 'David Beckham LA Galaxy 2007-08 Home Shirt',
      },
    ],
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title:
      '8 Vintage MLS and USMNT Shirts That Still Tell the Story of American Soccer',
    description:
      'In collaboration with Classic Football Shirts. Eight vintage kits from key moments in MLS and USMNT history.',
    images: [
      'https://www.us11fc.com/images/beckham1.jpg',
    ],
    creator: '@us11fc',
  },
};

export default function ArticleLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline:
      '8 Vintage MLS and USMNT Shirts That Still Tell the Story of American Soccer',
    image: 'https://www.us11fc.com/images/beckham1.jpg',
    datePublished: '2026-12-11T00:00:00Z',
    dateModified: '2026-12-11T00:00:00Z',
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
      '@id': 'https://www.us11fc.com/blog/vintage-mls-usmnt-shirts',
    },
    description:
      'A look at eight vintage MLS and USMNT shirts in collaboration with Classic Football Shirts.',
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