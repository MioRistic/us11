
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

export default function RobbieKeaneNYCFCJob() {
  const [copied, setCopied] = useState(false);

  const articleUrl =
    'https://www.us11fc.com/news/robbie-keane-nycfc-head-coach-finalist';

  const shareText =
    'Robbie Keane Is a Finalist for the NYCFC Job. The Fit Is Clearer Than It First Appears';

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
            Robbie Keane Is a Finalist for the NYCFC Job. The Fit Is
            Clearer Than It First Appears
          </h1>

          <p className="text-xl md:text-2xl text-[#475569] leading-relaxed mb-7">
            The former LA Galaxy striker has reached the final stage
            of NYCFC’s coaching search after winning league titles
            with Maccabi Tel Aviv and Ferencváros.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-y border-gray-200 py-5">
            <div>
              <p className="font-semibold text-sm">
                By Mio Ristić
              </p>
              <p className="text-sm text-gray-500 mt-1">
                December 8, 2026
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
            src="https://i.ibb.co/xqPfjv0s/4747263-4-org-Getty-Images-2195554596.jpg"
            alt="Robbie Keane during his football career"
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
            New York City FC are looking for a new head coach after
            parting ways with Pascal Jansen. Among the finalists is
            Robbie Keane, the former Ireland striker and LA Galaxy
            star who has spent the past few years winning titles in
            Israel and Hungary.
          </p>

          <p>
            The Athletic reported on December 4 that Keane has
            interviewed and is in the final stage of the process
            alongside a small group of other candidates. No decision
            has been made public, and the club has not confirmed the
            shortlist. Still, the report has enough detail and
            sourcing to be taken seriously.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-5 text-[#020617]">
            A Short Coaching Career, Already With Silverware
          </h2>

          <p>
            Keane retired as a player in 2018 after a career that
            included 68 goals for Ireland and three MLS Cups with the
            Galaxy. His move into management has been relatively brief
            but productive. He won the Israeli league title with
            Maccabi Tel Aviv in 2024, then took over at Ferencváros
            in early 2025 — replacing Jansen, who had left for NYCFC —
            and delivered the Hungarian championship in 2025-26 before
            stepping down in May.
          </p>

          <p>
            That track record is thin by the standards of most MLS
            coaching searches. It is also unusually successful for
            the amount of time he has spent on the sideline. Keane
            has not coached in a major European league, but he has
            shown he can win domestic titles in competitive
            environments outside the Premier League.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-5 text-[#020617]">
            The MLS Connection
          </h2>

          <p>
            Keane’s familiarity with Major League Soccer is the most
            obvious part of the appeal. Between 2011 and 2016 he scored
            104 goals and provided 41 assists in 165 appearances for
            LA Galaxy. He was named the league’s MVP in 2014 and won
            the MLS Cup in 2011, 2012 and 2014. He understands the
            travel, the salary structure, and the rhythms of an MLS
            season better than most European coaches who arrive
            without prior experience in the league.
          </p>

          <p>
            There is also a personal link inside the building. NYCFC
            sporting director Todd Dunivant was a teammate of Keane’s
            at the Galaxy. That relationship does not guarantee
            anything, but it is the kind of connection that often
            matters when a club is deciding between finalists.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-5 text-[#020617]">
            Why NYCFC Are Looking
          </h2>

          <p>
            The club finished 11th in the Eastern Conference in 2026
            with a 10-12-12 record and 42 points, missing the playoffs
            by four points. They did so with a payroll near $25
            million, ninth-highest in the league. Jansen was dismissed
            at the end of the season. The expectation is that the
            next coach will be charged with making a high-spending
            roster more consistent and getting the team into the
            postseason on a regular basis as NYCFC prepare for the
            move into Etihad Park.
          </p>

          <p>
            Keane is not the only name in the process, and there is
            no indication he is the favorite. What the reporting
            does confirm is that a coach with MLS pedigree and recent
            title-winning experience in Europe has reached the final
            stage. For a club that has cycled through several coaches
            in recent years, that combination is at least worth
            evaluating.
          </p>

          <p>
            Whether it turns into an appointment remains to be seen.
            For now, Keane is one of a small number of candidates
            still in the conversation.
          </p>

        </section>

        {/* Article Footer */}
        <footer className="mt-16 border-t pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-600">
          <div>
            <p>Published: December 7, 2026</p>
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
