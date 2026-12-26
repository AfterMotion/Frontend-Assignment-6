import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { DonationCard } from "../components/DonationCard";
import { useGetDonationsQuery } from "../redux/api/baseApi";
import { DONATION_CATEGORIES } from "../types/donation";

/**
 * Public catalog page displaying all relief donation campaigns with category and keyword filters.
 */
export function AllDonationsPage() {
  const { data: donations = [], isLoading, isError } = useGetDonationsQuery();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredDonations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return donations.filter((item) => {
      const categoryMatch =
        selectedCategory === "All" || item.category === selectedCategory;
      const textMatch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return categoryMatch && textMatch;
    });
  }, [donations, selectedCategory, searchQuery]);

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-[#DCE4EC] pb-8">
          <h1 className="font-display text-3xl font-extrabold text-[#0E2235] sm:text-4xl">
            All Relief Donation Campaigns
          </h1>
          <p className="mt-2 max-w-2xl text-base text-[#4A6075]">
            Browse all active post-disaster relief needs across food, shelter, medical response, clean water, clothing, and sanitation hygiene.
          </p>

          <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              {["All", ...DONATION_CATEGORIES].map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[40px] rounded-md border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                    selectedCategory === category
                      ? "border-[#0B6E75] bg-[#0B6E75] text-white"
                      : "border-[#DCE4EC] bg-white text-[#0E2235] hover:border-[#0B6E75]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4A6075]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search campaigns..."
                aria-label="Search donation campaigns"
                className="min-h-[44px] w-full rounded-md border border-[#DCE4EC] bg-white pl-10 pr-4 text-sm text-[#0E2235] placeholder:text-[#4A6075]"
              />
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 9 }).map((_, idx) => (
              <div
                key={idx}
                className="h-80 animate-pulse rounded-xl border border-[#DCE4EC] bg-white"
              />
            ))}
          </div>
        ) : isError ? (
          <div className="mt-10 rounded-xl border border-[#FECACA] bg-[#FEE2E2] p-6 text-sm font-medium text-[#991B1B]">
            Could not load donation campaigns. Please try refreshing the page.
          </div>
        ) : filteredDonations.length === 0 ? (
          <div className="mt-10 rounded-xl border border-[#DCE4EC] bg-white p-10 text-center">
            <p className="font-display text-lg font-bold text-[#0E2235]">
              No matching relief campaigns found
            </p>
            <p className="mt-1 text-sm text-[#4A6075]">
              Clear the search filter or choose another relief category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="mt-4 inline-flex min-h-[44px] items-center rounded-md bg-[#0B6E75] px-5 py-2 text-sm font-semibold text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDonations.map((donation) => (
              <DonationCard key={donation._id} donation={donation} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
