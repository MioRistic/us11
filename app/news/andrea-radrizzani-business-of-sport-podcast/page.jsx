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

export default function AndreaRadrizzaniBusinessOfSport() {
  const [copied, setCopied] = useState(false);

  const articleUrl =
    'https://www.us11fc.com/news/andrea-radrizzani-mls-investor-logic';

  const shareText =
    'Andrea Radrizzani’s Investor Logic and What It Means for MLS';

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
            Andrea Radrizzani’s Investor Logic and What It Means for MLS
          </h1>

          <p className="text-xl md:text-2xl text-[#475569] leading-relaxed mb-7">
            The former Leeds owner appeared on the Business of Sport podcast. His commercial view of football raises useful questions for MLS.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-y border-gray-200 py-5">
            <div>
              <p className="font-semibold text-sm">
                By Mio Ristić
              </p>
              <p className="text-sm text-gray-500 mt-1">
                December 11, 2026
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
            src="/images/radrizzani.jpg"
            alt="Andrea Radrizzani"
            fill
            className="object-cover"
            priority
          />
          <figcaption className="absolute bottom-0 right-0 bg-black/70 text-white text-xs px-3 py-2 rounded-tl-lg">
            Getty
          </figcaption>
        </figure>

        {/* Article Content */}
        <section className="prose prose-lg max-w-none leading-relaxed space-y-6">

          <p>
            Andrea Radrizzani is not a football man in the traditional sense. He is a media and sports entrepreneur who has spent most of his career on the commercial side of the game.
          </p>

          <p>
            He co-founded MP & Silva, one of the world’s major sports media rights agencies, and later launched Eleven Sports. Through his investment vehicle Aser Ventures he bought Leeds United in 2017, brought Marcelo Bielsa to Elland Road, and oversaw the club’s return to the Premier League after 16 years. He later sold his majority stake to 49ers Enterprises in 2023. More recently he has been involved with Sampdoria and remains active in media, including as a minority shareholder and board member at DAZN.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-5 text-[#020617]">
            The Business of Sport Interview
          </h2>

          <p>
            This month he appeared on the <em>Business of Sport</em> podcast (Episode 149, December 8). The conversation focused primarily on the personal and financial cost of owning a historic English club, the decisions that led to relegation at Leeds, and why he eventually sold. He was unusually open about the mental toll of the job and acknowledged that selling when he did was, in hindsight, a mistake from a business perspective.
          </p>

          <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-md my-8">
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src="https://www.youtube.com/embed/OJXxANv3nxE"
              title="Andrea Radrizzani on the Business of Sport"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-5 text-[#020617]">
            An Investor’s View of Quality
          </h2>
          {/* Quote Block – Radrizzani on MLS */}
<blockquote className="border-l-4 border-black pl-6 my-10 py-2">
  <p className="text-xl md:text-2xl font-medium leading-relaxed text-[#020617] mb-4">
    “MLS doesn’t lack infrastructure or brands. What it lacks is quality players — not one or two big names like Beckham or Ibrahimović, but a large influx of good players in their prime, between 22 and 26, or even younger.
  </p>
  <p className="text-xl md:text-2xl font-medium leading-relaxed text-[#020617] mb-4">
    Before the pandemic I spoke with Don Garber and proposed creating a fund that would bring in around 100 internationals and top players, working with the biggest agencies. That kind of influx could take MLS media rights from around $200 million to $1.5 billion or more. There’s no reason MLS should be behind Serie A in media value.
  </p>
  <p className="text-xl md:text-2xl font-medium leading-relaxed text-[#020617] mb-4">
    The United States has excellent infrastructure, the English language, good schools, and globally known cities — New York, Los Angeles, Miami, Seattle, Vegas. For players and their families that is often more attractive than smaller European cities.
  </p>
  <p className="text-xl md:text-2xl font-medium leading-relaxed text-[#020617]">
    People watch Hollywood movies when the actors are good. Bringing in five players changes nothing. Bringing in 100 to 150 good players means almost every club has quality, and then the audience starts following the league.”
  </p>
  <footer className="mt-4 text-sm text-gray-500 font-medium">
    — Andrea Radrizzani, Business of Sport podcast (Episode 149)
  </footer>
</blockquote>
          <p>
            What makes Radrizzani interesting beyond that personal story is how he consistently frames football as a commercial product rather than simply a sporting one.
          </p>

          <p>
            In various recent interviews he has returned to the same idea: isolated superstar signings can generate attention, but they do not systematically raise the quality of a league. His broader view is that sustained improvement requires a larger pool of high-level players in their prime years, not just a handful of global names at the end of their careers. That thinking is less about any single league and more about how he evaluates the gap between marketing impact and actual competitive depth.
          </p>

          <p>
            It is an investor’s logic. Radrizzani has spent decades selling and packaging sports rights. He understands that broadcasters and sponsors ultimately pay for consistent quality and recognizable talent across multiple teams, not for one or two viral stories. A league that can put 100–150 players of real quality on the pitch across a season has a different commercial ceiling than one that relies on a few marquee arrivals.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-5 text-[#020617]">
            What This Means for MLS
          </h2>

          <p>
            Whether that model is realistic in MLS is a separate question. The league has clear structural advantages — a large domestic market, English-language cities that appeal to younger players, and growing commercial infrastructure. It also has structural limits: a closed system, complex roster rules, and a still-developing club culture. Radrizzani has not presented a detailed blueprint for any of that. What he has offered is a reminder that commercial growth and on-pitch quality are linked, and that the former does not automatically follow from a few high-profile signings.
          </p>

          <p>
            For a league still deciding how aggressively it wants to compete for prime-age talent, that distinction is worth keeping in mind.
          </p>

        </section>

        {/* Article Footer */}
        <footer className="mt-16 border-t pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-600">
          <div>
            <p>Published: December 11, 2026</p>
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
