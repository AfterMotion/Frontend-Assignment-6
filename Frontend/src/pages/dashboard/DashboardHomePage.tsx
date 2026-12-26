import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip
} from "recharts";
import { Layers, Package, TrendingUp, Users } from "lucide-react";
import { useGetDonationStatsQuery } from "../../redux/api/baseApi";

const CHART_COLORS = [
  "#0B6E75",
  "#C84B11",
  "#1D4ED8",
  "#047857",
  "#7C3AED",
  "#B45309"
];

/**
 * Private dashboard landing page displaying donation statistics via a Recharts PieChart.
 */
export function DashboardHomePage() {
  const { data: stats, isLoading, isError } = useGetDonationStatsQuery();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div
              key={idx}
              className="h-28 animate-pulse rounded-xl border border-[#DCE4EC] bg-white"
            />
          ))}
        </div>
        <div className="h-96 animate-pulse rounded-xl border border-[#DCE4EC] bg-white" />
      </div>
    );
  }

  if (isError || !stats) {
    return (
      <div className="rounded-xl border border-[#FECACA] bg-[#FEE2E2] p-6 text-sm font-medium text-[#991B1B]">
        Unable to load dashboard analytics right now.
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-8"
    >
      {/* KPI Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-[#DCE4EC] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#4A6075]">
              Total Relief Allocation
            </span>
            <TrendingUp className="h-4 w-4 text-[#0B6E75]" aria-hidden="true" />
          </div>
          <p className="mt-2 font-display text-2xl font-extrabold text-[#0E2235]">
            ${stats.totalAmount.toLocaleString()}
          </p>
        </div>

        <div className="rounded-xl border border-[#DCE4EC] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#4A6075]">
              Active Campaigns
            </span>
            <Package className="h-4 w-4 text-[#C84B11]" aria-hidden="true" />
          </div>
          <p className="mt-2 font-display text-2xl font-extrabold text-[#0E2235]">
            {stats.totalPosts}
          </p>
        </div>

        <div className="rounded-xl border border-[#DCE4EC] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#4A6075]">
              Sectors Covered
            </span>
            <Layers className="h-4 w-4 text-[#0B6E75]" aria-hidden="true" />
          </div>
          <p className="mt-2 font-display text-2xl font-extrabold text-[#0E2235]">
            {stats.totalCategories}
          </p>
        </div>

        <div className="rounded-xl border border-[#DCE4EC] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#4A6075]">
              Donor Pledges Logged
            </span>
            <Users className="h-4 w-4 text-[#0B6E75]" aria-hidden="true" />
          </div>
          <p className="mt-2 font-display text-2xl font-extrabold text-[#0E2235]">
            {stats.pledgeCount} (${stats.totalPledged.toLocaleString()})
          </p>
        </div>
      </div>

      {/* Pie Chart + Category Table */}
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <section className="rounded-xl border border-[#DCE4EC] bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-xl font-bold text-[#0E2235]">
                Donation Allocation by Category
              </h2>
              <p className="mt-1 text-sm text-[#4A6075]">
                Live category shares calculated from active relief posts in the backend store.
              </p>
            </div>
            <Link
              to="/dashboard/donations"
              className="text-sm font-semibold text-[#0B6E75] hover:underline"
            >
              Manage Posts
            </Link>
          </div>

          <div className="mt-6 h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats.byCategory}
                  dataKey="totalAmount"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  innerRadius={58}
                  outerRadius={105}
                  paddingAngle={2}
                >
                  {stats.byCategory.map((entry, idx) => (
                    <Cell
                      key={entry.category}
                      fill={CHART_COLORS[idx % CHART_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => [
                    `$${Number(value).toLocaleString()}`,
                    "Allocated"
                  ]}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="rounded-xl border border-[#DCE4EC] bg-white p-6">
          <h2 className="font-display text-xl font-bold text-[#0E2235]">
            Category Breakdown
          </h2>
          <p className="mt-1 text-sm text-[#4A6075]">
            Exact totals and share percentages per relief sector.
          </p>

          <div className="mt-5 divide-y divide-[#EDF3F7]">
            {stats.byCategory.map((item, idx) => {
              const percent =
                stats.totalAmount > 0
                  ? ((item.totalAmount / stats.totalAmount) * 100).toFixed(1)
                  : "0.0";
              return (
                <div
                  key={item.category}
                  className="flex items-center justify-between py-3 text-sm"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="inline-block h-3 w-3 rounded-sm"
                      style={{
                        backgroundColor: CHART_COLORS[idx % CHART_COLORS.length]
                      }}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#0E2235]">
                        {item.category}
                      </p>
                      <p className="text-xs text-[#4A6075]">
                        {item.postCount} {item.postCount === 1 ? "campaign" : "campaigns"}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-display font-bold text-[#0E2235]">
                      ${item.totalAmount.toLocaleString()}
                    </p>
                    <p className="text-xs font-medium text-[#0B6E75]">
                      {percent}%
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Recent Pledges */}
      <section className="rounded-xl border border-[#DCE4EC] bg-white p-6">
        <h2 className="font-display text-xl font-bold text-[#0E2235]">
          Recent Confirmed Donations
        </h2>
        {stats.recentPledges.length === 0 ? (
          <p className="mt-3 text-sm text-[#4A6075]">
            No donor pledges logged yet. Open any relief campaign and click Donate Now to record a contribution.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-sm">
              <thead className="border-b border-[#DCE4EC] bg-[#F7F9FB] text-[#0E2235]">
                <tr>
                  <th className="px-4 py-3 font-display font-bold">Donor</th>
                  <th className="px-4 py-3 font-display font-bold">Campaign</th>
                  <th className="px-4 py-3 font-display font-bold">Category</th>
                  <th className="px-4 py-3 font-display font-bold">Contribution</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF3F7]">
                {stats.recentPledges.map((pledge) => (
                  <tr key={pledge._id}>
                    <td className="px-4 py-3 font-semibold text-[#0E2235]">
                      {pledge.donorName}
                    </td>
                    <td className="px-4 py-3 text-[#4A6075]">
                      {pledge.donationTitle}
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded bg-[#E4F2F3] px-2 py-0.5 text-xs font-semibold text-[#085459]">
                        {pledge.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-display font-bold text-[#0B6E75]">
                      ${Number(pledge.amount).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </motion.div>
  );
}
