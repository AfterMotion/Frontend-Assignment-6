import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { CURATED_RELIEF_IMAGES, FALLBACK_IMAGE } from "../../data/staticContent";
import { useCreateDonationMutation } from "../../redux/api/baseApi";
import { DONATION_CATEGORIES } from "../../types/donation";

/**
 * Form page for publishing a new post-disaster relief donation campaign.
 */
export function CreateDonationPage() {
  const navigate = useNavigate();
  const [createDonation, { isLoading }] = useCreateDonationMutation();

  const [image, setImage] = useState(CURATED_RELIEF_IMAGES[0].url);
  const [category, setCategory] = useState<string>(DONATION_CATEGORIES[0]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMsg("");

    const numericAmount = Number(amount);
    if (!image.trim() || !title.trim() || !description.trim()) {
      setErrorMsg("All fields including image URL, title, and description are required.");
      return;
    }
    if (Number.isNaN(numericAmount) || numericAmount <= 0) {
      setErrorMsg("Amount must be a positive number.");
      return;
    }

    try {
      await createDonation({
        image: image.trim(),
        category,
        title: title.trim(),
        amount: numericAmount,
        description: description.trim()
      }).unwrap();
      navigate("/dashboard/donations");
    } catch (error) {
      const msg =
        (error as { data?: { message?: string } })?.data?.message ||
        "Failed to create donation post.";
      setErrorMsg(msg);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="mx-auto max-w-3xl"
    >
      <div className="rounded-xl border border-[#DCE4EC] bg-white p-6 sm:p-8">
        <h2 className="font-display text-2xl font-bold text-[#0E2235]">
          Create Donation Post
        </h2>
        <p className="mt-1 text-sm text-[#4A6075]">
          Publish a new relief supply campaign to the public catalog and dashboard analytics.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="create-title"
              className="block text-sm font-semibold text-[#0E2235]"
            >
              Campaign Title
            </label>
            <input
              id="create-title"
              type="text"
              required
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Emergency Solar Lanterns and Battery Banks"
              className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#DCE4EC] px-3.5 py-2 text-sm text-[#0E2235]"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="create-category"
                className="block text-sm font-semibold text-[#0E2235]"
              >
                Category
              </label>
              <select
                id="create-category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#DCE4EC] bg-white px-3.5 py-2 text-sm text-[#0E2235]"
              >
                {DONATION_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="create-amount"
                className="block text-sm font-semibold text-[#0E2235]"
              >
                Target / Value Amount (USD)
              </label>
              <input
                id="create-amount"
                type="number"
                min={1}
                required
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                placeholder="3500"
                className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#DCE4EC] px-3.5 py-2 text-sm text-[#0E2235]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="create-image"
              className="block text-sm font-semibold text-[#0E2235]"
            >
              Image URL
            </label>
            <input
              id="create-image"
              type="url"
              required
              value={image}
              onChange={(event) => setImage(event.target.value)}
              placeholder="https://images.unsplash.com/..."
              className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#DCE4EC] px-3.5 py-2 text-sm text-[#0E2235]"
            />

            <div className="mt-3">
              <p className="text-xs font-medium text-[#4A6075]">
                Or pick a curated field photo:
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {CURATED_RELIEF_IMAGES.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setImage(preset.url)}
                    className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
                      image === preset.url
                        ? "border-[#0B6E75] bg-[#E4F2F3] text-[#085459]"
                        : "border-[#DCE4EC] bg-[#F7F9FB] text-[#4A6075] hover:border-[#0B6E75]"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {image && (
              <div className="mt-3 overflow-hidden rounded-lg border border-[#DCE4EC] bg-[#EDF3F7]">
                <img
                  src={image}
                  alt="Preview of campaign image"
                  onError={(event) => {
                    event.currentTarget.src = FALLBACK_IMAGE;
                  }}
                  className="h-44 w-full object-cover"
                />
              </div>
            )}
          </div>

          <div>
            <label
              htmlFor="create-description"
              className="block text-sm font-semibold text-[#0E2235]"
            >
              Description
            </label>
            <textarea
              id="create-description"
              rows={4}
              required
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Describe the contents, household capacity, and regional dispatch destination..."
              className="mt-1.5 w-full rounded-md border border-[#DCE4EC] px-3.5 py-2 text-sm text-[#0E2235]"
            />
          </div>

          {errorMsg && (
            <p className="rounded-md bg-[#FEE2E2] px-3 py-2 text-sm font-medium text-[#991B1B]">
              {errorMsg}
            </p>
          )}

          <div className="flex flex-wrap justify-end gap-3 border-t border-[#EDF3F7] pt-4">
            <button
              type="button"
              onClick={() => navigate("/dashboard/donations")}
              className="min-h-[44px] rounded-md border border-[#DCE4EC] px-5 py-2 text-sm font-semibold text-[#0E2235]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="min-h-[44px] rounded-md bg-[#0B6E75] px-6 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#085459] disabled:opacity-60"
            >
              {isLoading ? "Publishing..." : "Publish Donation Post"}
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}
