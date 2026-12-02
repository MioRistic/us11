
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

export default function MLSBestXI2026() {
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

  const title = '2026 MLS Best XI: Messi, Griezmann and Nashville SC Lead the Team';

  const players = [
    { role: 'GK', name: 'Brian Schwake', club: 'Nashville SC', top: 'top-[88%]', left: 'left-[50%]' },

    { role: 'CB', name: 'Jeisson Palacios', club: 'Nashville SC', top: 'top-[70%]', left: 'left-[20%]' },
    { role: 'CB', name: 'Maxwell Woledzi', club: 'Nashville SC', top: 'top-[74%]', left: 'left-[50%]' },
    { role: 'RB', name: 'Andy Nájar', club: 'Nashville SC', top: 'top-[70%]', left: 'left-[80%]' },

    { role: 'DM', name: 'Andrés Cubas', club: 'Vancouver Whitecaps', top: 'top-[48%]', left: 'left-[12%]' },
    { role: 'CM', name: 'Evander', club: 'FC Cincinnati', top: 'top-[43%]', left: 'left-[37%]' },
    { role: 'AM', name: 'Carles Gil', club: 'New England Revolution', top: 'top-[43%]', left: 'left-[63%]' },
    { role: 'AM', name: 'Hany Mukhtar', club: 'Nashville SC', top: 'top-[48%]', left: 'left-[88%]' },

    { role: 'LW', name: 'Antoine Griezmann', club: 'Orlando City', top: 'top-[17%]', left: 'left-[15%]' },
    { role: 'ST', name: 'Petar Musa', club: 'FC Dallas', top: 'top-[10%]', left: 'left-[50%]' },
    { role: 'RW', name: 'Lionel Messi', club: 'Inter Miami', top: 'top-[17%]', left: 'left-[85%]' },
  ];

  return (
    <article className="w-full min-h-screen bg-white text-[#020617]">
      <div className="max-w-4xl mx-auto py-12 px-4 md:px-0">

        <header className="mb-8">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-600">MLS</span>
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-600">Best XI</span>
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-600">Analysis</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight mb-5">
            2026 MLS Best XI: Messi, Griezmann and Nashville SC Lead the Team
          </h1>

          <p className="text-gray-600 text-sm mb-6">
            By Mio Ristić · December 2, 2026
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
              href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(title)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on X"
              className="p-2 rounded-full bg-black text-white hover:opacity-80 transition"
            >
              <FaTwitter />
            </a>

            <a
              href={`https://api.whatsapp.com/send?text=${encodeURIComponent(title + ' ' + currentUrl)}`}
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

            {copied && <span className="text-xs text-gray-500">Link copied!</span>}
          </div>
        </header>

        <figure className="relative w-full rounded-3xl overflow-hidden shadow-md mb-10 aspect-[16/9]">
          <Image
            src="https://assets.goal.com/images/v3/getty-2307195619/crop/MM5DINBVGY5DENJQG45G433XMU5DAORSGAYQ====/GettyImages-2307195619.jpg?quality=60&auto=webp&format=pjpg&width=2160"
            alt="Major League Soccer 2026"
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
            Major League Soccer has announced its 2026 Best XI, recognizing the 11 players who stood out across the league during the season. The selection brings together some of the competition's most influential performers, from established international stars to players who enjoyed breakthrough campaigns.
          </p>

          <p>
            Lionel Messi, Antoine Griezmann and Petar Musa lead the attacking line, while the midfield features Evander, Carles Gil, Hany Mukhtar and Andrés Cubas. Nashville SC have the strongest representation, with five players selected following a historic regular season.
          </p>

          <p>
            The team was selected through voting by media members, MLS players and club technical staffs. For the first time in league history, all 11 players represent different nationalities, underlining the international character of Major League Soccer.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-10 mb-4">
            2026 MLS Best XI: Starting Formation
          </h2>

          <p>
            The official selection is arranged in a 3-4-3 formation, with three defenders, four midfielders and three forwards. Brian Schwake takes his place in goal after an outstanding season for Nashville SC.
          </p>

         


          <h2 className="text-2xl md:text-3xl font-bold mt-10 mb-4">
            Goalkeeper
          </h2>

          <h3 className="text-xl font-bold mt-6 mb-2">
            Brian Schwake — Nashville SC
          </h3>

          <p>
            Schwake enjoyed a remarkable first season as Nashville's starting goalkeeper. He recorded 16 clean sheets, tied the MLS single-season record, and led the league in both wins and save percentage. His performances earned him the 2026 MLS Goalkeeper of the Year award and a place in the Best XI.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-10 mb-4">
            Defenders
          </h2>

          <h3 className="text-xl font-bold mt-6 mb-2">Andy Nájar — Nashville SC</h3>
          <p>
            Nájar earns recognition after another influential season on Nashville's right side. His attacking contribution was particularly impressive, with 10 assists during the regular season. His experience, technical quality and ability to create opportunities made him an important part of the league's strongest defensive unit.
          </p>

          <h3 className="text-xl font-bold mt-6 mb-2">Jeisson Palacios — Nashville SC</h3>
          <p>
            Palacios played a key role in Nashville's defensive success. His positioning, physical presence and consistency helped the club build one of the most effective defensive units in MLS, making him a deserved member of the Best XI.
          </p>

          <h3 className="text-xl font-bold mt-6 mb-2">Maxwell Woledzi — Nashville SC</h3>
          <p>
            Woledzi's performances were central to Nashville's historic campaign. The Ghanaian defender combined defensive authority with impressive composure in possession. He was also named MLS Defender of the Year, adding another major individual honor to his season.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-10 mb-4">
            Midfielders
          </h2>

          <h3 className="text-xl font-bold mt-6 mb-2">Andrés Cubas — Vancouver Whitecaps</h3>
          <p>
            Cubas provided the defensive foundation for Vancouver's midfield. He led MLS in tackles won with 62 and added five assists, recording the strongest attacking contribution of his career. His ability to recover possession and protect the defense earned him his first Best XI selection.
          </p>

          <h3 className="text-xl font-bold mt-6 mb-2">Evander — FC Cincinnati</h3>
          <p>
            Evander continued to establish himself as one of the league's most productive creative midfielders. He finished the regular season with 14 goals and 17 assists, reaching 31 goal contributions. His vision, technical quality and ability to influence matches from different areas of the pitch made him an essential selection.
          </p>

          <h3 className="text-xl font-bold mt-6 mb-2">Carles Gil — New England Revolution</h3>
          <p>
            Gil delivered another outstanding campaign for New England. He recorded 13 goals and 13 assists, matching his career best with 26 goal contributions. The Spaniard also led MLS in key passes, further demonstrating his importance as one of the league's most consistent playmakers.
          </p>

          <h3 className="text-xl font-bold mt-6 mb-2">Hany Mukhtar — Nashville SC</h3>
          <p>
            Mukhtar was once again the creative force behind Nashville's attacking success. He finished the regular season with 17 goals and eight assists, reaching 25 goal contributions for the fifth time in his MLS career. His leadership and consistent production helped Nashville achieve a historic regular season.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-10 mb-4">
            Forwards
          </h2>

          <h3 className="text-xl font-bold mt-6 mb-2">Antoine Griezmann — Orlando City</h3>
          <p>
            Griezmann made an immediate impact after joining Orlando City during the summer transfer window. He recorded 14 goals and eight assists in just 18 appearances, producing 22 goal contributions and earning the 2026 MLS Newcomer of the Year award. His influence made him one of the standout attacking players of the season.
          </p>

          <h3 className="text-xl font-bold mt-6 mb-2">Lionel Messi — Inter Miami</h3>
          <p>
            Messi delivered another extraordinary season in MLS, scoring 26 goals and providing 17 assists during the regular season. He led the league in goals and total goal contributions, while also becoming the first player in MLS history to win consecutive Golden Boot awards. His third consecutive Best XI selection reflects his continued dominance.
          </p>

          <h3 className="text-xl font-bold mt-6 mb-2">Petar Musa — FC Dallas</h3>
          <p>
            Musa was one of the league's most effective central forwards. He scored 22 goals during the regular season, setting a new single-season scoring record for FC Dallas. His movement, finishing and physical presence made him a major attacking threat and earned him his first MLS Best XI recognition.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-10 mb-4">
            Nashville SC's Historic Representation
          </h2>

          <p>
            Nashville SC were the biggest winners of the announcement, with five players included in the final team. Schwake, Nájar, Palacios, Woledzi and Mukhtar were all rewarded for their contributions to a remarkable season.
          </p>

          <p>
            The club's five selections matched the league record for the most players from one team in a single MLS Best XI. Nashville's defensive dominance and attacking consistency were reflected throughout the selection.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-10 mb-4">
            The Verdict
          </h2>

          <p>
            The 2026 MLS Best XI reflects the league's growing international quality. Messi and Griezmann headline an impressive forward line, while Evander, Gil and Mukhtar provide creativity and attacking influence in midfield. Behind them, Nashville's defensive representatives underline the importance of the club's exceptional campaign.
          </p>

          <p>
            With players representing 11 different nationalities and seven MLS clubs, this year's selection is a strong illustration of the diversity and competitive depth of Major League Soccer.
          </p>

        </section>

        <footer className="mt-16 border-t pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-600">
          <div>
            <p>Published: December 2, 2026</p>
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
