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

export default function VancouverNewEnglandMLSCup() {
  const [copied, setCopied] = useState(false);

  const articleUrl =
    'https://www.us11fc.com/news/vancouver-new-england-mls-cup';

  const shareText =
    'Vancouver and New England Reach MLS Cup. One Club Is Trying to Finish the Job. The Other Is Still Waiting for Its First.';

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
            Vancouver and New England Reach MLS Cup. One Club Is Trying to Finish the Job. The Other Is Still Waiting for Its First.
          </h1>

          <p className="text-xl md:text-2xl text-[#475569] leading-relaxed mb-7">
            Vancouver Whitecaps are back in the MLS Cup final. New England Revolution are there for the sixth time. Only one of those stories ends with a trophy on Friday night at BC Place.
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
            src="/images/getty-muller.webp"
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
            Vancouver Whitecaps are back in the MLS Cup final. New England Revolution are there for the sixth time. Only one of those stories ends with a trophy on Friday night at BC Place.
          </p>

          <p>
            The Whitecaps beat St. Louis City 2-0 in the Western Conference final on Saturday, with Brian White scoring both goals. It was their second consecutive trip to the championship match. Last year they lost to Inter Miami. This time they will host the final.
          </p>

          <p>
            New England beat Charlotte FC 2-0 in the Eastern Conference final earlier the same day. Jack Harrison set up both goals, one for Alhassan Yusuf and one for Peyton Miller. The Revolution have now reached the MLS Cup final six times in their history. They have never won it.
          </p>

          <p>
            The final is set for Friday, December 18, at BC Place in Vancouver. Neither club has lifted the Philip F. Anschutz Trophy. One of them will.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-5 text-[#020617]">
            White’s second act
          </h2>

          <p>
            Brian White has been Vancouver’s most reliable scorer for years. On Saturday he was decisive again. He headed in a Bruno Caicedo cross in the seventh minute, then finished a pass from Thomas Müller in the 62nd to make it 2-0. Yohei Takaoka kept the clean sheet.
          </p>

          {/* Additional image - Müller 2 */}
          <figure className="relative w-full rounded-2xl overflow-hidden shadow-md my-8 aspect-[16/9]">
            <Image
              src="/images/getty-muller2.webp"
              alt="Thomas Müller in action"
              fill
              className="object-cover"
              unoptimized
            />
            <figcaption className="absolute bottom-0 right-0 bg-black/70 text-white text-xs px-3 py-2 rounded-tl-lg">
              Getty Images
            </figcaption>
          </figure>

          <p>
            The result sends Vancouver back to the final after losing last year’s championship match. White has spoken about the “sour taste” of that defeat. The Whitecaps finished the regular season as the top seed in the West and have now won their last four playoff games. Hosting the final gives them a clear advantage they did not have in 2025.
          </p>

          <p>
            Thomas Müller remains the most recognizable name on the roster. He has already delivered on the promise he made after last year’s loss. The German has been more than a veteran presence; he has been productive in the moments that matter. Vancouver’s path this year has been built on a combination of White’s finishing, Müller’s quality, and a defense that has been difficult to break down in the postseason.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-5 text-[#020617]">
            Harrison’s return and New England’s long wait
          </h2>

          {/* Additional image - Harrison / Miller / New England */}
          <figure className="relative w-full rounded-2xl overflow-hidden shadow-md my-8 aspect-[16/9]">
            <Image
              src="/images/Harrison-Miller-Revolution-Charlotte-1024x627.webp"
              alt="Jack Harrison and Peyton Miller with New England Revolution"
              fill
              className="object-cover"
              unoptimized
            />
            <figcaption className="absolute bottom-0 right-0 bg-black/70 text-white text-xs px-3 py-2 rounded-tl-lg">
              Getty Images
            </figcaption>
          </figure>

          <p>
            Jack Harrison arrived in New England in the summer from Leeds United. He missed more than two months with a quad injury and returned just in time for the playoffs. On Saturday he was the most important player on the field.
          </p>

          <p>
            He assisted Yusuf’s opener in the 13th minute with a clever backheel, then delivered the cross for Miller’s diving header in the 35th. Those two moments were enough. New England controlled the game and advanced to their first final since 2014.
          </p>

          <p>
            The Revolution are one of MLS’s original clubs. They have reached the championship match five previous times and lost all of them, most recently to the LA Galaxy in 2014. This group is different in composition. Carles Gil remains the central figure, Matt Turner is back in goal, and younger players such as Peyton Miller have taken on larger roles. Harrison’s arrival has given them a different kind of service from the wide areas.
          </p>

          <p>
            Marko Mitrović is in his first year as head coach. He has spoken about the club’s desire to behave like champions before becoming one. Reaching the final validates the approach. Winning it would end a 31-year wait.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-5 text-[#020617]">
            What Friday actually decides
          </h2>

          <p>
            Both clubs have legitimate claims. Vancouver finished the regular season with the best record in the West and have home advantage. They know what the final feels like. New England have the experience of multiple failed attempts and the motivation that comes with never having won.
          </p>

          <p>
            The Whitecaps will be favored at home. BC Place has been loud in this postseason, and the crowd of 50,240 for the conference final was a Western Conference record. New England have been strong away from home in stretches this year, but they have not faced a team of Vancouver’s current form in a final.
          </p>

          <p>
            White and Harrison are the clearest individual storylines. One has scored the goals that put his team back in the final. The other has created the goals that put his team there for the first time in more than a decade. Both have been central to their clubs’ runs.
          </p>

          <p>
            The larger point is simpler. MLS Cup has a history of first-time winners in recent years. Vancouver and New England are both still looking for their first. One of them will leave BC Place with the trophy. The other will add another final appearance to a list that does not yet include a championship.
          </p>

          <p>
            Friday will not rewrite the histories of either club. It will end one of them.
          </p>

        </section>

        {/* Article Footer */}
        <footer className="mt-16 border-t pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-600">
          <div>
            <p>Published: December 14, 2026</p>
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
