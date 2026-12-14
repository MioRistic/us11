export const metadata = {
  title:
    'MLS Cup 2026 Tickets: Vancouver Whitecaps vs. New England Revolution | US11',
  description:
    'Find out how to buy MLS Cup 2026 Final tickets for Vancouver Whitecaps vs. New England Revolution at BC Place. Check TicketNetwork prices, seating options and ticket information.',
  alternates: {
    canonical: 'https://www.us11fc.com/blog/mls-cup-2026-tickets',
  },
  openGraph: {
    title:
      'MLS Cup 2026 Tickets: Vancouver Whitecaps vs. New England Revolution',
    description:
      'Ticket prices, seating options and everything fans need to know ahead of the MLS Cup 2026 Final at BC Place.',
    url: 'https://www.us11fc.com/blog/mls-cup-2026-tickets',
    siteName: 'US11',
    type: 'article',
    publishedTime: '2026-12-14T09:00:00+02:00',
    modifiedTime: '2026-12-14T09:00:00+02:00',
    authors: ['Mio Ristić'],
    images: [
      {
        url: 'https://www.us11fc.com/logos/Vvan-ne.png',
        width: 1200,
        height: 630,
        alt: 'Vancouver Whitecaps FC vs. New England Revolution - MLS Cup 2026',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'MLS Cup 2026 Tickets: Vancouver Whitecaps vs. New England Revolution',
    description:
      'Check ticket prices and availability for the MLS Cup 2026 Final at BC Place.',
    images: [
      'https://www.us11fc.com/logos/Vancouver_Whitecaps_FC_logo.svg.png',
    ],
  },
};

export default function MLSCupTicketsLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline:
      'MLS Cup 2026 Tickets: How to Buy Vancouver Whitecaps vs. New England Revolution Final Tickets',
    description:
      'Ticket prices, seating options and everything fans need to know ahead of the MLS Cup Final at BC Place.',
    image: [
      'https://www.us11fc.com/logos/Vancouver_Whitecaps_FC_logo.svg.png',
    ],
    datePublished: '2026-12-14T09:00:00+02:00',
    dateModified: '2026-12-14T09:00:00+02:00',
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
      '@id': 'https://www.us11fc.com/blog/mls-cup-2026-tickets',
    },
    about: [
      {
        '@type': 'SportsEvent',
        name: 'MLS Cup 2026 Final',
        startDate: '2026-12-18T18:00:00-08:00',
        eventStatus: 'https://schema.org/EventScheduled',
        location: {
          '@type': 'StadiumOrArena',
          name: 'BC Place',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Vancouver',
            addressRegion: 'British Columbia',
            addressCountry: 'CA',
          },
        },
        competitor: [
          {
            '@type': 'SportsTeam',
            name: 'Vancouver Whitecaps FC',
          },
          {
            '@type': 'SportsTeam',
            name: 'New England Revolution',
          },
        ],
      },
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