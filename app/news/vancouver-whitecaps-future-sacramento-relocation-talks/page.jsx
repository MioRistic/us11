
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaFacebookF, FaTwitter, FaWhatsapp } from 'react-icons/fa';
import { FiCopy } from 'react-icons/fi';

export default function VancouverWhitecapsFuture() {
  const [currentUrl, setCurrentUrl] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  const title =
    "Vancouver Whitecaps’ Future Is Uncertain: Sacramento Leads Relocation Talks as Sale Drags On";

  const shareText = encodeURIComponent(title);
  const shareUrl = encodeURIComponent(currentUrl);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Unable to copy link:', error);
    }
  };

  return (
    <article className="w-full min-h-screen bg-white text-[#020617]">
      <div className="max-w-4xl mx-auto py-12 px-4 md:px-0">

        {/* Article Header */}
        <header className="mb-8">
          <div className="text-sm font-bold uppercase tracking-wider text-blue-700 mb-4">
            MLS · News
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight mb-6">
            Vancouver Whitecaps’ Future Is Uncertain: Sacramento Leads
            Relocation Talks as Sale Drags On
          </h1>

          <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-6">
            The Whitecaps have been on the market since December 2024, but
            nearly two years later their future remains unresolved. With
            Sacramento emerging as the leading relocation option, the club
            faces a defining period for its identity and long-term place in MLS.
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-gray-200 py-4">
            <div className="text-sm text-gray-600">
              <span className="font-semibold text-gray-900">By Mio Ristić</span>
              <span className="mx-2">|</span>
              December 3, 2026
            </div>

            {/* Share Buttons */}
            <div className="flex items-center gap-2">
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on Facebook"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-[#1877F2] text-white hover:opacity-80 transition"
              >
                <FaFacebookF size={15} />
              </a>

              <a
                href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on X"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-black text-white hover:opacity-80 transition"
              >
                <FaTwitter size={15} />
              </a>

              <a
                href={`https://wa.me/?text=${shareText}%20${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on WhatsApp"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-[#25D366] text-white hover:opacity-80 transition"
              >
                <FaWhatsapp size={17} />
              </a>

              <button
                onClick={copyLink}
                aria-label="Copy article link"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-900 text-white hover:bg-gray-700 transition"
              >
                <FiCopy size={15} />
              </button>
            </div>
          </div>

          {copied && (
            <p className="text-sm text-green-600 mt-2 text-right">
              Link copied!
            </p>
          )}
        </header>

        {/* Hero Image */}
        <figure className="mb-10">
          <div className="relative w-full rounded-3xl overflow-hidden shadow-md aspect-[16/9]">
            <Image
              src="https://assets.goal.com/images/v3/getty-2202904445/crop/MM5DGMJWHA5DCNZYGI5G433XMU5DIMBVHI3DSOA=/GettyImages-2202904445.jpg?auto=webp&format=pjpg&width=3840&quality=60"
              alt="Vancouver Whitecaps during an MLS match"
              fill
              priority
              unoptimized
              className="object-cover"
            />
          </div>
          <figcaption className="text-xs text-gray-500 text-right mt-2">
            Copyright: Getty Images
          </figcaption>
        </figure>

        {/* Article Content */}
        <section className="prose prose-lg max-w-none leading-relaxed space-y-6">

          <p>
            The Vancouver Whitecaps have been for sale since December 2024,
            and nearly two years later their long-term future remains
            unresolved. While the club and MLS still publicly prioritize
            keeping the team in Vancouver, Sacramento has emerged as the
            leading candidate if a relocation becomes necessary.
          </p>

          <p>
            According to reports from The Athletic and confirmed by ESPN,
            talks about moving the Whitecaps to Las Vegas have cooled.
            Sacramento is now viewed as the top external option. The city
            has a strong existing soccer base through Sacramento Republic FC,
            the reigning USL Championship winners, and is building a new
            20,000-seat soccer-specific stadium in the downtown Railyards
            district, scheduled to open in 2028.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-5 border-b border-gray-200 pb-3">
            Why the Whitecaps Are in This Situation
          </h2>

          <p>
            The core problem is economics at BC Place. The Whitecaps do not
            control the stadium and have repeatedly said the current setup
            does not generate enough revenue to operate sustainably in MLS.
            More than 100 groups have looked at buying the club, but none
            have submitted a viable offer that keeps the team in Vancouver
            under the existing stadium arrangement.
          </p>

          <p>
            The club’s lease at BC Place has been extended through the 2027
            MLS Sprint Season (which runs until May 2027). That means the
            earliest realistic timeline for any move would be the 2027-28
            season, when MLS shifts to its new summer-to-spring calendar.
          </p>

          <p>
            MLS has indicated that any relocation would require a significant
            fee, reportedly as high as $200 million, on top of the purchase
            price of the club. Forbes valued the Whitecaps at roughly
            $445 million, one of the lowest in the league.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-5 border-b border-gray-200 pb-3">
            Possible Scenarios
          </h2>

          <h3 className="text-xl font-bold mt-8 mb-3">
            1. The Whitecaps Stay in Vancouver
          </h3>

          <p>
            This remains the preferred outcome for the club, MLS, and local
            supporters. It would require a new local ownership group plus
            a better long-term deal at BC Place — either an improved lease,
            the Whitecaps taking operational control of the stadium, or
            eventually a new stadium. Recent meetings involving the club,
            MLS, the provincial government, and local First Nations have
            focused on finding such a solution. No breakthrough has been
            announced yet.
          </p>

          <h3 className="text-xl font-bold mt-8 mb-3">
            2. Relocation to Sacramento
          </h3>

          <p>
            Currently the most discussed external option. Sacramento has
            the infrastructure path (stadium under construction) and a
            passionate soccer market. However, reports note that the city
            still needs a principal investor or ownership group to complete
            a deal. What would happen to Sacramento Republic FC is also
            unclear — in past cases, lower-division clubs have been folded,
            absorbed, or left competing in the second division.
          </p>

          <h3 className="text-xl font-bold mt-8 mb-3">
            3. Relocation to Las Vegas or Another Market
          </h3>

          <p>
            Las Vegas had a formal bid earlier in 2026 from an ownership
            group connected to the Gustavson family, but those talks have
            lost momentum. Other markets have been mentioned over time,
            but none currently appear as advanced as Sacramento.
          </p>

          <h3 className="text-xl font-bold mt-8 mb-3">
            4. Extended Status Quo
          </h3>

          <p>
            The team continues playing at BC Place through at least
            mid-2027 while ownership and stadium talks continue. This is
            the default path right now, but it does not solve the underlying
            financial issues.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-5 border-b border-gray-200 pb-3">
            Best and Worst Outcomes
          </h2>

          <p>
            For <strong>MLS</strong>, the cleanest result is keeping a stable
            club in Vancouver with improved economics. A relocation,
            especially one that appears to abandon a Canadian market, would
            create fan backlash and negative headlines. A well-executed move
            to a strong U.S. market with a proper stadium could still be
            acceptable from a business standpoint, but it is not the
            league’s stated preference.
          </p>

          <p>
            For <strong>the Whitecaps</strong>, staying in Vancouver with
            new ownership and a better stadium deal would preserve the
            club’s identity, history, and supporter base. A relocation
            would represent a major break and is widely opposed by local
            fans (the “Save the Caps” campaign has been visible for months).
            Remaining stuck with the current BC Place economics indefinitely
            is also a poor outcome, as it limits the club’s competitiveness
            and value.
          </p>

          <p>
            For <strong>Sacramento Republic</strong>, landing an MLS team
            (whether through relocation or a future expansion) would be a
            major upgrade. The risk is that a Whitecaps move could sideline
            or eliminate the existing USL club, depending on how any deal
            is structured. If the Whitecaps do not relocate, Republic’s
            path to MLS remains uncertain and dependent on expansion or
            other opportunities.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-5 border-b border-gray-200 pb-3">
            Where Things Stand
          </h2>

          <p>
            As of early December 2026, no sale or relocation has been
            finalized. Whitecaps CEO Axel Schuster has repeatedly said
            the priority is finding a solution that keeps the club in
            Vancouver. At the same time, the lack of viable local offers
            after nearly two years has forced MLS and the ownership group
            to seriously evaluate other markets.
          </p>

          <p>
            The next several months will be critical. Progress on a stadium
            deal in British Columbia, or the emergence of a serious investor
            in Sacramento (or elsewhere), will determine whether the
            Whitecaps remain in Canada or become the first MLS club to
            relocate since the San Jose Earthquakes moved to Houston in 2006.
          </p>

          <p>
            For now, the team will finish the current season and play the
            2027 Sprint Season in Vancouver. After that, the picture could
            look very different.
          </p>

        </section>

        {/* Article Footer */}
        <footer className="mt-14 pt-6 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row justify-between gap-4 text-sm text-gray-500">
            <div>
              <p>
                <span className="font-semibold text-gray-900">Published:</span>{' '}
                December 3, 2026
              </p>
              <p>
                <span className="font-semibold text-gray-900">Written by:</span>{' '}
                Mio Ristić
              </p>
            </div>

            <Link
              href="/news"
              className="font-semibold text-gray-900 hover:text-blue-700 transition"
            >
              ← Back to News
            </Link>
          </div>
        </footer>

      </div>
    </article>
  );
}
