'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaFacebookF,
  FaTwitter,
  FaWhatsapp,
} from 'react-icons/fa';
import { FiCopy } from 'react-icons/fi';

export default function ThomasMullerMLSRelegation() {
  const [copied, setCopied] = useState(false);

  const articleUrl =
    'https://www.us11fc.com/news/thomas-muller-mls-relegation-comments';

  const shareText =
    'Müller Did Not Call for Relegation. He Just Described What Its Absence Feels Like';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(articleUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Unable to copy link:', error);
    }
  };

  return (
    <article className="w-full min-h-screen bg-white text-[#020617]">
      <div className="max-w-4xl mx-auto py-12 px-4 md:px-0">

        {/* Article Header */}
        <header className="mb-8">
          <div className="text-sm font-bold uppercase tracking-wider text-[#64748b] mb-4">
            MLS · News
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight mb-6">
            Müller Did Not Call for Relegation. He Just Described What Its Absence Feels Like
          </h1>

          <p className="text-xl md:text-2xl text-[#475569] leading-relaxed mb-7">
            Thomas Müller’s comments about pressure in MLS were observational, not a call for promotion and relegation. The reaction treated them as something else.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-y border-gray-200 py-5">
            <div>
              <p className="font-semibold text-sm">
                By Mio Ristić
              </p>
              <p className="text-sm text-gray-500 mt-1">
                December 10, 2026
              </p>
            </div>

            {/* Share Buttons */}
            <div className="flex items-center gap-2">
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(articleUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on Facebook"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-[#1877F2] text-white hover:opacity-80 transition"
              >
                <FaFacebookF size={16} />
              </a>

              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(articleUrl)}&text=${encodeURIComponent(shareText)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on X"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-black text-white hover:opacity-80 transition"
              >
                <FaTwitter size={16} />
              </a>

              <a
                href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`${shareText} ${articleUrl}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on WhatsApp"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-[#25D366] text-white hover:opacity-80 transition"
              >
                <FaWhatsapp size={18} />
              </a>

              <button
                onClick={handleCopy}
                aria-label="Copy article link"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-black text-white hover:bg-gray-700 transition"
              >
                <FiCopy size={17} />
              </button>

              {copied && (
                <span className="text-xs text-green-600 font-medium">
                  Copied!
                </span>
              )}
            </div>
          </div>
        </header>

        {/* Hero Image */}
        <figure className="relative w-full rounded-3xl overflow-hidden shadow-md mb-10 aspect-[16/9]">
          <Image
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSE7xvnb4085TDLIpIkuNKwWIKmz5tzzy4_nF2xh9Aa4w&s=10"
            alt="Thomas Müller with Vancouver Whitecaps"
            fill
            className="object-cover"
            priority
            unoptimized
          />
          <figcaption className="absolute bottom-0 right-0 bg-black/70 text-white text-xs px-3 py-2 rounded-tl-lg">
            Getty Images
          </figcaption>
        </figure>

        {/* Article Content */}
        <section className="prose prose-lg max-w-none leading-relaxed space-y-6">

          <p>
            A few weeks ago Thomas Müller said something that was accurate, limited, and almost immediately stripped of its context.
          </p>

          <p>
            In an interview with Global News near the end of the 2026 regular season, the Vancouver Whitecaps midfielder was asked about the differences between Major League Soccer and the leagues he had known in Europe. His answer was straightforward. There is no relegation in MLS, he said. There is no big pressure. A team can finish near the bottom and treat the offseason as a rebuild. Nobody likes losing, but it is not the same as fighting to avoid relegation, where a club can lose budget, staff can lose jobs, and players can lose their contracts for the following year.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-5 text-[#020617]">
            What He Actually Said
          </h2>

          <p>
            He went a step further. When you face a bottom-of-the-table side in Europe, those teams are usually fighting for their lives. In MLS, he sometimes feels the system produces a style that is a little more optimistic, or careless, defensively. He used the French phrase “laissez-faire.” He also noted that the same openness can produce attractive attacking sequences once games open up. Later in the same conversation he mentioned that the gap between a player’s best and worst moments can feel wider in MLS than in the leagues he had left, and that concentration across a full 90 minutes is not always automatic.
          </p>

          <p>
            That was the substance of the remarks.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-5 text-[#020617]">
            How the Quotes Traveled
          </h2>

          <p>
            What followed was broader. The quotes traveled quickly. Some coverage framed them as a sharp critique of the league’s competitive structure. Others treated them as an implicit call for promotion and relegation. Neither reading matches what Müller actually said. He described a difference in incentives and its effect on how teams approach certain matches. He did not argue that MLS should adopt a European pyramid, nor did he claim the league is unserious. He offered an observation from someone who has spent most of his career under a system in which finishing near the bottom carries immediate, material consequences.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-5 text-[#020617]">
            A Structural Reality, Not an Oversight
          </h2>

          <p>
            The distinction matters because the absence of relegation is not an oversight in MLS. It is a deliberate feature of the closed, single-entity model the league has operated since its founding. Incoming commissioner Larry Berg has already stated that introducing promotion and relegation is not under consideration, largely because it would complicate the ownership and stadium economics the league has used to expand. That position has not changed. Müller’s comments did not create a new policy debate inside the league; they restated a structural reality that European arrivals have noticed for years.
          </p>

          <p>
            Son Heung-min later offered a related observation, noting that the lack of relegation can reduce the sense of pressure. The two statements are not identical, but they point in the same direction: players who have competed in leagues where the bottom of the table is existential tend to register the difference once they arrive in North America. Whether that difference produces better or worse football is a separate question. Müller himself left room for both possibilities. The lack of survival pressure can make defending more open. It can also make games more watchable when the attacking side is willing to take risks.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-5 text-[#020617]">
            Observation, Not a Proposal
          </h2>

          <p>
            None of this requires treating the comments as an attack. Müller is 37 and in his second MLS season. He has helped Vancouver reach consecutive deep playoff runs. His view is that of a high-level European player adjusting to a different competitive calendar, not a manifesto. The reaction, however, showed how quickly an observational comparison can be turned into a larger argument about what MLS should become.
          </p>

          <p>
            The league will not adopt promotion and relegation in the near term. Owners have no incentive to accept the financial risk, and the current expansion model is built on the opposite premise. What Müller described will therefore remain a recurring tension for players who move from leagues in which the bottom of the table is a genuine threat. The pressure is different. The consequences are different. The style of certain matches is different as a result. Those are observations, not a proposal. The debate that followed simply treated them as if they were.
          </p>

        </section>

        {/* Article Footer */}
        <footer className="mt-16 border-t pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-600">
          <div>
            <p>Published: December 10, 2026</p>
            <p>Written by Mio Ristić</p>
          </div>
          <Link href="/news" className="mt-4 sm:mt-0 hover:text-black transition-colors">
            ← Back to News
          </Link>
        </footer>

      </div>
    </article>
  );
}