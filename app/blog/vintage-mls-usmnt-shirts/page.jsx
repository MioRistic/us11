'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaFacebookF, FaTwitter, FaWhatsapp } from 'react-icons/fa';
import { FiCopy } from 'react-icons/fi';

export default function VintageMLSShirts() {
  const [currentUrl, setCurrentUrl] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCurrentUrl(window.location.href);
    }
    setMounted(true);
  }, []);

  const handleCopyLink = () => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(currentUrl);
      alert('✅ Link copied to clipboard!');
    }
  };

  const articleTitle =
    '8 Vintage MLS and USMNT Shirts That Still Tell the Story of American Soccer';

  const classicLink = 'https://www.classicfootballshirts.co.uk/'; // zameni sa pravim affiliate linkom

  return (
    <article className="w-full min-h-screen bg-white text-[#020617]">

      {/* FULL-BLEED AFFILIATE NOTICE */}
      <div className="w-full bg-zinc-100 border-b border-zinc-200 py-2.5 text-center text-[10px] text-zinc-600">
        This page contains affiliate links. When you purchase through the links provided,{' '}
        <span className="text-zinc-700 font-medium">US11 may earn a commission</span> at no extra cost to you.
      </div>

      <div className="max-w-4xl mx-auto py-12 px-4 md:px-0">

        {/* HEADER */}
        <header className="mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-3">
            8 Vintage MLS and USMNT Shirts That Still Tell the Story of American Soccer
          </h1>

          <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
            <span>By Mio Ristić</span>
            <span>•</span>
            <time dateTime="2026-12-11">December 11, 2026</time>
          </div>

          <p className="mt-4 text-lg text-gray-600">
            In collaboration with Classic Football Shirts, who are beginning a partnership with US11.
          </p>

          {/* SOCIAL SHARE */}
          <div className="flex items-center gap-4 mt-4">
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-[#1877F2] text-white hover:opacity-80 transition"
            >
              <FaFacebookF size={20} />
            </a>
            <a
              href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(articleTitle)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-black text-white hover:opacity-80 transition"
            >
              <FaTwitter size={20} />
            </a>
            <a
              href={`https://api.whatsapp.com/send?text=${encodeURIComponent(articleTitle + ' ' + currentUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-[#25D366] text-white hover:opacity-80 transition"
            >
              <FaWhatsapp size={20} />
            </a>
            <button
              onClick={handleCopyLink}
              className="p-2 rounded-full bg-gray-200 text-[#020617] hover:bg-gray-300 transition"
            >
              <FiCopy size={20} />
            </button>
          </div>
        </header>

        {/* HERO IMAGE */}
        <figure className="relative w-full rounded-3xl overflow-hidden shadow-md mb-10 aspect-[16/9]">
          <Image
            src="/images/beckham1.jpg"
            alt="David Beckham LA Galaxy 2007-08 Home Shirt"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute bottom-4 right-4 bg-black/70 text-white text-xs px-3 py-1 rounded font-medium">
            Classic Football Shirts
          </div>
        </figure>

        {/* ARTICLE CONTENT */}
        <section className="prose prose-lg max-w-none leading-relaxed space-y-8">

          <p className="text-xl">
            There is a particular kind of shirt that does more than just look old. It carries a specific season, a player, or a moment that helped shape what Major League Soccer and the U.S. national team became.
          </p>

          <p>
            These eight pieces are not chosen for rarity alone. They represent different chapters: the early years of MLS, the arrival of a global star, a championship season, and the national team’s first World Cup on home soil.
          </p>

          {/* 1994 USA */}
          <h3 className="text-2xl font-bold mt-10 mb-4">1994 USA Home Shirt</h3>
          <figure className="relative w-full rounded-2xl overflow-hidden shadow-md my-8 aspect-[16/9]">
            <Image src="/images/usa-home-shirt.jpg" alt="1994 USA Home Shirt" fill className="object-cover" />
          </figure>
          <p>
            This is the shirt the United States wore when it hosted the World Cup for the first time. The design is simple and distinctive, with the classic stars-and-stripes elements of the era. It remains one of the most recognizable kits in USMNT history.
          </p>
          <BuyBanner text="Buy the 1994 USA Home Shirt" href={classicLink} mounted={mounted} />

          {/* Beckham */}
          <h3 className="text-2xl font-bold mt-12 mb-4">2007-08 LA Galaxy Home Shirt (Beckham #23)</h3>
          <figure className="relative w-full rounded-2xl overflow-hidden shadow-md my-8 aspect-[16/9]">
            <Image src="/images/beckham2.jpeg" alt="LA Galaxy Beckham 2007-08" fill className="object-cover" />
          </figure>
          <p>
            David Beckham’s arrival in 2007 changed the commercial ceiling of MLS almost overnight. The Galaxy home shirt from that period, particularly the versions with his name and number, became the most visible piece of kit in the league.
          </p>
          <BuyBanner text="Buy the Beckham Galaxy Shirt" href={classicLink} mounted={mounted} />

          {/* Columbus */}
          <h3 className="text-2xl font-bold mt-12 mb-4">2008-09 Columbus Crew Home Shirt</h3>
          <figure className="relative w-full rounded-2xl overflow-hidden shadow-md my-8 aspect-[16/9]">
            <Image src="/images/columbus-2008.jpg" alt="2008-09 Columbus Crew Home" fill className="object-cover" />
          </figure>
          <p>
            Columbus won both the Supporters’ Shield and the MLS Cup in 2008. The home shirt from that season is linked to one of the most complete teams of the late 2000s.
          </p>
          <BuyBanner text="Buy the 2008-09 Columbus Crew Shirt" href={classicLink} mounted={mounted} />

          {/* RSL */}
          <h3 className="text-2xl font-bold mt-12 mb-4">2010 Real Salt Lake Player Issue Home Shirt</h3>
          <figure className="relative w-full rounded-2xl overflow-hidden shadow-md my-8 aspect-[16/9]">
            <Image src="/images/real-salt-lake-2010.jpg" alt="2010 Real Salt Lake Player Issue" fill className="object-cover" />
          </figure>
          <p>
            Real Salt Lake defended their 2009 MLS Cup title in 2010 and remained one of the strongest sides in the league. Player-issue shirts from that era are relatively scarce.
          </p>
          <BuyBanner text="Buy the 2010 RSL Player Issue Shirt" href={classicLink} mounted={mounted} />

          {/* Seattle */}
          <h3 className="text-2xl font-bold mt-12 mb-4">2016-17 Seattle Sounders Player Issue Home Long Sleeve</h3>
          <figure className="relative w-full rounded-2xl overflow-hidden shadow-md my-8 aspect-[16/9]">
            <Image src="/images/seattle-2017.jpg" alt="2016-17 Seattle Sounders Player Issue" fill className="object-cover" />
          </figure>
          <p>
            Seattle won their first MLS Cup in 2016 after a season that required a mid-year coaching change. The long-sleeve player-issue home shirt from that campaign is tied to the club’s breakthrough title.
          </p>
          <BuyBanner text="Buy the 2016-17 Seattle Sounders Shirt" href={classicLink} mounted={mounted} />

          {/* Metrostars */}
          <h3 className="text-2xl font-bold mt-12 mb-4">2003 NY/NJ Metrostars Home Shirt</h3>
          <figure className="relative w-full rounded-2xl overflow-hidden shadow-md my-8 aspect-[16/9]">
            <Image src="/images/metro-fc.jpeg" alt="2003 Metrostars Home Shirt" fill className="object-cover" />
          </figure>
          <p>
            The Metrostars name and branding lasted only a few more seasons after 2003. This home shirt belongs to the final years of the original franchise identity before the club became the New York Red Bulls.
          </p>
          <BuyBanner text="Buy the 2003 Metrostars Home Shirt" href={classicLink} mounted={mounted} />

          {/* Toronto */}
          <h3 className="text-2xl font-bold mt-12 mb-4">2012 Toronto FC Player Issue Home Long Sleeve</h3>
          <figure className="relative w-full rounded-2xl overflow-hidden shadow-md my-8 aspect-[16/9]">
            <Image src="/images/torronto-2012.jpg" alt="2012 Toronto FC Player Issue" fill className="object-cover" />
          </figure>
          <p>
            Toronto FC spent most of its early years near the bottom of the standings, but the 2012 season was part of the club’s gradual shift toward greater ambition. Player-issue long-sleeve shirts from this period are less common.
          </p>
          <BuyBanner text="Buy the 2012 Toronto FC Shirt" href={classicLink} mounted={mounted} />

          {/* San Jose */}
          <h3 className="text-2xl font-bold mt-12 mb-4">2000-02 San Jose Earthquakes Home Shirt</h3>
          <figure className="relative w-full rounded-2xl overflow-hidden shadow-md my-8 aspect-[16/9]">
            <Image src="/images/earthquakes-2000.jpg" alt="2000-02 San Jose Earthquakes Home" fill className="object-cover" />
          </figure>
          <p>
            This home shirt belongs to one of the strongest periods in San Jose’s history. The Earthquakes won the MLS Cup in 2001 and were consistent contenders around that time.
          </p>
          <BuyBanner text="Buy the 2000-02 San Jose Earthquakes Shirt" href={classicLink} mounted={mounted} />

          <h2 className="text-3xl font-bold mt-10 mb-4">A Clearer History</h2>
          <p>
            These eight shirts cover more than two decades. One belongs to the national team that hosted a World Cup. Another is inseparable from the player who raised MLS’s global profile. The rest mark specific clubs at specific moments.
          </p>
          <p>
            They are not a complete history. They are, however, a clear one.
          </p>

        </section>

        {/* FOOTER */}
        <footer className="mt-16 border-t pt-8 flex justify-between text-sm text-gray-600">
          <span>Published: December 11, 2026</span>
          <Link href="/blog" className="hover:text-gray-800">
            ← Back to blog
          </Link>
        </footer>

      </div>
    </article>
  );
}

// Reusable Buy Banner
function BuyBanner({ text, href, mounted }) {
  if (!mounted) return null;

  return (
    <div suppressHydrationWarning>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 md:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 my-10">
        <div className="flex items-center gap-4 sm:gap-5 w-full sm:w-auto">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center flex-shrink-0 bg-black">
            <span className="text-white text-xs font-bold">CFS</span>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 leading-tight">
              {text}
            </h3>
          </div>
        </div>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-black hover:bg-zinc-800 text-white font-semibold px-8 py-3.5 rounded-full transition-all duration-200 whitespace-nowrap w-full sm:w-auto text-center"
        >
          Buy at Classic Football Shirts
        </a>
      </div>
    </div>
  );
}
