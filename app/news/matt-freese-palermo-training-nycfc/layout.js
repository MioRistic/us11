
export const metadata = {
  title:
    'Matt Freese Is Training With Palermo. The Real Value Might Be Off the Field',
  description:
    'Matt Freese is training with Palermo during the NYCFC offseason. The temporary arrangement offers a different environment ahead of his return to New York in January.',
  openGraph: {
    title:
      'Matt Freese Is Training With Palermo. The Real Value Might Be Off the Field',
    description:
      'NYCFC goalkeeper Matt Freese is spending part of his offseason training with Palermo, gaining experience in a different football environment.',
    url: 'https://www.us11fc.com/news/matt-freese-palermo-training-nycfc',
    siteName: 'US11',
    images: [
      {
        url: 'https://assets.goal.com/images/v3/getty-2222812294/crop/MM5DKMBQHE5DEOBRHA5G433XMU5DAORSGU4A====/GettyImages-2222812294.jpg?auto=webp&format=pjpg&width=2048&quality=60',
        width: 2048,
        height: 1152,
        alt: 'Matt Freese',
      },
    ],
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Matt Freese Is Training With Palermo. The Real Value Might Be Off the Field',
    description:
      'The NYCFC goalkeeper is training with Palermo during the offseason before returning to New York in January.',
    images: [
      'https://assets.goal.com/images/v3/getty-2222812294/crop/MM5DKMBQHE5DEOBRHA5G433XMU5DAORSGU4A====/GettyImages-2222812294.jpg?auto=webp&format=pjpg&width=2048&quality=60',
    ],
    creator: '@us11fc',
  },
};

export default function ArticleLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline:
      'Matt Freese Is Training With Palermo. The Real Value Might Be Off the Field',
    description:
      'Matt Freese is training with Palermo during the NYCFC offseason. The temporary arrangement offers a different environment ahead of his return to New York in January.',
    image: [
      'https://assets.goal.com/images/v3/getty-2222812294/crop/MM5DKMBQHE5DEOBRHA5G433XMU5DAORSGU4A====/GettyImages-2222812294.jpg?auto=webp&format=pjpg&width=2048&quality=60',
    ],
    datePublished: '2026-12-04T09:00:00+01:00',
    dateModified: '2026-12-04T09:00:00+01:00',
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
        'https://www.us11fc.com/news/matt-freese-palermo-training-nycfc',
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
