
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

export default function AmericansInEuropeNovember2026() {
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
    'Americans in Europe: A Solid Weekend of Scattered Contributions, With Pulisic, Aaronson, Cardoso and Berhalter in the Spotlight';

  const shareText = title;

  return (
    <article className="w-full min-h-screen bg-white text-[#020617]">
      <div className="max-w-4xl mx-auto py-12 px-4 md:px-0">

        {/* HEADER */}
        <header className="mb-8">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="text-xs font-bold uppercase tracking-wider bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
              USMNT
            </span>

            <span className="text-xs font-bold uppercase tracking-wider bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
              Americans Abroad
            </span>

            <span className="text-xs font-bold uppercase tracking-wider bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
              European Football
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-3">
            {title}
          </h1>

          <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 mb-6">
            <span>By Mio Ristić</span>
            <span>•</span>
            <time dateTime="2026-11-23">November 23, 2026</time>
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
            src="https://assets.goal.com/images/v3/imago-sport-1086263234/crop/MM5DIMBTGY5DEMRXGA5G433XMU5DAORSGEYA====/imago-image.jpeg?quality=60&auto=webp&format=pjpg&width=1920"
            alt="American footballers competing in European football"
            fill
            className="object-cover"
            priority
            unoptimized
          />

          <figcaption className="absolute bottom-3 right-3 bg-black/75 text-white text-[10px] sm:text-xs px-3 py-2 rounded font-medium text-right leading-relaxed">
            Credit: IMAGO / Every Second Media
          </figcaption>
        </figure>

        {/* ARTICLE BODY */}
        <section className="prose prose-lg max-w-none leading-relaxed space-y-6">

          <p>
            The weekend of November 21–22, 2026, was not an explosion
            of American talent across Europe. It was something more
            measured, but still useful: a steady collection of
            contributions, minutes and positive results.
          </p>

          <p>
            There were goals and assists in important wins, regular
            playing time for most of the established starters and
            encouraging moments from players looking to strengthen
            their position. Christian Pulisic continued his scoring
            form, Brenden Aaronson made an impact off the bench in a
            major result, Johnny Cardoso opened his account for the
            season and Sebastian Berhalter delivered a productive
            afternoon in the Championship.
          </p>

          <p>
            The overall assessment of the USMNT contingent sits
            somewhere around 6.5 to 7 out of 10. It was not a weekend
            of widespread brilliance, but neither was it one of
            disappointment. The leading figures largely did their
            jobs, while a handful of younger players and those still
            fighting for consistent roles experienced more mixed
            fortunes.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-10 mb-4">
            A weekend of useful contributions
          </h2>

          <p>
            The most encouraging aspect was the range of players who
            contributed to their teams’ results.
          </p>

          <p>
            Pulisic remains one of the most reliable attacking outlets
            in Europe, and his latest goal was another reminder of the
            form he has carried into the season. Aaronson made the
            most of his opportunity from the bench, while Cardoso and
            Berhalter added goals and assists in important victories.
          </p>

          <p>
            The midfielders who have become regular parts of the
            national-team picture — Tyler Adams, Weston McKennie and
            Tanner Tessmann — were involved in solid team performances.
            Their contributions were less visible on the scoresheet,
            but no less relevant to the weekend’s overall picture.
          </p>

          <p>
            There were also some less comfortable outings. Alex
            Freeman played the full 90 minutes against Barcelona in
            a defeat, while Chris Richards endured a difficult day
            with Crystal Palace. Timothy Weah and Yunus Musah had
            quieter performances, and players such as Freeman
            continue to gain experience at a demanding level.
          </p>

          <p>
            There were no major injury concerns or off-field
            distractions to dominate the weekend. For the USMNT,
            it was a useful reminder that several established
            players are in working form, while others are still
            building momentum and competing for minutes.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-10 mb-4">
            Italy: Pulisic keeps delivering
          </h2>

          <h3 className="text-xl md:text-2xl font-bold mt-8 mb-3">
            AC Milan 5-1 Frosinone
          </h3>

          <p>
            Milan produced one of their most convincing performances
            of the season, and Pulisic was once again among the
            players who made the difference.
          </p>

          <p>
            The American started and played 81 minutes, scoring his
            fifth goal of the season in the 68th minute. His finish
            came after a sharp dribble and a transition attack, a
            sequence that reflected the qualities he has brought
            to Milan throughout the campaign.
          </p>

          <p>
            Pulisic’s contribution was not simply about adding
            another goal to his tally. He remains an important
            part of Milan’s ability to turn possession into direct
            attacking threat, particularly when space opens up
            in transition.
          </p>

          <p>
            Yunus Musah also started and played 71 minutes.
            Milan were efficient going forward, and the two
            Americans were part of a performance that gave
            the club little reason to look back.
          </p>

          <h3 className="text-xl md:text-2xl font-bold mt-8 mb-3">
            Juventus 4-0 Venezia
          </h3>

          <p>
            Juventus took time to find their rhythm, but the
            second half brought a more convincing performance
            and a comfortable result.
          </p>

          <p>
            Weston McKennie started and played the full 90
            minutes. He was active in the attacking phase,
            including a shot that led to Nick Woltemade’s
            opening goal, and continued to provide the energy
            and versatility that have made him a valuable
            part of the midfield.
          </p>

          <p>
            Gianluca Busio also started for Venezia and played
            90 minutes in the defeat. It was a difficult
            afternoon for his side, but another full match
            of responsibility at this level.
          </p>

          <p>
            McKennie’s weekend was not defined by a goal
            or an assist. It was the kind of dependable,
            industrious performance that helps Juventus
            control a match once they begin to impose
            themselves.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-10 mb-4">
            Spain: Cardoso finds the net
          </h2>

          <h3 className="text-xl md:text-2xl font-bold mt-8 mb-3">
            Getafe 0-3 Atlético Madrid
          </h3>

          <p>
            Atlético Madrid secured a comfortable win,
            with Johnny Cardoso providing an important
            individual moment.
          </p>

          <p>
            The American midfielder scored his first goal
            of the season in the 30th minute, reacting to
            a goalkeeper’s error from a corner to finish
            from close range. He started the match but
            was replaced at halftime after receiving
            a yellow card.
          </p>

          <p>
            It was a relatively short appearance, but
            a meaningful one. For a midfielder still
            looking to build rhythm and confidence,
            getting on the scoresheet in a convincing
            away win is a positive step.
          </p>

          <h3 className="text-xl md:text-2xl font-bold mt-8 mb-3">
            Barcelona 3-2 Villarreal
          </h3>

          <p>
            Villarreal were beaten in a difficult contest
            against Barcelona, with Alex Freeman starting
            and playing the full 90 minutes.
          </p>

          <p>
            Freeman was not the central figure in the
            match, but he was asked to handle a demanding
            assignment against one of Europe’s strongest
            attacking sides. The result was disappointing,
            yet the experience of completing a full match
            in that environment remains valuable for a
            young player continuing to establish himself.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-10 mb-4">
            England: Aaronson makes his moment count
          </h2>

          <h3 className="text-xl md:text-2xl font-bold mt-8 mb-3">
            Chelsea 1-4 Leeds United
          </h3>

          <p>
            Leeds produced one of the weekend’s standout
            results, earning a remarkable win at Stamford
            Bridge and their first victory there since 1999.
          </p>

          <p>
            Brenden Aaronson came off the bench around
            the 73rd minute and scored in stoppage time
            to put the result beyond doubt. His goal
            came on the counterattack, capping a
            performance that turned a major team result
            into an even more memorable afternoon
            for the American.
          </p>

          <p>
            Aaronson’s role was limited in terms of
            minutes, but his impact was immediate.
            For a player whose value often comes from
            pressing, movement and energy, arriving
            late and making a decisive contribution
            was exactly the kind of opportunity
            he needed.
          </p>

          <h3 className="text-xl md:text-2xl font-bold mt-8 mb-3">
            Bournemouth 2-0 Nottingham Forest
          </h3>

          <p>
            Bournemouth continued their positive run
            with a clean-sheet victory.
          </p>

          <p>
            Tyler Adams started and played 69 minutes,
            providing a steady presence in midfield.
            It was a familiar kind of performance
            from the American: disciplined, energetic
            and focused on helping his team maintain
            control.
          </p>

          <p>
            Adams did not need to produce a headline
            moment. Bournemouth’s clean sheet and
            comfortable result offered a good reflection
            of the work done across the team, including
            in the middle of the pitch.
          </p>

          <h3 className="text-xl md:text-2xl font-bold mt-8 mb-3">
            Middlesbrough 2-0 Bristol City
          </h3>

          <p>
            Middlesbrough remained at the top of the
            Championship table with a convincing win,
            and the American contingent played a
            productive role.
          </p>

          <p>
            Sebastian Berhalter started and assisted
            the opening goal, delivering the corner
            that Malanda converted. He played 77
            minutes, while Aidan Morris and Max
            Arfsten each completed the full 90.
          </p>

          <p>
            It was one of the more encouraging
            collective performances from American
            players over the weekend. Berhalter’s
            set-piece contribution gave him a direct
            return, while Morris and Arfsten provided
            continuity and work rate in a team that
            continues to set the pace in the division.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-10 mb-4">
            Germany: Tillman contributes in Leverkusen’s rout
          </h2>

          <h3 className="text-xl md:text-2xl font-bold mt-8 mb-3">
            Bayer Leverkusen 4-0 Paderborn
          </h3>

          <p>
            Leverkusen dominated the match, and Malik
            Tillman was among their more effective
            performers.
          </p>

          <p>
            The American started, played 67 minutes
            and assisted the opening goal for Afonso
            Moreira. He was also active in duels and
            contributed to a performance that gave
            Leverkusen control of the contest.
          </p>

          <p>
            It was a strong individual outing, even
            as discussion after the match turned
            to his relationship with the supporters.
            On the pitch, however, Tillman delivered
            the kind of contribution that should
            strengthen his position.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-10 mb-4">
            France: Solid minutes in midfield
          </h2>

          <h3 className="text-xl md:text-2xl font-bold mt-8 mb-3">
            Lyon 1-0 Lille
          </h3>

          <p>
            Lyon secured an important three points,
            with Tanner Tessmann starting and playing
            the full 90 minutes.
          </p>

          <p>
            His performance was not built around
            a decisive moment, but he provided a
            steady presence in midfield during
            a narrow win. For Tessmann, regular
            minutes in a competitive Ligue 1 side
            remain an important part of his
            development and growing role.
          </p>

          <h3 className="text-xl md:text-2xl font-bold mt-8 mb-3">
            Marseille 3-2 Le Mans
          </h3>

          <p>
            Marseille came through a difficult
            match, with Timothy Weah starting
            and playing the full 90 minutes.
          </p>

          <p>
            Weah did not register a goal or
            assist this time, but he was involved
            throughout the contest. It was a
            quieter weekend for him compared
            with some of the other Americans,
            though the full match offered
            another opportunity to build
            consistency.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-10 mb-4">
            The bigger picture
          </h2>

          <p>
            This was a weekend defined less by
            one outstanding performance than
            by a series of useful contributions.
          </p>

          <p>
            Pulisic remains in form and continues
            to be one of the most dependable
            American attacking players in Europe.
            Aaronson showed the value of making
            an impact from the bench, Cardoso
            found an important first goal of
            the season and Berhalter contributed
            directly to a Championship victory.
          </p>

          <p>
            The established midfield group also
            enjoyed a largely positive weekend,
            while the younger players and those
            still competing for regular minutes
            experienced a mixture of results
            and performances.
          </p>

          <p>
            For the USMNT, the overall picture
            is encouraging without being
            spectacular. Several key players
            are playing regularly, contributing
            to winning teams and maintaining
            their rhythm. The next step is
            for more of the players on the
            margins — particularly those
            still developing or fighting
            for a place — to turn promising
            appearances into consistent
            influence.
          </p>

          <p>
            A solid weekend, then. Not a
            statement from the entire
            American contingent, but enough
            positive signs to keep the
            momentum moving.
          </p>

        </section>

        {/* FOOTER */}
        <footer className="mt-16 border-t pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-600">
          <div>
            <p>Published: November 23, 2026</p>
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
