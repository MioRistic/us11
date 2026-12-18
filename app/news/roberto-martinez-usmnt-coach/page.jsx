
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaFacebookF,
  FaXTwitter,
  FaWhatsapp,
} from "react-icons/fa6";
import { FiCopy, FiCheck } from "react-icons/fi";

export default function RobertoMartinezUSMNTArticle() {
  const [currentUrl, setCurrentUrl] = useState("");
  const [copied, setCopied] = useState(false);

  const articleTitle =
    "Roberto Martínez Is the USMNT’s New Coach. It’s a Practical Choice That Still Carries Real Risk.";

  const heroImage =
    "https://assets.goal.com/images/v3/imago-sport-1079100261/crop/MM5DGMBUGE5DCNZRGE5G433XMU5DAORRGU4A====/imago-image.jpeg?auto=webp&format=pjpg&width=2048&quality=60";

  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  const shareUrl = encodeURIComponent(currentUrl);
  const shareTitle = encodeURIComponent(articleTitle);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Unable to copy link:", error);
    }
  };

  return (
    <main className="min-h-screen bg-white dark:bg-[#111111] text-gray-900 dark:text-gray-100">
      <article className="max-w-4xl mx-auto px-5 sm:px-6 pt-10 pb-20">

        {/* ARTICLE HEADER */}
        <header className="mb-8">

          <div className="mb-4">
            <Link
              href="/news"
              className="text-sm font-bold uppercase tracking-widest text-red-600 hover:text-red-700 transition"
            >
              USMNT News
            </Link>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight mb-6">
            Roberto Martínez Is the USMNT’s New Coach. It’s a Practical Choice That Still Carries Real Risk.
          </h1>

          <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-400 leading-relaxed mb-7">
            The former Belgium and Portugal manager brings international experience to the United States, but questions remain over whether he can take the USMNT to the next level.
          </p>

          {/* AUTHOR AND DATE */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 dark:border-gray-700 pb-5">

            <div className="flex items-center gap-2 text-sm">
              <span className="font-bold text-gray-900 dark:text-white">
                By Mio Ristić
              </span>
              <span className="text-gray-400">|</span>
              <time
                dateTime="2026-12-18"
                className="text-gray-500 dark:text-gray-400"
              >
                December 18, 2026
              </time>
            </div>

            {/* SHARE BUTTONS */}
            <div className="flex items-center gap-2">

              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on Facebook"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-[#1877F2] text-white hover:opacity-80 transition"
              >
                <FaFacebookF size={16} />
              </a>

              <a
                href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on X"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-black text-white hover:opacity-80 transition"
              >
                <FaXTwitter size={16} />
              </a>

              <a
                href={`https://api.whatsapp.com/send?text=${shareTitle}%20${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on WhatsApp"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-[#25D366] text-white hover:opacity-80 transition"
              >
                <FaWhatsapp size={18} />
              </a>

              <button
                onClick={copyLink}
                aria-label="Copy article link"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600 transition"
              >
                {copied ? <FiCheck size={17} /> : <FiCopy size={17} />}
              </button>

            </div>
          </div>
        </header>

        {/* HERO IMAGE */}
        <figure className="mb-10">

          <div className="relative w-full aspect-video overflow-hidden rounded-2xl">
            <Image
              src={heroImage}
              alt="Roberto Martínez, new head coach of the United States men's national soccer team"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          <figcaption className="text-xs text-gray-500 dark:text-gray-400 mt-3">
            Photo: IMAGO / ZUMA Press Wire
          </figcaption>

        </figure>

        {/* ARTICLE BODY */}
        <div className="max-w-none text-gray-800 dark:text-gray-200">

          <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
            U.S. Soccer moved quickly. A month after Mauricio Pochettino left for Manchester United, the federation is set to name Roberto Martínez as the next head coach of the men’s national team. Multiple reports on Friday put the deal in its final stages, pending board approval. An announcement could come as soon as this weekend.
          </p>

          <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
            Martínez, 53, arrives with a résumé that looks strong on paper. He managed Belgium from 2016 to 2022, taking a golden generation to third place at the 2018 World Cup. He then spent three years with Portugal, winning the UEFA Nations League in 2025 before a round-of-16 exit to Spain at the 2026 World Cup. Before that, he had a decade in English club football, most notably winning the FA Cup with Wigan Athletic in 2013. He speaks fluent English. He has done the international job at a high level. Those are the reasons U.S. Soccer landed on him.
          </p>

          <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
            They are also the reasons the hire has already drawn skepticism.
          </p>

          <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
            Martínez’s record with elite national teams is mixed. Belgium reached a World Cup semifinal under him, but the same group crashed out of the 2022 tournament in the group stage. Portugal won a Nations League title, then looked limited and passive against Spain at the World Cup this summer. He resigned immediately after that loss. Critics have long argued that his teams can look organized and difficult to beat, but rarely look like they are maximizing the talent in front of them. For a U.S. program that has just finished a home World Cup and is trying to take the next step, that history matters.
          </p>

          <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
            The timing of the hire is straightforward. Pochettino’s departure left a hole. U.S. Soccer did not want an extended search. Martínez was available after leaving Portugal. He had been linked with Qatar. He chose the United States instead. Other names — Julian Nagelsmann and Nashville SC coach B.J. Callaghan among them — were considered. Martínez won the job. Steve Cherundolo, who has been serving as interim coach, will return to his Olympic role.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-12 mb-6 pl-4 border-l-4 border-red-600">
            A New Challenge Begins Against Mexico
          </h2>

          <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
            Martínez’s first competitive test is scheduled for March 25 at SoFi Stadium, when the United States faces Mexico in the Concacaf Nations League semifinals. There will not be a long runway. The roster he inherits is younger than the one that went to the 2026 World Cup. Players such as Cavan Sullivan and Julian Hall have already shown they can contribute at the senior level. How Martínez integrates that next wave, and whether he can make the team more than just hard to beat, will define the early months of his tenure.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-12 mb-6 pl-4 border-l-4 border-red-600">
            Can Martínez Take the USMNT to the Next Level?
          </h2>

          <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
            The logic of the hire is clear enough. U.S. Soccer wanted someone with senior international experience, who could communicate in English, and who could start work immediately. Martínez checks those boxes. What remains unclear is whether he raises the ceiling of this team or simply stabilizes it. The United States has had coaches who organized the group well. It has had fewer who consistently pushed it beyond its expected level.
          </p>

          <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
            Martínez will get the chance to do both. The first answers will come in March, against Mexico, in front of a home crowd that has already seen one World Cup on its own soil. The expectations will not be lower because the coach is new.
          </p>

        </div>

        {/* ARTICLE FOOTER */}
        <footer className="mt-16 border-t pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-600">
          <div>
            <p>Published: December 18, 2026</p>
            <p>Author: Mio Ristić</p>
          </div>
          <Link
            href="/news"
            className="mt-4 sm:mt-0 hover:text-black transition-colors"
          >
            ← Back to news
          </Link>
        </footer>

      </article>
    </main>
  );
}
