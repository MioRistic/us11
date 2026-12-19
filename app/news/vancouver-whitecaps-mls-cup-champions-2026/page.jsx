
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

export default function VancouverWhitecapsMLSChampions() {
  const [currentUrl, setCurrentUrl] = useState("");
  const [copied, setCopied] = useState(false);

  const title =
    "Vancouver Whitecaps Are MLS Cup Champions for the First Time in Club History";

  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  const shareUrl = encodeURIComponent(currentUrl);
  const shareTitle = encodeURIComponent(title);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy link:", error);
    }
  };

  return (
    <main className="min-h-screen bg-white dark:bg-[#111111] text-gray-900 dark:text-gray-100">
      <article className="max-w-4xl mx-auto px-5 sm:px-6 pt-10 pb-20">

        {/* Article Header */}
        <header className="mb-10">
          <Link
            href="/news"
            className="text-red-600 font-bold uppercase tracking-wider text-sm hover:text-red-700 transition-colors"
          >
            MLS News
          </Link>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight mt-4 mb-6">
            Vancouver Whitecaps Are MLS Cup Champions for the First Time in Club History
          </h1>

          <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-400 leading-relaxed mb-7">
            Mathías Laborda scored the decisive goal as Vancouver defeated New England 1-0 at BC Place, lifting the Philip F. Anschutz Trophy in front of a sellout home crowd.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-y border-gray-200 dark:border-gray-700 py-4">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              <span className="font-semibold text-gray-900 dark:text-white">
                By Mio Ristić
              </span>
              <span className="mx-2">|</span>
              <span>December 19, 2026</span>
            </div>

            {/* Share Buttons */}
            <div className="flex items-center gap-3">
  <a
    href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Share on Facebook"
    className="w-10 h-10 flex items-center justify-center rounded-full bg-[#1877F2] text-white hover:opacity-80 transition-opacity"
  >
    <FaFacebookF size={17} />
  </a>

  <a
    href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Share on X"
    className="w-10 h-10 flex items-center justify-center rounded-full bg-black text-white hover:opacity-80 transition-opacity"
  >
    <FaXTwitter size={17} />
  </a>

  <a
    href={`https://api.whatsapp.com/send?text=${shareTitle}%20${shareUrl}`}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Share on WhatsApp"
    className="w-10 h-10 flex items-center justify-center rounded-full bg-[#25D366] text-white hover:opacity-80 transition-opacity"
  >
    <FaWhatsapp size={19} />
  </a>

  <button
    onClick={copyLink}
    aria-label="Copy article link"
    className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white hover:opacity-80 transition-opacity"
  >
    {copied ? <FiCheck size={17} /> : <FiCopy size={17} />}
  </button>
</div>
            </div>
        
        </header>

        {/* Hero Image */}
        <figure className="mb-10">
          <div className="relative w-full aspect-video overflow-hidden rounded-2xl">
            <Image
              src="https://static01.nyt.com/athletic/uploads/wp/2026/12/18225326/GettyImages-2310614274-1024x683.jpg?width=1440&quality=70&auto=webp"
              alt="Vancouver Whitecaps celebrate winning the 2026 MLS Cup"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 896px"
              className="object-cover"
            />
          </div>
          <figcaption className="text-xs text-gray-500 dark:text-gray-400 mt-3">
            Photo: Cole Burston / Getty Images
          </figcaption>
        </figure>

        {/* Article Body */}
        <div className="max-w-none text-gray-800 dark:text-gray-200">

          <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
            VANCOUVER — The Vancouver Whitecaps are MLS Cup champions.
          </p>

          <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
            Mathías Laborda scored in the 63rd minute and the Whitecaps held on for a 1-0 win over the New England Revolution on Friday night at BC Place, lifting the Philip F. Anschutz Trophy for the first time in club history. A sellout crowd of 54,620 watched it happen.
          </p>

          <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
            Laborda, a Uruguayan center back who entered as a substitute, finished a low cross from Emmanuel Sabbi to beat Matt Turner. Sabbi had come on at halftime for Ryan Gauld, who left with illness. The goal was Laborda’s first of the postseason. He was named the match’s Most Valuable Player.
          </p>

          <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
            Vancouver controlled large stretches of the game. They finished with a clear edge in shots and expected goals. Turner, however, kept the Revolution alive for long periods with nine saves, several of them of high quality. His performance was the main reason the game stayed level deep into the second half.
          </p>

          {/* YouTube Video */}
          <figure className="my-10">
            <div className="relative w-full aspect-video overflow-hidden rounded-2xl">
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/bpLhrAXO20k"
                title="Vancouver Whitecaps win the 2026 MLS Cup"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <figcaption className="text-xs text-gray-500 dark:text-gray-400 mt-3">
              Video: YouTube
            </figcaption>
          </figure>

          <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
            The result ends a long wait for the Whitecaps. They reached the final for the second consecutive year after losing 3-1 to Inter Miami in 2025. Brian White scored twice in the Western Conference final against St. Louis City to send them back. This time they finished the job at home.
          </p>

          <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
            New England’s wait continues. The Revolution reached the MLS Cup final for the sixth time in club history and lost again. They had not appeared in the championship match since 2014. Matt Turner’s night was one of the best individual goalkeeping performances in a final in recent years, but it was not enough.
          </p>

          <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
            The win makes Vancouver the second Canadian club to claim MLS Cup, after Toronto FC in 2017. It also comes at a complicated moment for the franchise. Questions about the club’s long-term future in Vancouver remain, even as the team prepares for the upcoming Sprint Season. For one night, those issues were secondary to what happened on the field.
          </p>

          <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
            Jesper Sørensen, in his second year as head coach, now has a title. Thomas Müller and Brian White were central to the run. Laborda and Sabbi delivered the moment that mattered most. The Whitecaps were the better side for most of the night. They finally have the trophy to show for it.
          </p>

        </div>

        {/* Article Footer */}
        <footer className="mt-16 border-t pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-600 dark:text-gray-400">
          <div>
            <p>Published: December 19, 2026</p>
            <p>Author: Mio Ristić</p>
          </div>

          <Link
            href="/news"
            className="mt-4 sm:mt-0 hover:text-black dark:hover:text-white transition-colors"
          >
            ← Back to news
          </Link>
        </footer>

      </article>
    </main>
  );
}
