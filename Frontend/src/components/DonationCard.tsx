import { Link } from "react-router-dom";
import { FALLBACK_IMAGE } from "../data/staticContent";
import { DonationPost } from "../types/donation";

const CATEGORY_STYLES: Record<string, string> = {
  Food: "bg-[#FCECE4] text-[#9A3412] border-[#F5CDB9]",
  Shelter: "bg-[#E4F2F3] text-[#085459] border-[#BBDDE0]",
  Medical: "bg-[#FEE2E2] text-[#991B1B] border-[#FECACA]",
  "Clean Water": "bg-[#E0F2FE] text-[#075985] border-[#BAE6FD]",
  Clothing: "bg-[#F3E8FF] text-[#6B21A8] border-[#E9D5FF]",
  Hygiene: "bg-[#DCFCE7] text-[#166534] border-[#BBF7D0]"
};

interface DonationCardProps {
  donation: DonationPost;
}

/**
 * Displays a single relief donation campaign card with image, title, category, amount, and detail link.
 */
export function DonationCard({ donation }: DonationCardProps) {
  const badgeStyle =
    CATEGORY_STYLES[donation.category] ||
    "bg-[#EDF3F7] text-[#0E2235] border-[#DCE4EC]";

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#DCE4EC] bg-white transition-colors hover:border-[#0B6E75]">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EDF3F7]">
        <img
          src={donation.image}
          alt={donation.title}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.src = FALLBACK_IMAGE;
          }}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span
          className={`absolute left-3 top-3 inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-semibold ${badgeStyle}`}
        >
          {donation.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-bold leading-snug text-[#0E2235] line-clamp-2">
          {donation.title}
        </h3>

        <div className="mt-4 flex items-baseline justify-between border-t border-[#EDF3F7] pt-4">
          <div>
            <span className="block text-xs font-medium text-[#4A6075]">
              Target / Value
            </span>
            <span className="font-display text-xl font-bold text-[#0B6E75]">
              ${Number(donation.amount).toLocaleString()}
            </span>
          </div>

          <Link
            to={`/donations/${donation._id}`}
            className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#0E2235] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0B6E75]"
          >
            View Detail
          </Link>
        </div>
      </div>
    </article>
  );
}
