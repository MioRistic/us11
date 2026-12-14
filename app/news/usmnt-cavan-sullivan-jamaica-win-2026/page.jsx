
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

export default function CavanSullivanUSMNTJamaica() {
  const [copied, setCopied] = useState(false);

  const articleUrl =
    'https://www.us11fc.com/news/usmnt-cavan-sullivan-jamaica-win-2026';

  const shareText =
    'Cavan Sullivan Makes History as USMNT Close 2026 With Dominant Win Over Jamaica';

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
            USMNT · News
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight mb-6">
            Cavan Sullivan Makes History as USMNT Close 2026 With Dominant Win Over Jamaica
          </h1>

          <p className="text-xl md:text-2xl text-[#475569] leading-relaxed mb-7">
            The 17-year-old scored twice as the United States defeated Jamaica 4-0 in Fort Lauderdale, extending their winning streak to seven matches and giving Steve Cherundolo a perfect start as interim head coach.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-y border-gray-200 py-5">
            <div>
              <p className="font-semibold text-sm">
                By Mio Ristić
              </p>
              <p className="text-sm text-gray-500 mt-1">
                December 14, 2026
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
            src="/images/usmnt-jamaica.webp"
            alt="United States men's national team against Jamaica"
            fill
            className="object-cover"
            priority
          />
          <figcaption className="absolute bottom-0 right-0 bg-black/70 text-white text-xs px-3 py-2 rounded-tl-lg">
            Getty Images
          </figcaption>
        </figure>

        {/* Article Content */}
        <section className="prose prose-lg max-w-none leading-relaxed space-y-6">

          <p>
            The United States men's national team ended its 2026 campaign in convincing fashion, defeating Jamaica 4-0 at Inter Miami CF Stadium in Fort Lauderdale on Sunday. But beyond the scoreline, the performance offered another glimpse of a generation that could become increasingly important to the future of American soccer.
          </p>

          <p>
            Cavan Sullivan was the standout performer, scoring twice to become the youngest player in USMNT history to record a brace. Julian Hall and Cade Cowell also found the net as the United States extended its winning streak to seven consecutive matches.
          </p>

          <p>
            The match also marked the first game in charge for interim head coach Steve Cherundolo, who made an immediate impression with a victory built around young MLS talent.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-5 text-[#020617]">
            Sullivan Leads the Way
          </h2>


{/* YouTube Video */}
<div className="w-full mb-10">
  <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-md">
    <iframe
      src="https://www.youtube.com/embed/pHxZxI3ET7M"
      title="USMNT vs Jamaica Highlights"
      className="absolute inset-0 w-full h-full"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    />
  </div>
  <p className="text-xs text-gray-500 mt-3">
    Video: YouTube
  </p>
</div>

          <p>
            The opening goal arrived in the 28th minute through an impressive attacking combination involving three young American players.
          </p>

          <p>
            Taha Habroune, making his international debut, initiated the move with a well-placed pass to Julian Hall. Hall then found Sullivan with a perfectly timed ball through the Jamaican defense, allowing the Philadelphia Union youngster to finish beyond goalkeeper Jahmali Waite.
          </p>

          <p>
            It was a moment that illustrated the attacking potential of the new generation, with Habroune, Hall and Sullivan combining to produce one of the most promising sequences of the match.
          </p>

          <p>
            The United States continued to control proceedings after the break, and Hall doubled the advantage in the 54th minute. A defensive misunderstanding between Jamaica's Kyle Duncan and Maliek Howell allowed the New York Red Bulls forward to collect the loose ball and finish calmly.
          </p>

          <p>
            For Hall, it was another significant milestone. The young attacker registered his sixth international goal in just seven appearances, further strengthening his case as one of the most exciting attacking prospects in the American player pool.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-5 text-[#020617]">
            A Historic Afternoon for Sullivan
          </h2>

          <p>
            Sullivan was not finished.
          </p>

          <p>
            In the 76th minute, Reed Baker-Whiting was brought down inside the penalty area, giving the United States an opportunity to extend its lead from the spot.
          </p>

          <p>
            Sullivan stepped forward, but his initial penalty was saved by Jamaica goalkeeper Matt Levy. The teenager reacted quickest to the rebound, however, and powered the ball into the net to complete his first brace for the national team.
          </p>

          <p>
            At 17 years and 76 days old, Sullivan became the youngest player in USMNT history to score twice in a single match.
          </p>

          <p>
            It was another important milestone in a year that has seen Sullivan establish himself as one of the most closely watched young players in American soccer.
          </p>

          <p>
            Cade Cowell added the fourth goal in stoppage time, completing a comfortable victory.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-5 text-[#020617]">
            Cherundolo's First Game Offers a Look at the Future
          </h2>

          <p>
            The result was particularly interesting given the circumstances surrounding the fixture.
          </p>

          <p>
            With the match taking place outside the FIFA international window, the United States fielded an inexperienced, MLS-based squad rather than a full-strength team featuring its established European-based internationals.
          </p>

          <p>
            Cherundolo selected an entirely MLS starting lineup with an average age of just 21 years and 351 days, making it the third-youngest starting XI in USMNT history.
          </p>

          <p>
            Nine players earned their first international caps during the match, including Habroune, Matthew Corcoran, Anthony Markanich and Nolan Norris.
          </p>

          <p>
            Despite the lack of experience, the United States looked comfortable throughout the contest. They controlled possession, created consistent attacking opportunities and limited Jamaica to just three shots, with only two finding the target.
          </p>

          <p>
            For Cherundolo, the victory provided an encouraging beginning to his interim tenure and an opportunity to assess several players who could compete for more prominent roles in the national team setup.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-5 text-[#020617]">
            Seven Consecutive Wins to Finish the Year
          </h2>

          <p>
            The 4-0 victory also ensured that the United States finished 2026 with seven consecutive wins, providing a positive conclusion to the calendar year.
          </p>

          <p>
            While the opposition and squad selection should be considered when evaluating the result, performances from Sullivan and Hall offered genuine reasons for optimism.
          </p>

          <p>
            Both players demonstrated an ability to influence games at international level, while Habroune's debut added another name to the growing list of young American prospects attracting attention.
          </p>

          <p>
            The next challenge will be translating these performances into opportunities alongside the national team's established players.
          </p>

          <p>
            For now, the United States can look back on a successful end to 2026. Sullivan made history, Hall continued his remarkable international start, and Cherundolo began his interim spell with a convincing victory.
          </p>

          <p>
            The result against Jamaica may have come with a young and relatively inexperienced squad, but the performances suggested that the next generation of American talent is beginning to make its presence felt.
          </p>

        </section>

        {/* Article Footer */}
        <footer className="mt-16 border-t pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-600">
          <div>
            <p>Published: December 14, 2026</p>
            <p>Written by Mio Ristić</p>
          </div>

          <Link
            href="/news"
            className="mt-4 sm:mt-0 hover:text-black transition-colors"
          >
            ← Back to News
          </Link>
        </footer>

      </div>
    </article>
  );
}
