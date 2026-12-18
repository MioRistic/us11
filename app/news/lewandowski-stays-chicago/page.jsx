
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

export default function LewandowskiChicagoArticle() {
  const [currentUrl, setCurrentUrl] = useState("");
  const [copied, setCopied] = useState(false);

  const articleTitle =
    "Lewandowski Stays in Chicago. Bayern Closed the Door, and the Fire Get to Keep Their Star.";

  const heroImage =
    "https://assets.goal.com/images/v3/getty-2306419870/crop/MM5DIMBQGA5DEMRVGA5G433XMU5DAORRGA3Q====/GettyImages-2306419870.jpg?quality=60&auto=webp&format=pjpg&width=2160";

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
              MLS News
            </Link>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight mb-6">
            Lewandowski Stays in Chicago. Bayern Closed the Door, and the Fire Get to Keep Their Star.
          </h1>

          <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-400 leading-relaxed mb-7">
            Bayern have ruled out a January move for their former striker, while reports from Germany indicate that Robert Lewandowski is happy in Chicago and has no plans to leave MLS.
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
              alt="Robert Lewandowski during his football career"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          <figcaption className="text-xs text-gray-500 dark:text-gray-400 mt-3">
            Photo: Getty Images
          </figcaption>

        </figure>

      
{/* ARTICLE BODY */}
<div className="max-w-none text-gray-800 dark:text-gray-200">

  <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
    Rumors linking Robert Lewandowski with a possible return to Bayern Munich
    have attracted attention in December, but the German club has now made
    its position clear. Despite the uncertainty surrounding Harry Kane's
    fitness, Bayern are not planning to bring their former striker back to
    the squad.
  </p>

  <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
    Lewandowski, who previously enjoyed a highly successful spell in Munich,
    was reportedly open to the possibility of helping his former club.
    However, the latest comments from Bayern and subsequent reporting from
    Germany suggest that a reunion was never a realistic transfer option.
  </p>

  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-12 mb-6 pl-4 border-l-4 border-red-600">
    Bayern Close the Door on a Lewandowski Return
  </h2>

  <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
    Bayern sporting director Max Eberl addressed the speculation in an
    interview with <em>Welt am Sonntag</em>, acknowledging Lewandowski's
    quality and his achievements at the club.
  </p>

  <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
    Eberl described the Polish forward as a superb striker who achieved
    fantastic things at Bayern, but made it clear that the club had no
    intention of adding him to the squad.
  </p>

  <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
    That statement effectively ended the speculation about a possible
    January return. Bayern are not pursuing a deal, despite the questions
    surrounding their attacking options.
  </p>

  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-12 mb-6 pl-4 border-l-4 border-red-600">
    Why the Bayern Transfer Rumors Never Went Further
  </h2>

  <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
    Reports from Germany indicated that there had been no serious pursuit
    of Lewandowski. The initial speculation was largely connected to
    Bayern's concerns about Harry Kane's ankle injury and the possibility
    of needing additional attacking cover.
  </p>

  <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
    Fabrizio Romano subsequently reported that Lewandowski would not leave
    Chicago in January and that the striker was happy with his situation
    in Major League Soccer.
  </p>

  <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
    For Chicago Fire, that is an important development. The club can
    continue preparing for the upcoming season with one of its most
    prominent players expected to remain part of the project.
  </p>

  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-12 mb-6 pl-4 border-l-4 border-red-600">
    What Lewandowski Staying Means for Chicago Fire
  </h2>

  <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
    Lewandowski joined Chicago Fire in the summer of 2026 after spending
    four seasons at Barcelona. His arrival represented a major moment
    for the club and another high-profile signing for Major League Soccer.
  </p>

  <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
    The Polish international recorded 11 goals and four assists in 25
    appearances during his first spell with Chicago. Those numbers
    demonstrated that he could still make a significant contribution
    in MLS.
  </p>

  <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
    His contract runs through 2028, meaning Chicago have the opportunity
    to build around him for more than just the immediate future. With
    Lewandowski turning 38 during the 2027 season, managing his workload
    will be important, but his experience and finishing ability remain
    valuable assets.
  </p>

  <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
    For now, the message is straightforward: Bayern are not bringing
    Lewandowski back, and Chicago Fire can continue counting on their
    star striker.
  </p>

</div>

         <footer className="mt-16 border-t pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-600">
          <div>
            <p>Published: December 18, 2026</p>
            <p>Author: Mio Ristić</p>
          </div>
          <Link href="/news" className="mt-4 sm:mt-0 hover:text-black transition-colors">
            ← Back to news
          </Link>
        </footer>

      </article>
    </main>
  );
}
