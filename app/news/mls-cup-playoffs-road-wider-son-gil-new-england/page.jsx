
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

export default function MLSPlayoffsDecember2026() {
  const [copied, setCopied] = useState(false);

  const articleUrl =
    'https://www.us11fc.com/news/mls-cup-playoffs-road-wider-son-gil-new-england';

  const shareText =
    'The Road to MLS Cup Just Got Wider: LAFC’s Son Falls Silent, New England Finds Late Magic';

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
            The Road to MLS Cup Just Got Wider: LAFC’s Son Falls Silent,
            New England Finds Late Magic
          </h1>

          <p className="text-xl md:text-2xl text-[#475569] leading-relaxed mb-7">
            St. Louis eliminated LAFC after keeping Son Heung-min quiet,
            while Carles Gil’s late free kick sent New England past
            Philadelphia and into the final eight.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-y border-gray-200 py-5">
            <div>
              <p className="font-semibold text-sm">
                By Mio Ristić
              </p>
              <p className="text-sm text-gray-500 mt-1">
                December 3, 2026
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
            src="https://assets.goal.com/images/v3/getty-2291591608/crop/MM5DIMBQGM5DEMRVGI5G433XMU5DKMJXHIZDKMY=/GettyImages-2291591608.jpg?quality=60&auto=webp&format=pjpg&width=1920"
            alt="MLS Cup Playoffs action during the 2026 postseason"
            fill
            className="object-cover"
            priority
            unoptimized
          />
          <figcaption className="absolute bottom-0 right-0 bg-black/70 text-white text-xs px-3 py-2 rounded-tl-lg">
            Getty Images Sport
          </figcaption>
        </figure>

        {/* Article Content */}
        <section className="prose prose-lg max-w-none leading-relaxed space-y-6">

          <p>
            Two nights into December, the 2026 Audi MLS Cup Playoffs
            delivered another pair of statements. In St. Louis, Son
            Heung-min’s first full MLS season ended without a shot on
            target in a 1-0 defeat. In Foxborough, Carles Gil curled a
            free kick into the top corner in the 89th minute and the
            New England Revolution walked off as one of the last eight
            teams left.
          </p>

          <p>
            Neither result was entirely shocking. Both felt like
            confirmation of something larger: this postseason is wide
            open, and the teams that look most dangerous right now are
            not necessarily the ones that spent the spring collecting
            points.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-5 text-[#020617]">
            Son’s Quiet Exit
          </h2>

          <p>
            St. Louis City SC advanced with a 1-0 win in Game 3 at
            Energizer Park, sealed by Alexandru Matan’s 57th-minute
            header. The series finished 2-1 in favor of the third-seeded
            hosts. Son had scored twice in LAFC’s 4-1 win in Los Angeles
            five days earlier, forcing the decider. On Wednesday he
            played the full 90 and barely featured.
          </p>

          <p>
            It was a fitting, if unsatisfying, end to a year that never
            quite found its rhythm. Son arrived at LAFC as one of the
            biggest names the league has ever signed and finished the
            regular season with 7 goals and 15 assists. Useful numbers.
            Not transformative ones. When the games tightened and the
            margin for error disappeared, the version of Son that once
            carried Tottenham through European nights was harder to
            find. LAFC, sixth in the West, never looked like a true
            contender once the calendar turned to November. The home
            win against St. Louis was a reminder of what they could do.
            The road loss was a reminder of what they mostly were.
          </p>

          <p>
            St. Louis, by contrast, has spent three seasons learning how
            to be stubborn. Jeong Sang-bin, the other South Korean in
            the series, had a goal and an assist in the opener and came
            off the bench late in Game 3 to help see the result out.
            The club reaches a conference semifinal for the first time.
            They will travel to FC Dallas on Sunday with little pressure
            and a clear identity. For LAFC, the offseason begins with
            questions about how much more Son has left to give in this
            league, and whether the supporting cast around him is good
            enough to make the answer matter.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-5 text-[#020617]">
            Gil Delivers When It Counts
          </h2>

          <p>
            At Gillette Stadium, the script was more familiar. Jack
            Harrison opened the scoring with a long-range strike in the
            22nd minute, assisted by Gil. Danley Jean Jacques equalized
            for Philadelphia eleven minutes later. Then, deep into the
            night, Daniel Gazdag drew a foul just outside the box. Gil
            took one touch and bent the free kick past Andre Blake.
            New England 2, Philadelphia 1. Series over.
          </p>

          <p>
            Gil has been the Revolution’s best player for years. On
            Wednesday he looked like the best player on the field when
            the stakes were highest. The goal was his first in the
            playoffs since 2020. It also sent New England through for
            the first time since that same run. They will host Columbus
            Crew — the team that swept Lionel Messi’s Inter Miami —
            on Saturday night.
          </p>

          <p>
            Philadelphia’s season had already been one of the more
            remarkable turnarounds in recent MLS history. They started
            with seven or fewer points through 15 games, then went on
            a long unbeaten run after the World Cup break and scraped
            into the postseason. Forcing a Game 3 on the road was
            further evidence of their resilience. It was not enough.
            The Union outshot New England after halftime and still left
            with nothing. In a best-of-three series that rewarded
            control and set-piece quality, Gil and Harrison simply
            produced the two best moments.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-5 text-[#020617]">
            An Open Field
          </h2>

          <p>
            Taken together, the two results continue a clear theme.
            Nashville, the Supporters’ Shield winners, are already gone.
            Inter Miami are gone. LAFC are gone. The remaining teams
            include Columbus, New England, Charlotte, Cincinnati,
            St. Louis, Dallas, San Jose and Vancouver. Several of them
            spent most of the year outside the spotlight. Several of
            them are now one or two wins from a conference final.
          </p>

          <p>
            That does not mean the better teams have disappeared. It
            means the margin between a strong regular-season side and
            a side that can win three or four high-pressure games in a
            row has narrowed. The best-of-three first round has produced
            more chaos than the old single-elimination format, and the
            chaos has favored teams that defend well and have one or
            two players capable of deciding a moment. St. Louis and
            New England both fit that description on Wednesday.
          </p>

          <p>
            The next round begins this weekend. Columbus travels to
            New England. Cincinnati faces Charlotte. St. Louis goes to
            Dallas. San Jose visits Vancouver. None of those matchups
            feel decided. After nights like this one, that is no longer
            a surprise. It is the story of the 2026 playoffs.
          </p>

        </section>

       {/* Article Footer */}
        <footer className="mt-14 pt-6 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row justify-between gap-4 text-sm text-gray-500">
            <div>
              <p>
                <span className="font-semibold text-gray-900">Published:</span>{' '}
                December 3, 2026
              </p>
              <p>
                <span className="font-semibold text-gray-900">Written by:</span>{' '}
                Mio Ristić
              </p>
            </div>

            <Link
              href="/news"
              className="font-semibold text-gray-900 hover:text-blue-700 transition"
            >
              ← Back to News
            </Link>
          </div>
        </footer>

      </div>
    </article>
  );
}
