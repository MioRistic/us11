
export const metadata = {
  title:
    'Robbie Keane Is a Finalist for the NYCFC Job. The Fit Is Clearer Than It First Appears',
  description:
    'Robbie Keane has reached the final stage of NYCFC’s coaching search. His MLS experience with LA Galaxy and recent titles in Israel and Hungary make him an intriguing candidate.',
  openGraph: {
    title:
      'Robbie Keane Is a Finalist for the NYCFC Job. The Fit Is Clearer Than It First Appears',
    description:
      'The former LA Galaxy striker has reached the final stage of NYCFC’s coaching search after winning league titles with Maccabi Tel Aviv and Ferencváros.',
    url: 'https://www.us11fc.com/news/robbie-keane-nycfc-head-coach-finalist',
    siteName: 'US11',
    images: [
      {
        url: 'https://i.ibb.co/xqPfjv0s/4747263-4-org-Getty-Images-2195554596.jpg',
        width: 1200,
        height: 675,
        alt: 'Robbie Keane',
      },
    ],
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Robbie Keane Is a Finalist for the NYCFC Job. The Fit Is Clearer Than It First Appears',
    description:
      'Robbie Keane’s MLS pedigree and recent European titles make him an intriguing candidate for NYCFC.',
    images: [
      'https://i.ibb.co/xqPfjv0s/4747263-4-org-Getty-Images-2195554596.jpg',
    ],
    creator: '@us11fc',
  },
};

export default function ArticleLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline:
      'Robbie Keane Is a Finalist for the NYCFC Job. The Fit Is Clearer Than It First Appears',
    description:
      'Robbie Keane has reached the final stage of NYCFC’s coaching search. His MLS experience with LA Galaxy and recent titles in Israel and Hungary make him an intriguing candidate.',
    image: [
      'https://i.ibb.co/xqPfjv0s/4747263-4-org-Getty-Images-2195554596.jpg',
    ],
    datePublished: '2026-12-08T09:00:00+02:00',
    dateModified: '2026-12-08T09:00:00+02:00',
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
        'https://www.us11fc.com/news/robbie-keane-nycfc-head-coach-finalist',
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
