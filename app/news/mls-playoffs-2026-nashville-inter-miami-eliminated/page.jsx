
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

export default function MLSPlayoffs2026NashvilleMiami() {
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
    'MLS Playoffs 2026: Nashville SC and Inter Miami Eliminated as MLS Cup Race Opens Up';

  const shareText = title;

  return (
    <article className="w-full min-h-screen bg-white text-[#020617]">
      <div className="max-w-4xl mx-auto py-12 px-4 md:px-0">

        <header className="mb-8">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-600">
              MLS
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-600">
              MLS Playoffs
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-600">
              Analysis
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight mb-5">
            MLS Playoffs 2026: Nashville SC and Inter Miami Eliminated as MLS Cup Race Opens Up
          </h1>

          <p className="text-gray-600 text-sm mb-6">
            By Mio Ristić · November 30, 2026
          </p>

          <div className="flex items-center gap-3 mb-8">
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on Facebook"
              className="p-2 rounded-full bg-[#1877F2] text-white hover:opacity-80 transition"
            >
              <FaFacebookF />
            </a>

            <a
              href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(shareText)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on X"
              className="p-2 rounded-full bg-black text-white hover:opacity-80 transition"
            >
              <FaTwitter />
            </a>

            <a
              href={`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + ' ' + currentUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on WhatsApp"
              className="p-2 rounded-full bg-[#25D366] text-white hover:opacity-80 transition"
            >
              <FaWhatsapp />
            </a>

            <button
              onClick={handleCopyLink}
              aria-label="Copy article link"
              className="p-2 rounded-full bg-black text-white hover:bg-white hover:text-black transition"
            >
              <FiCopy />
            </button>

            {copied && (
              <span className="text-xs text-gray-500">Link copied!</span>
            )}
          </div>
        </header>

        <figure className="relative w-full rounded-3xl overflow-hidden shadow-md mb-10 aspect-[16/9]">
          <Image
            src="https://assets.goal.com/images/v3/getty-2307196010/crop/MM5DINJXGY5DENJXGQ5G433XMU5DAORSGM4Q====/GettyImages-2307196010.jpg?quality=60&auto=webp&format=pjpg&width=1920"
            alt="MLS playoff action during the 2026 postseason"
            fill
            className="object-cover"
            priority
            unoptimized
          />
          <figcaption className="absolute bottom-3 right-3 bg-black/75 text-white text-[10px] sm:text-xs px-3 py-2 rounded font-medium text-right leading-relaxed">
            Credit: Getty Images
          </figcaption>
        </figure>

        <section className="prose prose-lg max-w-none leading-relaxed space-y-6">

          <p>
            The road to MLS Cup is suddenly wide open. Following a dramatic Thanksgiving weekend, both the Supporters’ Shield winners and the defending champions have been eliminated from the 2026 MLS Cup Playoffs. The Eastern Conference bracket has been turned upside down, leaving a much less predictable race for the championship.
          </p>

          <p>
            Nashville SC, who finished the regular season with a league-record 77 points, were swept by ninth-seeded FC Cincinnati. A day earlier, Inter Miami and Lionel Messi suffered the same fate against the seventh-seeded Columbus Crew. Both series ended 0-2, and neither eliminated favorite managed to score a single goal.
          </p>

          <p>
            For a league that has spent years trying to balance the excitement of the postseason with the importance of a long regular season, these results have reignited an important question: does the MLS playoff format reward the best teams, or does it give too much room for short-term momentum and unexpected upsets?
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-10 mb-4">
            Nashville SC’s Historic Season Ends in a Stunning Upset
          </h2>

          <p>
            Nashville entered the playoffs as one of the most dominant regular-season teams in MLS history. Their 77-point campaign set a new league benchmark, while their defensive record was equally impressive. They conceded just 25 goals throughout the regular season, establishing themselves as a side built around consistency, control and defensive organization.
          </p>

          <p>
            FC Cincinnati, meanwhile, finished 31 points behind Nashville and conceded 75 goals during the regular season. On paper, the matchup appeared heavily tilted in favor of the Supporters’ Shield winners.
          </p>

          <p>
            The reality was completely different. Cincinnati goalkeeper Roman Celentano delivered two outstanding performances, repeatedly denying Nashville and keeping his team in the tie. The decisive moment arrived in the 88th minute of Game 2, when Samuel Gidi scored the winner and completed one of the most surprising results of the postseason.
          </p>

          <p>
            Nashville failed to score across 180 minutes. A team that had spent the entire regular season setting records was eliminated without finding the net in either playoff game.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-10 mb-4">
            Inter Miami’s Title Defense Ends Against Columbus Crew
          </h2>

          <p>
            Inter Miami’s elimination was just as significant. The defending champions entered the postseason with expectations of another deep run, led by Lionel Messi and a squad that had finished second in the Eastern Conference with 60 points.
          </p>

          <p>
            Columbus Crew immediately put Miami under pressure, winning Game 1 by a convincing 3-0 scoreline in Florida. The return leg in Columbus offered Miami a chance to extend the series, but the breakthrough never came.
          </p>

          <p>
            With the tie approaching a potential penalty shootout, Santiago Rodríguez scored in the 92nd minute to give Columbus the decisive victory. Miami were shut out for a second consecutive game, ending their title defense after just two matches.
          </p>

          <p>
            The result was particularly striking given that Miami had the league’s Golden Boot winner and one of its most recognizable attacking players. Their postseason exit once again raised questions about the balance of the squad and whether individual attacking quality can compensate for defensive weaknesses over a short playoff series.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-10 mb-4">
            The Eastern Conference Is Now Wide Open
          </h2>

          <p>
            With Nashville and Miami eliminated, the remaining Eastern Conference contenders are Charlotte FC, Columbus Crew and FC Cincinnati. None entered the playoffs as the clear favorite, but all three have now earned an opportunity to compete for a place in MLS Cup.
          </p>

          <p>
            The Western Conference has followed a more conventional path. Top seeds Vancouver Whitecaps and FC Dallas advanced, leaving the conference with a clearer hierarchy and fewer surprises than the East.
          </p>

          <p>
            That contrast makes the remaining playoff picture particularly interesting. The East has lost its two biggest headline teams, while the West still features clubs that were expected to challenge for the championship. The result is a postseason that has become difficult to predict, especially with the conference finalists still to be decided.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-10 mb-4">
            Why the MLS Playoff Chaos Is Good for the League
          </h2>

          <p>
            There is a strong argument that this is exactly what MLS wants from its postseason. The regular season identifies the contenders, but the playoffs create the drama that ultimately determines the champion. When a ninth seed eliminates a team with 77 points, the league gets a story that reaches beyond its regular audience.
          </p>

          <p>
            For Cincinnati and Columbus supporters, these victories are defining moments. Both clubs have advanced by combining belief, discipline and decisive performances when the pressure was highest. For neutral viewers, the absence of the two biggest favorites makes the remaining bracket more compelling.
          </p>

          <p>
            There is also a competitive argument. With the leading contenders eliminated, the remaining teams have a genuine opportunity to reach MLS Cup. The conference semifinals and finals are less likely to feel predictable, and every remaining match carries greater significance.
          </p>

          <p>
            MLS has long defended its playoff system by arguing that it creates more meaningful games and delivers the kind of uncertainty that a traditional single-table competition cannot always provide. This weekend offered a powerful example of that philosophy in action.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-10 mb-4">
            The Problem: Does the Regular Season Still Matter Enough?
          </h2>

          <p>
            The other side of the argument is harder to ignore. Nashville produced one of the greatest regular seasons in MLS history, accumulated a record 77 points and conceded only 25 goals. Yet their reward was an early exit without scoring against a team that had finished far behind them.
          </p>

          <p>
            Inter Miami’s elimination tells a similar story. Despite finishing second in the East and featuring the league’s Golden Boot winner, the defending champions could not survive the opening round.
          </p>

          <p>
            This is not an isolated problem. Supporters’ Shield winners have repeatedly struggled to translate regular-season dominance into playoff success. No team has completed the Supporters’ Shield and MLS Cup double since LAFC in 2022.
          </p>

          <p>
            The best-of-three first-round format was intended to reduce the influence of a single bad performance compared with traditional single-elimination matches. Yet this postseason produced two sweeps of heavily favored teams. For critics, the message is familiar: a club can dominate for months, earn home-field advantage and still see its season end after just 180 minutes.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-10 mb-4">
            MLS Is Already Preparing to Change Its Playoff Format
          </h2>

          <p>
            The league is already moving away from the current postseason structure. Beginning with the 2027-28 season, MLS plans to reduce the playoff field to 16 teams and eliminate the wild-card round.
          </p>

          <p>
            The first two rounds will move away from the best-of-three format and use home-and-away aggregate series instead. The semifinals and MLS Cup will remain single-elimination matches.
          </p>

          <p>
            These changes are part of MLS’s wider transition to a summer-to-spring calendar. They are also intended to give the regular season greater importance while preserving the commercial value of hosting playoff matches.
          </p>

          <p>
            It is impossible to know whether the new format would have changed Nashville’s or Miami’s fate this season. What is clear is that the current system continues to create situations in which regular-season achievements can quickly lose their value once the postseason begins.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-10 mb-4">
            The Verdict: Exciting Playoffs, Uncomfortable Questions
          </h2>

          <p>
            An open road to MLS Cup is good for short-term drama. Cincinnati and Columbus deserve credit for eliminating two of the biggest names in the Eastern Conference, and their victories have made the remainder of the tournament far more unpredictable.
          </p>

          <p>
            But the same results raise legitimate questions about how much value MLS places on the regular season. Nashville’s historic campaign and Miami’s title defense both ended before the conference semifinals. The teams that remain have earned their opportunities, but none had looked as dominant as Nashville across the full 34-game campaign.
          </p>

          <p>
            MLS appears to recognize that balance needs to change. Its planned 2027-28 format will create a narrower path to the championship and place greater emphasis on home-and-away performances over multiple matches.
          </p>

          <p>
            For now, the Eastern Conference is wide open. That is excellent news for the teams still competing for the trophy. Whether it is equally good for the credibility of the regular season is a debate MLS cannot afford to ignore.
          </p>

        </section>

        <footer className="mt-16 border-t pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-600">
          <div>
            <p>Published: November 30, 2026</p>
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
