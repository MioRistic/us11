'use client';

import React, { useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaFacebookF, FaTwitter, FaWhatsapp } from 'react-icons/fa';
import { FiCopy } from 'react-icons/fi';

export default function MLSStoreEGiftCards2026() {
  const currentUrl = useSyncExternalStore(
    () => () => {},
    () => window.location.href,
    () => ''
  );

  const handleCopyLink = () => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(currentUrl);
      alert('✅ Link copied to clipboard!');
    }
  };

  const articleTitle =
    'MLS Store eGift Cards ($10–$500): The Complete Team-by-Team Guide for 2026';

  return (
    <article className="w-full min-h-screen bg-[var(--background)] text-[var(--foreground)]">

      {/* FULL-BLEED AFFILIATE NOTICE */}
      <div className="w-full bg-[var(--surface)] border-b border-[var(--border)] py-2.5 px-4 text-center text-[10px] text-[var(--muted)]">
        This page contains affiliate links. When you purchase through the links provided,{' '}
            <span className="text-[var(--foreground)] font-medium">US11 may earn a commission</span> at no extra cost to you.
      </div>

      <div className="max-w-4xl mx-auto py-12 px-4 md:px-0">

        {/* HEADER */}
        <header className="mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-3">
            MLS Store eGift Cards ($10–$500): The Complete Team-by-Team Guide for 2026
          </h1>

          <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
            <span>By Mio Ristić</span>
            <span>•</span>
            <time dateTime="2026-12-10">December 10, 2026</time>
          </div>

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
              className="p-2 rounded-full bg-[var(--surface-raised)] text-[var(--foreground)] hover:opacity-80 transition"
            >
              <FiCopy size={20} />
            </button>
          </div>
        </header>

        {/* FEATURE IMAGE */}
        <figure className="relative w-full rounded-3xl overflow-hidden shadow-md mb-10 aspect-[16/9]">
          <Image
            src="https://images.footballfanatics.com/mls-store-egift-card-$10-$500_pi3650000_ff_3650365-4c62b70101cb284e7101_full.jpg?_hv=2"
            alt="MLS Store eGift Card"
            fill
            className="object-cover"
            priority
            unoptimized
          />
          <div className="absolute bottom-4 right-4 bg-black/70 text-white text-xs px-3 py-1 rounded font-medium">
            MLS Store
          </div>
        </figure>

        {/* eGIFT + PHYSICAL BANNERS – side by side */}
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              <a
                href="https://mlsstore.i8h2.net/dy6ZAW"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 bg-[var(--surface)] border border-[var(--border)] rounded-3xl px-6 py-4 shadow-lg hover:shadow-2xl transition-all"
              >
                <div>
                  <h3 className="text-[17px] font-semibold text-[var(--foreground)]">Shop eGift Cards</h3>
                  <p className="text-sm text-gray-500 mt-1">Instant email delivery</p>
                </div>
                <div className="w-14 h-14 bg-black rounded-xl flex items-center justify-center flex-shrink-0">
                  <img src="https://www.mlsstore.com/content/content/www.mlsstore.com/www.mlsstore.com.svg" alt="MLS Store" className="w-full h-full object-contain" />
                </div>
              </a>

              <a
                href="https://mlsstore.i8h2.net/qWPNqb"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 bg-[var(--surface)] border border-[var(--border)] rounded-3xl px-6 py-4 shadow-lg hover:shadow-2xl transition-all"
              >
                <div>
                  <h3 className="text-[17px] font-semibold text-[var(--foreground)]">Shop Physical Gift Cards</h3>
                  <p className="text-sm text-gray-500 mt-1">Shipped by mail</p>
                </div>
                <div className="w-14 h-14 bg-black rounded-xl flex items-center justify-center flex-shrink-0">
                  <img src="https://www.mlsstore.com/content/content/www.mlsstore.com/www.mlsstore.com.svg" alt="MLS Store" className="w-full h-full object-contain" />
                </div>
              </a>
            </div>
        </div>

        {/* ARTICLE CONTENT */}
        <section className="prose prose-lg max-w-none leading-relaxed space-y-8">

          <p className="text-xl">
            Looking for the easiest gift for an MLS fan? The official MLS Store Gift Cards are the answer. Available as both eGift Cards and physical cards, they range from $10 to $500.
          </p>

          <p>
            eGift Cards arrive by email within hours. Physical cards are shipped by mail. Both never expire and never lose value.
          </p>

          {/* GENERAL OPTIONS */}
          <h3 className="text-2xl font-bold mt-10 mb-4">General MLS Store Gift Cards</h3>
          <p>
            <strong>Best for:</strong> Anyone who shops across multiple teams or wants maximum flexibility.
          </p>
          <ul>
            <li>MLS Store eGift Card ($10–$500)</li>
            <li>MLS Store Physical Gift Card ($10–$500)</li>
            <li>Happy Birthday eGift Card</li>
            <li>’Tis the Season eGift Card</li>
            <li>Thank You eGift Card</li>
            <li>Congratulations eGift Card</li>
            <li>Father’s Day eGift Card</li>
            <li>Graduation eGift Card</li>
          </ul>

           {/* eGIFT + PHYSICAL BANNERS – side by side */}
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              <a
                href="https://mlsstore.i8h2.net/dy6ZAW"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 bg-[var(--surface)] border border-[var(--border)] rounded-3xl px-6 py-4 shadow-lg hover:shadow-2xl transition-all"
              >
                <div>
                  <h3 className="text-[17px] font-semibold text-[var(--foreground)]">Shop eGift Cards</h3>
                  <p className="text-sm text-gray-500 mt-1">Instant email delivery</p>
                </div>
                <div className="w-14 h-14 bg-black rounded-xl flex items-center justify-center flex-shrink-0">
                  <img src="https://www.mlsstore.com/content/content/www.mlsstore.com/www.mlsstore.com.svg" alt="MLS Store" className="w-full h-full object-contain" />
                </div>
              </a>

              <a
                href="https://mlsstore.i8h2.net/qWPNqb"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 bg-[var(--surface)] border border-[var(--border)] rounded-3xl px-6 py-4 shadow-lg hover:shadow-2xl transition-all"
              >
                <div>
                  <h3 className="text-[17px] font-semibold text-[var(--foreground)]">Shop Physical Gift Cards</h3>
                  <p className="text-sm text-gray-500 mt-1">Shipped by mail</p>
                </div>
                <div className="w-14 h-14 bg-black rounded-xl flex items-center justify-center flex-shrink-0">
                  <img src="https://www.mlsstore.com/content/content/www.mlsstore.com/www.mlsstore.com.svg" alt="MLS Store" className="w-full h-full object-contain" />
                </div>
              </a>
            </div>
        </div>

          {/* TEAM CARDS */}
          <h3 className="text-2xl font-bold mt-12 mb-4">Team-Specific MLS Store eGift Cards</h3>
          <p>
            Every major MLS club has its own eGift Card. These are ideal if you know exactly which team the person supports.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>St. Louis CITY SC</div>
            <div>Orlando City SC</div>
            <div>Portland Timbers</div>
            <div>Philadelphia Union</div>
            <div>Nashville SC</div>
            <div>Colorado Rapids</div>
            <div>Columbus Crew</div>
            <div>LAFC</div>
            <div>San Jose Earthquakes</div>
            <div>New England Revolution</div>
            <div>LA Galaxy</div>
            <div>FC Cincinnati</div>
            <div>New York City FC</div>
            <div>Charlotte FC</div>
            <div>Vancouver Whitecaps FC</div>
            <div>Seattle Sounders FC</div>
            <div>Chicago Fire</div>
            <div>Minnesota United FC</div>
            <div>Inter Miami CF</div>
            <div>Sporting Kansas City</div>
            <div>Real Salt Lake</div>
            <div>CF Montreal</div>
            <div>San Diego FC</div>
            <div>Atlanta United FC</div>
            <div>FC Dallas</div>
            <div>Austin FC</div>
            <div>Houston Dynamo FC</div>
            <div>Toronto FC</div>
            <div>New York Red Bulls</div>
            <div>D.C. United</div>
          </div>

          <h2 className="text-3xl font-bold mt-10 mb-4">Why Buy an MLS Store Gift Card?</h2>
          <ul>
            <li>Available in any amount from $10 to $500</li>
            <li>eGift Cards delivered by email within hours</li>
            <li>Physical cards shipped by mail</li>
            <li>Never expires</li>
            <li>Works on the entire MLS Store</li>
            <li>Perfect last-minute gift</li>
          </ul>

          <p>
            Whether you’re buying for a hardcore supporter of one club or someone who shops across the league, the MLS Store Gift Card is the simplest and most flexible option available right now.
          </p>

        </section>

        {/* FOOTER */}
        <footer className="mt-16 border-t border-[var(--border)] pt-8 flex justify-between text-sm text-[var(--muted)]">
          <span>Published: December 10, 2026</span>
          <Link href="/blog" className="hover:text-gray-800">
            ← Back to blog
          </Link>
        </footer>

      </div>
    </article>
  );
}