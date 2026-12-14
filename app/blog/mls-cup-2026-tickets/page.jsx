'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaFacebookF, FaTwitter, FaWhatsapp } from 'react-icons/fa';
import { FiCopy } from 'react-icons/fi';

export default function MLSCup2026Tickets() {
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
    'MLS Cup 2026 Tickets: How to Buy Vancouver Whitecaps vs. New England Revolution Final Tickets';

  const affiliateLink = 'https://goto.ticketnetwork.com/zz7a4r';

  return (
    <article className="w-full min-h-screen bg-white text-[#020617]">
      <div className="max-w-4xl mx-auto py-12 px-4 md:px-0">

        {/* AFFILIATE NOTICE */}
        <div className="-mx-4 md:-mx-6 lg:-mx-8 xl:-mx-0 bg-zinc-100 border-b border-zinc-200 py-2.5 text-center text-[10px] text-zinc-600">
          This page contains affiliate links. When you purchase through the links provided,
          <span className="text-zinc-700 font-medium">
            {' '}US11 may earn a commission
          </span>{' '}
          at no extra cost to you.
        </div>

        {/* HEADER */}
        <header className="mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-3">
            MLS Cup 2026 Tickets: How to Buy Vancouver Whitecaps vs. New England Revolution Final Tickets
          </h1>

          <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
            Ticket prices, seating options and everything fans need to know ahead of the MLS Cup Final at BC Place.
          </p>

          <div className="flex items-center gap-4 mt-4 text-sm text-gray-500">
            <span>By Mio Ristić</span>
            <span>•</span>
            <time dateTime="2026-12-14">December 14, 2026</time>
          </div>

          {/* SOCIAL SHARE */}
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

        {/* MATCH HEAD TO HEAD */}
        <div className="bg-[#1f1f1f] text-white rounded-2xl p-8 mb-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">

            {/* VANCOUVER WHITECAPS */}
            <div className="flex flex-col items-center text-center flex-1">
              <div className="w-24 h-24 flex items-center justify-center mb-3">
                <Image
                  src="/logos/Vancouver_Whitecaps_FC_logo.svg.png"
                  alt="Vancouver Whitecaps FC logo"
                  width={96}
                  height={96}
                  className="object-contain"
                  priority
                />
              </div>
              <span className="text-xl md:text-2xl font-bold tracking-wide">
                VANCOUVER
              </span>
              <span className="text-sm text-gray-400">Whitecaps FC</span>
            </div>

            {/* MATCH INFO */}
            <div className="flex flex-col items-center text-center px-2 md:px-6">
              <span className="text-sm text-gray-400 tracking-[2px] mb-2">
                MLS CUP 2026
              </span>
              <span className="text-3xl font-bold mb-2">
                DEC 18, 2026
              </span>
              <span className="text-2xl md:text-3xl font-bold text-white mb-2">
                6:00 PM PT
              </span>
              <span className="text-sm text-gray-400">
                BC Place · Vancouver, Canada
              </span>
            </div>

            {/* NEW ENGLAND REVOLUTION */}
            <div className="flex flex-col items-center text-center flex-1">
              <div className="w-24 h-24 flex items-center justify-center mb-3">
                <Image
                  src="/logos/New_England_Revolution_(2021)_logo.svg.png"
                  alt="New England Revolution logo"
                  width={96}
                  height={96}
                  className="object-contain"
                  priority
                />
              </div>
              <span className="text-xl md:text-2xl font-bold tracking-wide">
                NEW ENGLAND
              </span>
              <span className="text-sm text-gray-400">Revolution</span>
            </div>

          </div>
        </div>

        {/* STICKY BUY TICKETS BANNER */}
        <div className="sticky top-[140px] md:top-[148px] z-40 py-4 md:py-6 bg-white">
          <div className="max-w-2xl mx-auto px-4">
            <a
              href={affiliateLink}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="flex items-center justify-between gap-4 bg-white border border-zinc-200 rounded-3xl px-6 py-4 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-0.5"
            >
              <div>
                <h3 className="text-[17px] font-semibold text-[#020617] leading-tight">
                  Buy MLS Cup 2026 Final Tickets
                </h3>
                <p className="text-sm text-zinc-500">
                  Vancouver Whitecaps vs. New England Revolution
                </p>
              </div>

              <span className="bg-black text-white text-sm font-semibold px-6 py-2.5 rounded-full whitespace-nowrap">
                Buy Tickets
              </span>
            </a>
          </div>
        </div>

        {/* ARTICLE CONTENT */}
        <section className="prose prose-lg max-w-none leading-relaxed space-y-8 mt-8">

          <p className="text-xl">
            The 2026 MLS season is approaching its climax, with Vancouver Whitecaps FC and the New England Revolution set to meet in the MLS Cup Final on Friday, December 18.
          </p>

          <p>
            BC Place in Vancouver will host the championship match, giving the Whitecaps the opportunity to compete for the Philip F. Anschutz Trophy on home soil. New England, meanwhile, will travel to Canada looking to finish its playoff campaign with the club&apos;s first MLS Cup title.
          </p>

          <p>
            For supporters hoping to be there, tickets are available through resale platforms. Current TicketNetwork listings show a wide range of prices, with the cheapest standard reserved seats listed at more than $1,500 per ticket, including fees.
          </p>

          {/* TICKETNETWORK BANNER */}
          <div className="not-prose bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex flex-col sm:flex-row items-center justify-between gap-6 my-10 max-w-4xl mx-auto">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 bg-blue-800 rounded-xl flex items-center justify-center flex-shrink-0 p-2">
                <img
                  src="https://ticketnetwork.s3.us-east-1.amazonaws.com/images/ticketnetwork-retail-logo-horizontal-white.svg"
                  alt="TicketNetwork"
                  className="w-full h-full object-contain"
                />
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 leading-tight">
                  MLS Cup 2026 Final
                  <br />
                  Vancouver vs. New England
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  Tickets at BC Place
                </p>
              </div>
            </div>

            <a
              href={affiliateLink}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="bg-white hover:bg-gray-50 border-2 border-gray-900 text-gray-900 font-semibold px-8 py-3.5 rounded-full transition-all duration-200 whitespace-nowrap"
            >
              Book Tickets
            </a>
          </div>

          <h2>When Is the MLS Cup 2026 Final?</h2>

          <p>
            The MLS Cup Final is scheduled for Friday, December 18, 2026, at BC Place in Vancouver, British Columbia. Kickoff is scheduled for 6:00 PM Pacific Time.
          </p>

          <ul>
            <li><strong>Date:</strong> Friday, December 18, 2026</li>
            <li><strong>Kickoff:</strong> 6:00 PM PT</li>
            <li><strong>Fixture:</strong> Vancouver Whitecaps FC vs. New England Revolution</li>
            <li><strong>Venue:</strong> BC Place</li>
            <li><strong>Location:</strong> Vancouver, British Columbia, Canada</li>
            <li><strong>Competition:</strong> MLS Cup 2026 Final</li>
          </ul>

          <h2>How to Buy MLS Cup 2026 Final Tickets</h2>

          <p>
            Fans can check ticket availability through official club ticketing channels and secondary-market platforms. Ticketmaster is MLS&apos;s official ticketing partner, while supporters should also consult the Vancouver Whitecaps&apos; official website for club ticket information.
          </p>

          <p>
            Secondary marketplaces provide another option for fans who are unable to find tickets through primary sales. TicketNetwork currently lists seats in several sections of BC Place, including upper-level and lower-level seating, as well as General Admission offers.
          </p>

          <p>
            Before purchasing, check the exact seating information, delivery method, seller conditions and final checkout total. Resale prices and availability can change without notice.
          </p>

          <h2>How Much Are MLS Cup 2026 Final Tickets?</h2>

          <p>
            Current TicketNetwork listings show a significant difference between the cheapest General Admission offer and standard reserved seating. The lowest listed General Admission ticket is $938 including fees, while the cheapest standard reserved seats start at $1,561.
          </p>

          <p>
            The following prices are taken from the listings provided on TicketNetwork. All figures are in US dollars and include the displayed fees.
          </p>

          <div className="not-prose overflow-x-auto my-8">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="bg-zinc-100 border-b border-zinc-300">
                  <th className="p-3 font-semibold">Section</th>
                  <th className="p-3 font-semibold">Level</th>
                  <th className="p-3 font-semibold">Ticket</th>
                  <th className="p-3 font-semibold">Fee</th>
                  <th className="p-3 font-semibold">Total</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['GA253', 'General Admission', '$815', '$122.25', '$938'],
                  ['Upper 416', 'Upper', '$1,357', '$203.55', '$1,561'],
                  ['Upper 439', 'Upper', '$1,357', '$203.55', '$1,561'],
                  ['Upper 440', 'Upper', '$1,357', '$203.55', '$1,561'],
                  ['Lower 215', 'Lower', '$1,388', '$208.20', '$1,597'],
                  ['Lower 216', 'Lower', '$1,388', '$208.20', '$1,597'],
                  ['Lower 202', 'Lower', '$1,393', '$208.95', '$1,602'],
                  ['Lower 231', 'Lower', '$1,397', '$209.55', '$1,607'],
                  ['Lower 249', 'Lower', '$1,422', '$213.30', '$1,636'],
                  ['Lower 221', 'Lower', '$1,447', '$217.05', '$1,665'],
                  ['Lower 246', 'Lower', '$1,447', '$217.05', '$1,665'],
                  ['Lower 241', 'Lower', '$1,514', '$227.10', '$1,742'],
                  ['Lower 219', 'Lower', '$1,533', '$229.95', '$1,763'],
                  ['Lower 201', 'Lower', '$1,616', '$242.40', '$1,859'],
                  ['Lower 253', 'Lower', '$1,616', '$242.40', '$1,859'],
                  ['Lower 242', 'Lower', '$1,644', '$246.60', '$1,891'],
                  ['Lower 213', 'Lower', '$1,645', '$246.75', '$1,892'],
                  ['Upper 412', 'Upper', '$1,659', '$248.85', '$1,908'],
                  ['Upper 413', 'Upper', '$1,659', '$248.85', '$1,908'],
                  ['Upper 414', 'Upper', '$1,659', '$248.85', '$1,908'],
                  ['Upper 441', 'Upper', '$1,659', '$248.85', '$1,908'],
                  ['Upper 442', 'Upper', '$1,659', '$248.85', '$1,908'],
                  ['Upper 443', 'Upper', '$1,659', '$248.85', '$1,908'],
                  ['Upper 443', 'Upper', '$1,715', '$257.25', '$1,973'],
                  ['Lower 242', 'Lower', '$1,833', '$274.95', '$2,108'],
                  ['Lower 243', 'Lower', '$1,833', '$274.95', '$2,108'],
                  ['Lower 215', 'Lower', '$1,893', '$283.95', '$2,177'],
                  ['Lower 239', 'Lower', '$1,893', '$283.95', '$2,177'],
                  ['Lower 218', 'Lower', '$2,015', '$302.25', '$2,318'],
                  ['Lower 253', 'Lower', '$2,015', '$302.25', '$2,318'],
                  ['Lower 213', 'Lower', '$2,684', '$402.60', '$3,087'],
                  ['Lower 213', 'Lower', '$2,818', '$422.70', '$3,241'],
                  ['Lower 237', 'Lower', '$3,024', '$453.60', '$3,478'],
                  ['Lower 215', 'Lower', '$3,353', '$502.95', '$3,856'],
                  ['Upper 427', 'Upper', '$11,118', '$1,667.70', '$12,786'],
                  ['GA253', 'General Admission', '$1,447', '$217.05', '$1,665'],
                ].map((ticket, index) => (
                  <tr
                    key={`${ticket[0]}-${index}`}
                    className="border-b border-zinc-200"
                  >
                    {ticket.map((value, cellIndex) => (
                      <td
                        key={cellIndex}
                        className={`p-3 ${cellIndex === 4 ? 'font-semibold whitespace-nowrap' : ''}`}
                      >
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            The cheapest standard reserved options are in Upper 416, Upper 439 and Upper 440, each listed at $1,561 per ticket after fees. Some Lower Level seats start at $1,597, meaning the difference between the lowest listed upper- and lower-level options is relatively small.
          </p>

          <p>
            At the other end of the market, some listings are priced above $3,000, while one Upper 427 offer is listed at $12,786 per ticket including fees.
          </p>

          <p>
            These are secondary-market asking prices, not official face-value prices set by MLS or either club. They may change as the final approaches.
          </p>

          <h2>Can You Pay for MLS Cup Tickets With Affirm?</h2>

          <p>
            TicketNetwork displays a Buy Now, Pay Later option with Affirm. Availability, eligibility, payment schedules and any applicable interest depend on the buyer&apos;s location and the terms presented by Affirm during checkout.
          </p>

          <p>
            Fans should review the full payment terms before choosing a financing option. The total ticket price and fees should also be checked before completing the order.
          </p>

          <h2>Vancouver Whitecaps vs. New England Revolution: What Is at Stake?</h2>

          <p>
            The 2026 final guarantees a new name on the Philip F. Anschutz Trophy. Both Vancouver and New England are looking to win the MLS Cup for the first time, giving the match major significance for both clubs and their supporters.
          </p>

          <p>
            Vancouver will have the advantage of playing at BC Place, with its home crowd behind the team. New England will have to handle the atmosphere in Vancouver and deliver a performance capable of bringing the trophy back to Massachusetts.
          </p>

          <p>
            With the MLS season reaching its conclusion, the final offers both clubs an opportunity to turn a successful playoff run into a historic championship.
          </p>

          {/* SECOND TICKETNETWORK BANNER */}
          <div className="not-prose bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex flex-col sm:flex-row items-center justify-between gap-6 my-10 max-w-4xl mx-auto">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 bg-blue-800 rounded-xl flex items-center justify-center flex-shrink-0 p-2">
                <img
                  src="https://ticketnetwork.s3.us-east-1.amazonaws.com/images/ticketnetwork-retail-logo-horizontal-white.svg"
                  alt="TicketNetwork"
                  className="w-full h-full object-contain"
                />
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 leading-tight">
                  Vancouver vs. New England
                  <br />
                  MLS Cup Final Tickets
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  December 18 · BC Place
                </p>
              </div>
            </div>

            <a
              href={affiliateLink}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="bg-white hover:bg-gray-50 border-2 border-gray-900 text-gray-900 font-semibold px-8 py-3.5 rounded-full transition-all duration-200 whitespace-nowrap"
            >
              View Tickets
            </a>
          </div>

          <h2>Where to Buy MLS Cup 2026 Final Tickets</h2>

          <p>
            Supporters planning to attend the championship match can compare official ticket availability with resale listings. TicketNetwork currently displays offers across multiple BC Place sections, including General Admission, Upper Level and Lower Level options.
          </p>

          <p className="font-semibold">
            Ticket prices can change quickly. Always check the latest availability, seating details and final checkout total before purchasing.
          </p>

        </section>

        {/* FOOTER */}
        <footer className="mt-16 border-t pt-8 flex justify-between text-sm text-gray-600">
          <span>Published: December 14, 2026</span>
          <Link href="/blog" className="hover:text-gray-800">
            ← Back to blog
          </Link>
        </footer>

      </div>
    </article>
  );
}