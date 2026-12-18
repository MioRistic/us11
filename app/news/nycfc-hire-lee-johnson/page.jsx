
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

export default function LeeJohnsonNYCFCArticle() {
  const [currentUrl, setCurrentUrl] = useState("");
  const [copied, setCopied] = useState(false);

  const articleTitle =
    "New York City FC Hire Lee Johnson After Robbie Keane Talks Stall.";

  const heroImage =
    "https://static01.nyt.com/athletic/uploads/wp/2026/12/18121320/GettyImages-2276147516-1024x683.jpg?width=1440&quality=70&auto=webp";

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
            New York City FC Hire Lee Johnson After Robbie Keane Talks Stall.
          </h1>

          <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-400 leading-relaxed mb-7">
            NYCFC have turned to the City Football Group network, appointing the Lommel SK manager after negotiations with former Ireland international Robbie Keane failed to produce an agreement.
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
              alt="Lee Johnson, New York City FC head coach"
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
            New York City FC named Lee Johnson as head coach on Friday, closing a search that had been dominated for weeks by speculation around Robbie Keane. The appointment is effective ahead of the 2027 MLS Sprint Season. Johnson will complete his remaining matches with Lommel SK before joining the club, pending a work permit.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-12 mb-6 pl-4 border-l-4 border-red-600">
            Why the Robbie Keane Deal Fell Apart
          </h2>

          <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
            Keane had emerged as the clear public favorite. Multiple reports linked the former Ireland international to the job, with some suggesting talks had reached an advanced stage. Club officials repeatedly pushed back on those reports. CEO Brad Sims said earlier this month that claims of a done deal were “definitely not the case,” while sporting director Todd Dunivant described the process as ongoing and said the club had a shortlist of candidates. In the end, the sides remained apart. One report indicated salary demands were a sticking point. The Keane chapter closed without an agreement.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-12 mb-6 pl-4 border-l-4 border-red-600">
            Lee Johnson: An Internal City Football Group Choice
          </h2>

          <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
            Johnson’s hiring represents a different direction. He has managed Lommel SK, a City Football Group sister club, since March 2025. In his first full season he guided them to promotion to the Belgian first division, ending a 23-year absence from the top flight. That success inside the CFG network made him an attractive internal option once the Keane pursuit ended. He arrives with more than a decade of experience in England and Scotland, including spells at Bristol City, Sunderland (where he won the EFL Trophy at Wembley in 2021), and Hibernian. He has coached more than 500 matches. What he has not done is manage in Major League Soccer.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-12 mb-6 pl-4 border-l-4 border-red-600">
            The Challenge After Pascal Jansen
          </h2>

          <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
            The context of the vacancy is clear. Pascal Jansen was dismissed in early November after NYCFC finished 11th in the Eastern Conference and missed the playoffs. Jansen had reached the Eastern Conference final in 2025. The regression in 2026 proved decisive. Dunivant, making his first head-coaching hire with the club, described Johnson as the right fit for the moment.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-12 mb-6 pl-4 border-l-4 border-red-600">
            A New Era Ahead of Etihad Park
          </h2>

          <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
            That moment includes the opening of Etihad Park. The new stadium is the club’s most significant long-term project since its founding. Johnson will be expected to make the team competitive while that venue comes online. The 2027 Sprint Season offers a compressed runway. There will not be a long period of quiet evaluation.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-12 mb-6 pl-4 border-l-4 border-red-600">
            Can Johnson Deliver in MLS?
          </h2>

          <p className="text-[17px] md:text-[18px] leading-[1.95] mb-7">
            The Keane rumors had given the search a higher-profile feel. Johnson’s appointment is quieter and more closely tied to the City Football Group structure. Whether that approach proves correct will depend on results. Johnson has shown he can organize a squad and get a club promoted. He has not yet shown he can do it in MLS, under the specific pressures of New York City, with a roster that has underperformed its recent standards. The club believes his experience and work rate make him the right choice. The 2027 season will test that belief quickly.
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
