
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

export default function MattFreesePalermoTraining() {
  const [copied, setCopied] = useState(false);

  const articleUrl =
    'https://www.us11fc.com/news/matt-freese-palermo-training-nycfc';

  const shareText =
    'Matt Freese Is Training With Palermo. The Real Value Might Be Off the Field';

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
            Matt Freese Is Training With Palermo. The Real Value Might
            Be Off the Field
          </h1>

          <p className="text-xl md:text-2xl text-[#475569] leading-relaxed mb-7">
            NYCFC’s goalkeeper is spending part of his offseason with
            Palermo, gaining a different training environment without
            any plans for a permanent move or competitive appearances.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-y border-gray-200 py-5">
            <div>
              <p className="font-semibold text-sm">
                By Mio Ristić
              </p>
              <p className="text-sm text-gray-500 mt-1">
                December 4, 2026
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
            src="https://assets.goal.com/images/v3/getty-2222812294/crop/MM5DKMBQHE5DEOBRHA5G433XMU5DAORSGU4A====/GettyImages-2222812294.jpg?auto=webp&format=pjpg&width=2048&quality=60"
            alt="Matt Freese during a football match"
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
            Matt Freese is spending part of his offseason training with
            Palermo in Italy. The arrangement is temporary, logistical,
            and made possible by the fact that both clubs sit inside
            the City Football Group. It is not a loan. He will not play
            official matches. He is expected back in New York in January
            when NYCFC open preseason.
          </p>

          <p>
            Still, the stint is more interesting than a standard
            offseason workout block.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-5 text-[#020617]">
            A Change of Environment After a Hard Year
          </h2>

          <p>
            Freese started for the United States at the 2026 World Cup
            and played 33 regular-season games for New York City FC.
            He posted respectable numbers — six clean sheets, 41 goals
            conceded — but the club missed the playoffs after reaching
            the Eastern Conference Final the year before. Pascal Jansen
            was fired in November. The team enters the winter without
            a permanent head coach.
          </p>

          <p>
            In that context, training with a Serie B side that is
            currently leading its division is a practical way to stay
            sharp. Palermo are chasing promotion under Filippo Inzaghi.
            The daily environment is professional, competitive, and
            different from the one Freese left in New York. For a
            goalkeeper coming off a World Cup and a season that ended
            without postseason soccer, that change has value.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-5 text-[#020617]">
            The Goalkeeping Picture in Palermo
          </h2>

          <p>
            Freese is not walking into a open competition for the
            starting job. Palermo’s clear first-choice goalkeeper is
            Mattia Perin, the former Juventus and Genoa keeper who has
            Serie A and international experience. Perin is the
            established No. 1 while the club pushes for promotion.
            The rest of the goalkeeping group consists of backups and
            younger players who see limited minutes.
          </p>

          <p>
            Because Freese is only training and is not registered, he
            sits outside that hierarchy. He will work with Perin and
            the other goalkeepers in sessions, but he will not be
            competing for match minutes. That is, in some ways, the
            point. He gets to train at a high level without the
            immediate pressure of trying to displace an experienced
            starter in a promotion race.
          </p>

          <p>
            The benefit is more about the work itself: different
            coaching voices, a different style of training, and time
            around a goalkeeper who has operated at a higher level in
            Europe. For Freese, who has spent his entire professional
            career in MLS, that exposure is useful even if it does not
            produce any official appearances.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-5 text-[#020617]">
            What It Does and Does Not Mean
          </h2>

          <p>
            This is not a trial for a permanent move. Nothing in the
            reporting suggests Palermo or NYCFC are exploring a
            longer-term arrangement. Freese remains under contract in
            New York through 2030. The expectation is that he returns
            for the 2027 Sprint Season as NYCFC’s primary goalkeeper
            while the club continues its search for a new head coach.
          </p>

          <p>
            The United States also have a December camp beginning next
            week. U.S. Soccer has not yet named the roster, so it is
            unclear whether Freese will be included. He was called into
            the November camp but did not play.
          </p>

          <p>
            For now, the story is straightforward. A goalkeeper whose
            club missed the playoffs and whose national team has a
            winter camp is using the break to train with another City
            Football Group side. The competition in Palermo is real,
            but it does not directly involve him. The value is in the
            work, the change of setting, and the chance to stay active
            before MLS returns.
          </p>

          <p>
            Whether any of it carries over into 2027 will depend on
            what Freese looks like when he gets back to New York, and
            on who is coaching him when he arrives.
          </p>

        </section>

        <footer className="mt-16 border-t pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-600">
          <div>
            <p>Published: 
                December 4, 2026</p>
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
