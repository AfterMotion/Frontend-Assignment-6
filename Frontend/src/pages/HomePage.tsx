import { Link } from "react-router-dom";
import { motion, type Variants } from "framer-motion";
import {
  Activity,
  CheckCircle2,
  Clock,
  PackageCheck,
  ShieldCheck,
  Users
} from "lucide-react";
import { DonationCard } from "../components/DonationCard";
import { TestimonialsSlider } from "../components/TestimonialsSlider";
import { GalleryCarousel } from "../components/GalleryCarousel";
import { useGetDonationsQuery } from "../redux/api/baseApi";
import {
  FALLBACK_IMAGE,
  RELIEF_CORRIDORS,
  VOLUNTEER_ROLES
} from "../data/staticContent";

const heroContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 }
  }
};

const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: "easeOut" }
  }
};

/**
 * Public landing page combining mission hero, 6 featured relief posts,
 * donor testimonials, photo gallery, about section, and two niche relief sections.
 */
export function HomePage() {
  const { data: donations = [], isLoading } = useGetDonationsQuery();
  const featuredDonations = donations.slice(0, 6);

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-[#DCE4EC] bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-20">
          <motion.div
            variants={heroContainerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              variants={heroItemVariants}
              className="inline-flex items-center gap-2 rounded-md border border-[#BBDDE0] bg-[#E4F2F3] px-3 py-1.5 text-xs font-semibold text-[#085459]"
            >
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
              Active Post-Disaster Humanitarian Response
            </motion.div>

            <motion.h1
              variants={heroItemVariants}
              className="mt-5 font-display text-4xl font-extrabold leading-[1.1] text-[#0E2235] sm:text-5xl lg:text-[3.35rem]"
            >
              Deliver verified relief supplies where storms hit hardest.
            </motion.h1>

            <motion.p
              variants={heroItemVariants}
              className="mt-5 max-w-xl text-lg leading-relaxed text-[#4A6075]"
            >
              HarborAid connects emergency donors directly with regional staging warehouses. Fund dry rations, thermal shelters, clean water towers, and field medical kits with full dispatch visibility.
            </motion.p>

            <motion.div
              variants={heroItemVariants}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/donations"
                className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#C84B11] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#A63C0B]"
              >
                Explore Active Relief Posts
              </Link>
              <Link
                to="/register"
                className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-[#DCE4EC] bg-[#F7F9FB] px-6 py-3 text-base font-semibold text-[#0E2235] transition-colors hover:border-[#0B6E75] hover:text-[#0B6E75]"
              >
                Join as a Donor
              </Link>
            </motion.div>

            <motion.dl
              variants={heroItemVariants}
              className="mt-10 grid grid-cols-3 gap-6 border-t border-[#EDF3F7] pt-6"
            >
              <div>
                <dt className="text-xs font-medium text-[#4A6075]">
                  Dispatch Window
                </dt>
                <dd className="mt-1 font-display text-2xl font-bold text-[#0E2235]">
                  24 hrs
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#4A6075]">
                  Households Reached
                </dt>
                <dd className="mt-1 font-display text-2xl font-bold text-[#0E2235]">
                  8,750+
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#4A6075]">
                  Verified Categories
                </dt>
                <dd className="mt-1 font-display text-2xl font-bold text-[#0B6E75]">
                  6 Sectors
                </dd>
              </div>
            </motion.dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15, ease: "easeOut" }}
            className="relative"
          >
            <div className="overflow-hidden rounded-xl border border-[#DCE4EC] bg-[#EDF3F7]">
              <img
                src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1200&q=80"
                alt="Volunteers packing emergency post-disaster relief cartons"
                onError={(event) => {
                  event.currentTarget.src = FALLBACK_IMAGE;
                }}
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="border-t border-[#DCE4EC] bg-white p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#0B6E75]">
                      Current Field Priority
                    </p>
                    <p className="mt-0.5 font-display text-base font-bold text-[#0E2235]">
                      Coastal Flood Boat Corridors & Triage Kits
                    </p>
                  </div>
                  <span className="shrink-0 rounded-md bg-[#FCECE4] px-2.5 py-1 text-xs font-bold text-[#9A3412]">
                    Urgent
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured 6 Donation Posts */}
      <section className="py-16 sm:py-20" aria-label="Featured Donation Posts">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold text-[#0E2235] sm:text-4xl">
                Priority Relief Campaigns
              </h2>
              <p className="mt-2 text-base text-[#4A6075]">
                Inspect active supply drives, funding targets, and field distribution notes across six essential recovery categories.
              </p>
            </div>
            <Link
              to="/donations"
              className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#0B6E75] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B6E75] transition-colors hover:bg-[#0B6E75] hover:text-white"
            >
              View All Donations
            </Link>
          </div>

          {isLoading ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-80 animate-pulse rounded-xl border border-[#DCE4EC] bg-white"
                />
              ))}
            </div>
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredDonations.map((donation) => (
                <DonationCard key={donation._id} donation={donation} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Top 6 Donor Testimonials */}
      <TestimonialsSlider />

      {/* Humanitarian Field Gallery Carousel */}
      <GalleryCarousel />

      {/* Summary / About Us / Who We Are / What We Do */}
      <section
        className="border-y border-[#DCE4EC] bg-white py-16 sm:py-20"
        aria-label="About HarborAid"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-display text-3xl font-bold text-[#0E2235] sm:text-4xl">
                Who We Are and What We Do
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A6075]">
                HarborAid is a rapid-response relief coordination platform built for the critical days following floods, cyclones, landslides, and infrastructure disruptions. Rather than pooling funds into opaque general accounts, every campaign maps directly to physical relief crates verified at regional staging depots.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#4A6075]">
                Local municipal coordinators publish exact unit requirements, while donors track category allocations in real time through our analytics dashboard.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[#DCE4EC] bg-[#F7F9FB] p-6">
                <ShieldCheck className="h-6 w-6 text-[#0B6E75]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-lg font-bold text-[#0E2235]">
                  Verified Field Requests
                </h3>
                <p className="mt-2 text-sm text-[#4A6075]">
                  Every campaign entry is matched against regional clinic and shelter inventory sheets.
                </p>
              </div>
              <div className="rounded-xl border border-[#DCE4EC] bg-[#F7F9FB] p-6">
                <PackageCheck className="h-6 w-6 text-[#0B6E75]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-lg font-bold text-[#0E2235]">
                  Standardized Relief Kits
                </h3>
                <p className="mt-2 text-sm text-[#4A6075]">
                  Waterproof ration sacks, trauma chests, and shelter tarps follow uniform weight and safety standards.
                </p>
              </div>
              <div className="rounded-xl border border-[#DCE4EC] bg-[#F7F9FB] p-6">
                <Clock className="h-6 w-6 text-[#C84B11]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-lg font-bold text-[#0E2235]">
                  Rapid Boat & Truck Dispatch
                </h3>
                <p className="mt-2 text-sm text-[#4A6075]">
                  Pre-staged hub supplies move within 24 hours when main highways wash out.
                </p>
              </div>
              <div className="rounded-xl border border-[#DCE4EC] bg-[#F7F9FB] p-6">
                <CheckCircle2 className="h-6 w-6 text-[#0B6E75]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-lg font-bold text-[#0E2235]">
                  Open Category Telemetry
                </h3>
                <p className="mt-2 text-sm text-[#4A6075]">
                  Live pie chart metrics let contributors balance funding across food, shelter, and medical care.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Unique Section 1: Active Field Corridors & Rapid Response Readiness */}
      <section className="py-16 sm:py-20" aria-label="Active Field Corridors">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-[#0E2235] sm:text-4xl">
              Active Field Corridors
            </h2>
            <p className="mt-2 text-base text-[#4A6075]">
              Live operational status across the four disaster corridors currently serviced by HarborAid partner hubs.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-xl border border-[#DCE4EC] bg-white">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-[#DCE4EC] bg-[#EDF3F7] text-[#0E2235]">
                <tr>
                  <th className="px-5 py-3.5 font-display font-bold">Region Corridor</th>
                  <th className="px-5 py-3.5 font-display font-bold">Primary Event</th>
                  <th className="px-5 py-3.5 font-display font-bold">Dispatch Status</th>
                  <th className="px-5 py-3.5 font-display font-bold">Households Reached</th>
                  <th className="px-5 py-3.5 font-display font-bold">Priority Relief Cargo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF3F7]">
                {RELIEF_CORRIDORS.map((corridor) => (
                  <tr key={corridor.id} className="hover:bg-[#F7F9FB]">
                    <td className="px-5 py-4 font-semibold text-[#0E2235]">
                      {corridor.region}
                    </td>
                    <td className="px-5 py-4 text-[#4A6075]">{corridor.incident}</td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-md px-2.5 py-1 text-xs font-semibold ${
                          corridor.status === "Active Dispatch"
                            ? "bg-[#FCECE4] text-[#9A3412]"
                            : "bg-[#E4F2F3] text-[#085459]"
                        }`}
                      >
                        {corridor.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-semibold text-[#0E2235]">
                      {corridor.householdsReached.toLocaleString()} ({corridor.leadTimeHours}h avg)
                    </td>
                    <td className="px-5 py-4 text-[#4A6075]">{corridor.priorityItems}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Unique Section 2: Volunteer & Supply Dispatch Network */}
      <section
        className="border-t border-[#DCE4EC] bg-[#EDF3F7] py-16 sm:py-20"
        aria-label="Volunteer and Dispatch Network"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold text-[#0E2235] sm:text-4xl">
                Volunteer & Field Coordination Network
              </h2>
              <p className="mt-2 text-base text-[#4A6075]">
                Supply chains rely on trained local hands alongside financial pledges. Join an operational unit or coordinate campaigns from your dashboard.
              </p>
            </div>
            <Link
              to="/register"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#0B6E75] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#085459]"
            >
              <Users className="h-4 w-4" aria-hidden="true" />
              Create Coordinator Account
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {VOLUNTEER_ROLES.map((role) => (
              <div
                key={role.id}
                className="flex flex-col justify-between rounded-xl border border-[#DCE4EC] bg-white p-6"
              >
                <div>
                  <span className="inline-block rounded-md bg-[#E4F2F3] px-2.5 py-1 text-xs font-semibold text-[#085459]">
                    {role.unit}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#0E2235]">
                    {role.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A6075]">
                    {role.summary}
                  </p>
                </div>
                <p className="mt-5 border-t border-[#EDF3F7] pt-4 text-xs font-semibold text-[#0E2235]">
                  Schedule: {role.commitment}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
