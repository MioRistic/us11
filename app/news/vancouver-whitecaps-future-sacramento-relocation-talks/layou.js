
export const metadata = {
  title: 'Vancouver Whitecaps’ Future Is Uncertain: Sacramento Leads Relocation Talks as Sale Drags On',
  description:
    'The Vancouver Whitecaps remain for sale nearly two years later, with Sacramento emerging as the leading relocation option amid ongoing ownership and stadium uncertainty.',
  openGraph: {
    title: 'Vancouver Whitecaps’ Future Is Uncertain: Sacramento Leads Relocation Talks as Sale Drags On',
    description:
      'Explore the Vancouver Whitecaps’ uncertain future as Sacramento emerges as the leading relocation candidate amid ongoing sale and stadium negotiations.',
    url: 'https://www.us11fc.com/news/vancouver-whitecaps-future-sacramento-relocation-talks',
    siteName: 'US11',
    images: [
      {
        url: 'https://assets.goal.com/images/v3/getty-2202904445/crop/MM5DGMJWHA5DCNZYGI5G433XMU5DIMBVHI3DSOA=/GettyImages-2202904445.jpg?auto=webp&format=pjpg&width=3840&quality=60',
        width: 1200,
        height: 800,
        alt: 'Vancouver Whitecaps during an MLS match',
      },
    ],
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vancouver Whitecaps’ Future Is Uncertain: Sacramento Leads Relocation Talks as Sale Drags On',
    description:
      'Follow the latest developments surrounding the Vancouver Whitecaps sale, Sacramento relocation talks, and the club’s future in MLS.',
    images: [
      'https://assets.goal.com/images/v3/getty-2202904445/crop/MM5DGMJWHA5DCNZYGI5G433XMU5DIMBVHI3DSOA=/GettyImages-2202904445.jpg?auto=webp&format=pjpg&width=3840&quality=60',
    ],
    creator: '@us11fc',
  },
};

export default function VancouverWhitecapsFutureLayout({ children }) {
  return (
    <>
      {children}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "NewsArticle",
            "headline": "Vancouver Whitecaps’ Future Is Uncertain: Sacramento Leads Relocation Talks as Sale Drags On",
            "description": "The Vancouver Whitecaps remain for sale nearly two years later, with Sacramento emerging as the leading relocation option amid ongoing ownership and stadium uncertainty.",
            "image": "https://assets.goal.com/images/v3/getty-2202904445/crop/MM5DGMJWHA5DCNZYGI5G433XMU5DIMBVHI3DSOA=/GettyImages-2202904445.jpg?auto=webp&format=pjpg&width=3840&quality=60",
            "datePublished": "2026-12-03T12:00:00Z",
            "dateModified": "2026-12-03T12:00:00Z",
            "author": {
              "@type": "Person",
              "name": "Mio Ristić"
            },
            "publisher": {
              "@type": "Organization",
              "name": "US11",
              "logo": {
                "@type": "ImageObject",
                "url": "https://www.us11fc.com/logo.png"
              }
            },
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://www.us11fc.com/news/vancouver-whitecaps-future-sacramento-relocation-talks"
            }
          })
        }}
      />
    </>
  );
}
