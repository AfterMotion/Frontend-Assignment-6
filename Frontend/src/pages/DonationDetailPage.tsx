import { useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, HeartHandshake, ShieldCheck } from "lucide-react";
import { ModalDialog } from "../components/ModalDialog";
import { FALLBACK_IMAGE } from "../data/staticContent";
import {
  useGetDonationByIdQuery,
  usePledgeDonationMutation
} from "../redux/api/baseApi";
import { useAppSelector } from "../redux/hooks";

/**
 * Displays complete detail view for a single relief donation post and confirmation modal.
 */
export function DonationDetailPage() {
  const { id = "" } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const user = useAppSelector((state) => state.auth.user);

  const { data: donation, isLoading, isError } = useGetDonationByIdQuery(id, {
    skip: !id
  });
  const [pledgeDonation, { isLoading: isPledging }] = usePledgeDonationMutation();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pledgeAmount, setPledgeAmount] = useState("100");
  const [pledgeNote, setPledgeNote] = useState("");
  const [modalError, setModalError] = useState("");

  const handleConfirmPledge = async (event: React.FormEvent) => {
    event.preventDefault();
    setModalError("");

    if (!user || !donation) {
      navigate("/login", { state: { from: location } });
      return;
    }

    const numericAmount = Number(pledgeAmount);
    if (Number.isNaN(numericAmount) || numericAmount <= 0) {
      setModalError("Please enter a positive contribution amount.");
      return;
    }

    try {
      await pledgeDonation({
        donationId: donation._id,
        amount: numericAmount,
        donorName: user.name,
        donorEmail: user.email,
        note: pledgeNote
      }).unwrap();

      setIsModalOpen(false);
      navigate("/dashboard");
    } catch (error) {
      const msg =
        (error as { data?: { message?: string } })?.data?.message ||
        "Failed to record donation. Please try again.";
      setModalError(msg);
    }
  };

  if (isLoading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="h-96 animate-pulse rounded-xl border border-[#DCE4EC] bg-white" />
      </div>
    );
  }

  if (isError || !donation) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <h1 className="font-display text-2xl font-bold text-[#0E2235]">
          Donation Campaign Not Found
        </h1>
        <p className="mt-2 text-sm text-[#4A6075]">
          The relief post you requested may have been completed or removed.
        </p>
        <Link
          to="/donations"
          className="mt-6 inline-flex min-h-[44px] items-center rounded-md bg-[#0B6E75] px-5 py-2.5 text-sm font-semibold text-white"
        >
          Back to All Donations
        </Link>
      </div>
    );
  }

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/donations"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B6E75] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to All Donations
        </Link>

        <article className="mt-6 overflow-hidden rounded-xl border border-[#DCE4EC] bg-white">
          <div className="grid lg:grid-cols-[1.15fr_1fr]">
            <div className="aspect-[4/3] w-full bg-[#EDF3F7] lg:aspect-auto lg:min-h-[420px]">
              <img
                src={donation.image}
                alt={donation.title}
                onError={(event) => {
                  event.currentTarget.src = FALLBACK_IMAGE;
                }}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8">
              <div>
                <span className="inline-flex rounded-md bg-[#E4F2F3] px-3 py-1 text-xs font-semibold text-[#085459]">
                  {donation.category}
                </span>

                <h1 className="mt-4 font-display text-2xl font-extrabold leading-snug text-[#0E2235] sm:text-3xl">
                  {donation.title}
                </h1>

                <div className="mt-5 rounded-lg border border-[#DCE4EC] bg-[#F7F9FB] p-4">
                  <span className="text-xs font-medium text-[#4A6075]">
                    Allocated Relief Amount
                  </span>
                  <p className="mt-0.5 font-display text-3xl font-extrabold text-[#0B6E75]">
                    ${Number(donation.amount).toLocaleString()}
                  </p>
                </div>

                <div className="mt-6">
                  <h2 className="font-display text-base font-bold text-[#0E2235]">
                    Field Supply Description
                  </h2>
                  <p className="mt-2 text-base leading-relaxed text-[#4A6075]">
                    {donation.description}
                  </p>
                </div>
              </div>

              <div className="mt-8 border-t border-[#EDF3F7] pt-6">
                <button
                  type="button"
                  onClick={() => {
                    setModalError("");
                    setIsModalOpen(true);
                  }}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#C84B11] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#A63C0B]"
                >
                  <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                  Donate Now
                </button>
                <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#4A6075]">
                  <ShieldCheck className="h-4 w-4 text-[#0B6E75]" aria-hidden="true" />
                  Updates live category distribution charts upon confirmation.
                </p>
              </div>
            </div>
          </div>
        </article>
      </div>

      <ModalDialog
        isOpen={isModalOpen}
        title="Confirm Relief Donation"
        onClose={() => setIsModalOpen(false)}
      >
        <div className="space-y-4">
          <div className="rounded-lg border border-[#DCE4EC] bg-[#F7F9FB] p-4">
            <p className="text-xs font-semibold text-[#0B6E75]">
              {donation.category}
            </p>
            <p className="mt-1 font-display text-base font-bold text-[#0E2235]">
              {donation.title}
            </p>
            <p className="mt-1 text-sm text-[#4A6075]">
              Current Campaign Total: ${Number(donation.amount).toLocaleString()}
            </p>
          </div>

          {!user ? (
            <div className="space-y-4">
              <p className="text-sm text-[#4A6075]">
                Please sign in to attach your donor account details and view live impact statistics in the dashboard.
              </p>
              <div className="flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="min-h-[44px] rounded-md border border-[#DCE4EC] px-4 py-2 text-sm font-semibold text-[#0E2235]"
                >
                  Cancel
                </button>
                <Link
                  to="/login"
                  state={{ from: location }}
                  className="inline-flex min-h-[44px] items-center rounded-md bg-[#0B6E75] px-5 py-2 text-sm font-semibold text-white"
                >
                  Sign In to Confirm
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleConfirmPledge} className="space-y-4">
              <div className="grid gap-3 rounded-lg border border-[#DCE4EC] bg-white p-4 text-sm sm:grid-cols-2">
                <div>
                  <span className="block text-xs text-[#4A6075]">Donor Name</span>
                  <span className="font-semibold text-[#0E2235]">{user.name}</span>
                </div>
                <div>
                  <span className="block text-xs text-[#4A6075]">Donor Email</span>
                  <span className="font-semibold text-[#0E2235]">{user.email}</span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="pledge-amount"
                  className="block text-sm font-semibold text-[#0E2235]"
                >
                  Contribution Amount (USD)
                </label>
                <input
                  id="pledge-amount"
                  type="number"
                  min={1}
                  required
                  value={pledgeAmount}
                  onChange={(event) => setPledgeAmount(event.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#DCE4EC] px-3.5 py-2 text-sm text-[#0E2235]"
                />
              </div>

              <div>
                <label
                  htmlFor="pledge-note"
                  className="block text-sm font-semibold text-[#0E2235]"
                >
                  Dispatch Note (Optional)
                </label>
                <input
                  id="pledge-note"
                  type="text"
                  value={pledgeNote}
                  onChange={(event) => setPledgeNote(event.target.value)}
                  placeholder="For coastal flood boat dispatch"
                  className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#DCE4EC] px-3.5 py-2 text-sm text-[#0E2235]"
                />
              </div>

              {modalError && (
                <p className="rounded-md bg-[#FEE2E2] px-3 py-2 text-sm font-medium text-[#991B1B]">
                  {modalError}
                </p>
              )}

              <div className="flex flex-wrap justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="min-h-[44px] rounded-md border border-[#DCE4EC] px-4 py-2 text-sm font-semibold text-[#0E2235]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPledging}
                  className="min-h-[44px] rounded-md bg-[#C84B11] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#A63C0B] disabled:opacity-60"
                >
                  {isPledging ? "Recording..." : "Confirm Donation"}
                </button>
              </div>
            </form>
          )}
        </div>
      </ModalDialog>
    </section>
  );
}
