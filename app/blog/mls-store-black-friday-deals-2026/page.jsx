
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaFacebookF, FaTwitter, FaWhatsapp } from 'react-icons/fa';
import { FiCopy } from 'react-icons/fi';

export default function MLSStoreBlackFriday2026() {
  const [currentUrl, setCurrentUrl] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCurrentUrl(window.location.href);
    }
  }, []);

  const handleCopyLink = () => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(currentUrl);
      alert('Link copied to clipboard!');
    }
  };

  const articleTitle =
    'MLS Store Black Friday Deals 2026: Best MLS Jerseys, Shirts and Gifts';

  // Add your MLS Store affiliate links here
  const shopCollection = 'https://mlsstore.i8h2.net/qW9oJq';

  const products = [
    
  ];

  return (
    <article className="w-full min-h-screen bg-white text-[#020617]">
      <div className="max-w-4xl mx-auto py-12 px-4 md:px-0">

              {/* FULL-BLEED AFFILIATE NOTICE */}
      <div className="w-full bg-zinc-100 border-b border-zinc-200 py-2.5 text-center text-[10px] text-zinc-600">
        This page contains affiliate links. When you purchase through the links provided,{' '}
        <span className="text-zinc-700 font-medium">US11 may earn a commission</span> at no extra cost to you.
      </div>
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-3">
            MLS Store Black Friday Deals 2026: Best MLS Jerseys, Shirts and Gifts
          </h1>

          <p className="text-lg text-gray-600 leading-relaxed mt-4">
            Looking for the best MLS Black Friday deals? From Lionel Messi
            and Son Heung-Min merchandise to official club jerseys, jackets
            and collectibles, these are ten MLS Store offers worth checking
            out this Black Friday.
          </p>

          <div className="flex items-center gap-4 mt-4 text-sm text-gray-500">
            <span>By Mio Ristić</span>
            <span>•</span>
            <time dateTime="2026-11-26">November 26, 2026</time>
          </div>

          {/* Social share */}
          <div className="flex items-center gap-4 mt-4">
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
              href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(articleTitle)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on X"
              className="p-2 rounded-full bg-black text-white hover:opacity-80 transition"
            >
              <FaTwitter size={20} />
            </a>

            <a
              href={`https://api.whatsapp.com/send?text=${encodeURIComponent(articleTitle + ' ' + currentUrl)}`}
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
              className="p-2 rounded-full bg-gray-200 text-[#020617] hover:bg-gray-300 transition"
            >
              <FiCopy size={20} />
            </button>
          </div>
        </header>

        {/* Main image */}
        <figure className="relative w-full rounded-3xl overflow-hidden shadow-md mb-10 aspect-[2/1]">
          <Image
            src="https://www.mlsstore.com/content/ws/all/7e1f01c4-fec9-474d-aff5-257e0577bbe4__2400X750.jpg?w=2400"
            alt="MLS Store Black Friday 2026 sale featuring official MLS merchandise"
            fill
            className="object-cover"
            priority
            unoptimized
          />
          <div className="absolute bottom-4 right-4 bg-black/70 text-white text-xs px-3 py-1 rounded font-medium">
            Credit: MLS Store
          </div>
        </figure>

        {/* Sticky MLS Store banner */}
        <div className="sticky top-[140px] md:top-[148px] z-40 py-4 md:py-6 bg-white border-b border-zinc-100">
          <a
            href={shopCollection}
            target="_blank"
            rel="sponsored nofollow noopener noreferrer"
            className="flex items-center justify-between gap-4 bg-white border border-zinc-200 rounded-3xl px-6 py-4 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-0.5"
          >
            <div>
              <h3 className="text-[17px] font-semibold text-[#020617] leading-tight">
                Shop the MLS Store Black Friday Sale
              </h3>
            </div>

            <div className="w-14 h-14 bg-black rounded-xl flex items-center justify-center flex-shrink-0 p-1.5">
              <img
                src="https://www.mlsstore.com/content/content/www.mlsstore.com/www.mlsstore.com.svg"
                alt="MLS Store"
                className="w-full h-full object-contain"
              />
            </div>
          </a>
        </div>

        {/* Article content */}
        <section className="prose prose-lg max-w-none leading-relaxed space-y-8 pt-6">

          <p>
            Black Friday has become one of the most interesting shopping
            periods for football supporters, and MLS fans have plenty of
            reasons to take a look at this year's official merchandise sale.
            The MLS Store is offering discounts across a selection of club
            clothing, player merchandise and collectibles.
          </p>

          <p>
            Whether you support Inter Miami, LAFC, LA Galaxy, Philadelphia
            Union or Vancouver Whitecaps, the current selection includes
            products for different budgets and tastes. There are options
            for fans looking for a new piece of club clothing, as well as
            collectors searching for something a little less conventional.
          </p>

          <p>
            Some of the most recognisable names in the league feature in
            this year's selection, including Lionel Messi, Son Heung-Min
            and Thomas Müller. The discounts also extend beyond player
            merchandise, with jackets, hoodies and other official club
            products available at reduced prices.
          </p>

          <h2 className="text-3xl font-bold mt-10 mb-4">
            The Best MLS Store Black Friday Deals in 2026
          </h2>

          <p>
            We have selected ten products from the current MLS Store
            Black Friday offers. The selection includes some of the
            most recognisable players in the league, alongside club
            apparel and collectibles that could make useful gifts
            for MLS supporters.
          </p>

          <p>
            Here is a closer look at the deals, including their listed
            prices and the savings compared with their original prices.
          </p>

          {/* Mid-article MLS Store banner */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 md:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 my-10">
            <div className="flex items-center gap-4 sm:gap-5 w-full sm:w-auto">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center flex-shrink-0 bg-black p-1.5">
                <img
                  src="https://www.mlsstore.com/content/content/www.mlsstore.com/www.mlsstore.com.svg"
                  alt="MLS Store"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 leading-tight">
                  Explore the official MLS Store Black Friday offers
                </h3>
              </div>
            </div>

            <a
              href={shopCollection}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="bg-white hover:bg-gray-50 border-2 border-gray-900 text-gray-900 font-semibold px-8 py-3.5 rounded-full transition-all duration-200 whitespace-nowrap w-full sm:w-auto text-center"
            >
              Shop now
            </a>
          </div>

          <h2 className="text-3xl font-bold mt-10 mb-4">
            What Should MLS Fans Look For?
          </h2>

          <p>
            The strongest offers are not necessarily limited to replica
            jerseys. Player T-shirts, club jackets and collectibles can
            provide alternatives for supporters who want official MLS
            merchandise without spending as much on a full kit.
          </p>

          <ul className="list-disc ml-6 space-y-2">
            <li>
              <strong>For Messi fans:</strong> Inter Miami clothing featuring
              one of the league's biggest stars.
            </li>
            <li>
              <strong>For LAFC supporters:</strong> Son Heung-Min merchandise
              and club apparel.
            </li>
            <li>
              <strong>For collectors:</strong> The Inter Miami Funko Pop!
              four-pack and Vancouver Whitecaps memorabilia.
            </li>
            <li>
              <strong>For everyday wear:</strong> Club hoodies, jackets
              and T-shirts.
            </li>
          </ul>

          {/* Second mid-article banner */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 md:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 my-10">
            <div className="flex items-center gap-4 sm:gap-5 w-full sm:w-auto">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center flex-shrink-0 bg-black p-1.5">
                <img
                  src="https://www.mlsstore.com/content/content/www.mlsstore.com/www.mlsstore.com.svg"
                  alt="MLS Store"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 leading-tight">
                  Find official jerseys, player gear and MLS gifts
                </h3>
              </div>
            </div>

            <a
              href={shopCollection}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="bg-white hover:bg-gray-50 border-2 border-gray-900 text-gray-900 font-semibold px-8 py-3.5 rounded-full transition-all duration-200 whitespace-nowrap w-full sm:w-auto text-center"
            >
              Shop now
            </a>
          </div>

          <h2 className="text-3xl font-bold mt-10 mb-4">
            Are the MLS Black Friday Deals Worth It?
          </h2>

          <p>
            For supporters who have been considering official MLS
            merchandise, Black Friday can be a good opportunity to
            compare prices and find something at a lower cost.
            The selection is particularly interesting because it
            covers more than just traditional team jerseys.
          </p>

          <p>
            The MLS All-Star replica jersey offers the largest
            percentage discount among the products featured here.
            Meanwhile, the Messi and Son Heung-Min items are worth
            a look for fans who want merchandise connected to two
            of the league's most recognisable players.
          </p>

          <p>
            The Inter Miami collectible set is another interesting
            option, especially for supporters who prefer memorabilia
            over clothing. For everyday use, the LAFC jacket and
            LA Galaxy hoodie offer alternatives to a standard
            football shirt.
          </p>

          <h2 className="text-3xl font-bold mt-10 mb-4">
            Where to Buy MLS Jerseys and Merchandise
          </h2>

          <p>
            All the products featured in this guide are listed through
            the official MLS Store. You can use the product links below
            to check the latest price, available sizes and stock.
          </p>

          <p>
            Keep in mind that sale prices and product availability
            can change during Black Friday. Check the final price
            at checkout and review the terms of any promotional
            offer before completing your purchase.
          </p>

        </section>

        {/* Product cards */}
        <div className="mt-12 mb-8">
          <h2 className="text-3xl font-bold mb-6">
            Shop the Best MLS Black Friday Deals
          </h2>

          <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
            {products.map((product, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition"
              >
                <div className="relative h-64 bg-gray-50">
                  {product.imageUrl ? (
                    <Image
                      src={product.imageUrl}
                      alt={product.title}
                      fill
                      className="object-contain p-4"
                      unoptimized
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-sm text-gray-400">
                      Product image
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <h3 className="font-semibold text-lg text-[#020617] leading-snug">
                    {product.title}
                  </h3>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <p className="text-xl font-bold text-[#020617]">
                      {product.price}
                    </p>

                    <p className="text-sm text-gray-400 line-through">
                      {product.originalPrice}
                    </p>

                    <span className="text-xs font-semibold bg-red-100 text-red-700 px-2.5 py-1 rounded-full">
                      {product.discount}
                    </span>
                  </div>

                  <a
                    href={product.link}
                    target="_blank"
                    rel="sponsored nofollow noopener noreferrer"
                    className="mt-4 inline-block bg-white hover:bg-gray-50 border-2 border-gray-900 text-gray-900 font-semibold px-6 py-3 rounded-full transition w-full text-center"
                  >
                    Shop now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Final section */}
        <section className="prose prose-lg max-w-none leading-relaxed space-y-8">

          <h2 className="text-3xl font-bold mt-10 mb-4">
            Final Thoughts: Finding the Right MLS Store Deal
          </h2>

          <p>
            This year's MLS Store Black Friday selection has something
            for different types of supporters. From Messi and Son
            Heung-Min merchandise to club jackets and collectibles,
            there are several ways to pick up official MLS gear
            without paying the original listed price.
          </p>

          <p>
            Our advice is to compare the available sizes, check the
            final checkout price and make sure the product is the
            right fit before ordering. Some items may sell out or
            change in price as the promotion continues.
          </p>

          <p className="font-semibold">
            Whether you are buying for yourself or looking for a gift
            for another MLS supporter, the official MLS Store sale
            is worth exploring this Black Friday.
          </p>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 md:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 my-10">
            <div className="flex items-center gap-4 sm:gap-5 w-full sm:w-auto">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center flex-shrink-0 bg-black p-1.5">
                <img
                  src="https://www.mlsstore.com/content/content/www.mlsstore.com/www.mlsstore.com.svg"
                  alt="MLS Store"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 leading-tight">
                  Shop the official MLS Store Black Friday sale
                </h3>
              </div>
            </div>

            <a
              href={shopCollection}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="bg-white hover:bg-gray-50 border-2 border-gray-900 text-gray-900 font-semibold px-8 py-3.5 rounded-full transition-all duration-200 whitespace-nowrap w-full sm:w-auto text-center"
            >
              Shop now
            </a>
          </div>

          <p className="text-sm text-gray-500">
            Prices, discounts, promotional offers and product availability
            are subject to change. Check the official MLS Store for the
            latest information. US11 may earn a commission from qualifying
            purchases made through affiliate links.
          </p>

        </section>

        {/* Footer */}
        <footer className="mt-16 border-t pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm text-gray-600">
          <div>
            <p>Published: November 26, 2026</p>
            <p>Author: Mio Ristić</p>
          </div>

          <Link href="/blog" className="hover:text-gray-800">
            ← Back to blog
          </Link>
        </footer>

      </div>
    </article>
  );
}
