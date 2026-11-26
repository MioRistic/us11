
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaFacebookF,
  FaTwitter,
  FaWhatsapp,
} from 'react-icons/fa';
import { FiCopy } from 'react-icons/fi';

export default function MLSNewPlayoffFormat2027() {
  const [currentUrl, setCurrentUrl] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const title =
    'MLS’s New Playoff Format Could Finally Deliver the Kind of Drama European Fans Take for Granted';

  const shareText = title;

  return (
    <article className="w-full min-h-screen bg-white text-[#020617]">
      <div className="max-w-4xl mx-auto py-12 px-4 md:px-0">

        {/* HEADER */}
        <header className="mb-8">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="text-xs font-bold uppercase tracking-wider bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
              MLS
            </span>

            <span className="text-xs font-bold uppercase tracking-wider bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
              MLS Playoffs
            </span>

            <span className="text-xs font-bold uppercase tracking-wider bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
              Analysis
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-3">
            {title}
          </h1>

          <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 mb-6">
            <span>By Mio Ristić</span>
            <span>•</span>
            <time dateTime="2026-11-26">November 26, 2026</time>
          </div>

          {/* SOCIAL SHARE */}
          <div className="flex items-center gap-3">
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on Facebook"
              className="p-2 rounded-full bg-[#1877F2] text-white hover:opacity-80 transition"
            >
              <FaFacebookF size={20} />
            </a>

            <a
              href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(shareText)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on X"
              className="p-2 rounded-full bg-black text-white hover:opacity-80 transition"
            >
              <FaTwitter size={20} />
            </a>

            <a
              href={`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + ' ' + currentUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on WhatsApp"
              className="p-2 rounded-full bg-[#25D366] text-white hover:opacity-80 transition"
            >
              <FaWhatsapp size={20} />
            </a>

            <button
              onClick={handleCopyLink}
              aria-label="Copy article link"
              className="p-2 rounded-full bg-black text-white hover:bg-white hover:text-black transition"
            >
              <FiCopy size={20} />
            </button>

            {copied && (
              <span className="text-sm text-gray-500">
                Link copied!
              </span>
            )}
          </div>
        </header>

        {/* HERO IMAGE */}
        <figure className="relative w-full rounded-3xl overflow-hidden shadow-md mb-10 aspect-[16/9]">
          <Image
            src="https://images.mlssoccer.com/image/private/t_editorial_landscape_8_desktop_mobile/mls/ydvfoajxnvln9pmluznz.jpg"
            alt="Major League Soccer and its evolving playoff format"
            fill
            className="object-cover"
            priority
            unoptimized
          />
          <figcaption className="absolute bottom-3 right-3 bg-black/75 text-white text-[10px] sm:text-xs px-3 py-2 rounded font-medium text-right leading-relaxed">
            MLS
          </figcaption>
        </figure>

        {/* ARTICLE BODY */}
        <section className="prose prose-lg max-w-none leading-relaxed space-y-6">

          <p>
            Major League Soccer is about to take one of its most
            significant steps toward making its postseason feel
            more familiar to fans of the European game.
          </p>

          <p>
            According to sources briefed on the plans, MLS owners
            have agreed on a new postseason format that is expected
            to debut with the 2027-28 season — the first under the
            league’s long-awaited summer-to-spring calendar.
            The league has yet to formally announce the full
            playoff details.
          </p>

          <p>
            Sixteen teams are expected to qualify, down from
            the current 18. The wild-card round disappears.
            The first two rounds become home-and-home aggregate
            series. The semifinals and MLS Cup remain
            single-elimination. Ties after two legs would be
            settled by extra time and penalties. There would
            be no away-goals rule.
          </p>

          <p>
            It is, on the surface, a simpler system.
            In practice, it may prove far more interesting.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-10 mb-4">
            A format that finally rewards both quality and theater
          </h2>

          <p>
            For years, MLS playoffs have felt distinctly
            American: best-of-three series that could drag
            on, wild-card games that diluted the field,
            and a structure that often rewarded survival
            more than excellence. The new model moves
            closer to the two-legged ties that define
            European football.
          </p>

          <p>
            Home-and-home series create a different
            kind of tension. A first-leg 0-0 or 1-0
            does not end the story; it sets up a
            second act. Managers must manage risk
            across two matches. Players who disappear
            in one game can still decide the tie
            in the other.
          </p>

          <p>
            And because every qualifying team is
            expected to be guaranteed at least one
            home game, with advancing teams getting
            more, the format protects the revenue
            that matters most to clubs while still
            raising the competitive bar.
          </p>

          <p>
            Reducing the field from 18 to 16 is
            not dramatic, but it matters. It raises
            the cost of a slow start or a midseason
            collapse. Combined with the broader
            structural changes coming in 2027-28
            — the move away from pure conferences
            toward five six-team divisions and
            greater influence from a single table
            — the regular season should carry
            more weight than it does today.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-10 mb-4">
            The calendar makes it all make more sense
          </h2>

          <p>
            The playoff redesign does not exist
            in isolation. It arrives with MLS’s
            shift to a July-to-May calendar,
            complete with a midwinter break
            from mid-December to early February
            and the postseason staged in May.
          </p>

          <p>
            That timing is significant. Playoff
            soccer in May means better weather
            in most markets, less overlap with
            the NFL regular season, and a clearer
            runway around FIFA windows. It also
            aligns MLS more closely with the
            global calendar, which should help
            with player availability, transfer
            windows and the overall rhythm
            of the season.
          </p>

          <p>
            Before the full switch, there is
            still the 2027 Sprint Season:
            a 14-game, intra-conference campaign
            from mid-February to early May,
            followed by a pure single-elimination
            16-team playoff. It is a transitional
            bridge, not the final product.
            The real test begins in July 2027.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-10 mb-4">
            Why this could feel more like Europe
          </h2>

          <p>
            The strongest argument for the new
            system is not just structural —
            it is aesthetic and competitive.
            Two-legged ties force a different
            kind of football. Teams cannot
            simply bunker for 90 minutes and
            hope for penalties. They have
            to solve problems over 180 minutes.
          </p>

          <p>
            That does not guarantee open
            football in every match. A cautious
            first leg is still possible.
            But the format creates a different
            kind of tactical tension, with
            teams having to consider the
            aggregate score and the second
            leg as part of the same contest.
          </p>

          <p>
            Supporters who have watched
            Champions League or Europa League
            nights understand the appeal.
            There is a narrative arc to a
            two-leg tie that a single game
            rarely matches. When it works,
            it feels bigger. When it is tight,
            the second leg can become
            genuinely tense.
          </p>

          <p>
            MLS has rarely given itself
            the structure to produce that
            kind of drama consistently.
            This format gives it a better
            chance.
          </p>

          <p>
            There are legitimate questions.
            Home-and-home can occasionally
            produce cautious first legs.
            Northern clubs will still have
            to navigate cold weather in the
            early and late parts of the
            regular season. And the league
            still has not fully clarified
            how hosting order will be
            decided.
          </p>

          <p>
            Historically, the higher seed
            has hosted the second leg.
            If that approach remains,
            the regular-season standings
            could have a significant
            influence on how teams
            approach the postseason.
          </p>

          <p>
            But the direction is clear:
            fewer teams, higher stakes,
            more European-style ties,
            and a calendar that finally
            matches the rest of the
            football world.
          </p>

          <p>
            MLS has changed its playoff
            format many times. This
            version feels different —
            not because it is perfect,
            but because it is the first
            one that seems deliberately
            designed to make the matches
            themselves better and more
            attractive.
          </p>

          <p>
            If the product on the field
            matches the structure, the
            2027-28 postseason could
            finally feel less like an
            American sports tournament
            and more like the football
            many fans have always wanted
            the league to deliver.
          </p>

        </section>

        {/* FOOTER */}
        <footer className="mt-16 border-t pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-600">
          <div>
            <p>Published: November 26, 2026</p>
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
