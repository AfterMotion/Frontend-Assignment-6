import { useState } from "react";
import { Link } from "react-router-dom";
import { Pencil, PlusCircle, Trash2 } from "lucide-react";
import { ModalDialog } from "../../components/ModalDialog";
import {
  useDeleteDonationMutation,
  useGetDonationsQuery,
  useUpdateDonationMutation
} from "../../redux/api/baseApi";
import { DONATION_CATEGORIES, DonationPost } from "../../types/donation";

/**
 * Dashboard management table for inspecting, editing, deleting, and adding donation posts.
 */
export function DashboardDonationsPage() {
  const { data: donations = [], isLoading } = useGetDonationsQuery();
  const [updateDonation, { isLoading: isUpdating }] = useUpdateDonationMutation();
  const [deleteDonation, { isLoading: isDeleting }] = useDeleteDonationMutation();

  const [editingPost, setEditingPost] = useState<DonationPost | null>(null);
  const [deletingPost, setDeletingPost] = useState<DonationPost | null>(null);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Food");
  const [amount, setAmount] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [formError, setFormError] = useState("");
  const [statusNotice, setStatusNotice] = useState("");

  const openEditModal = (post: DonationPost) => {
    setFormError("");
    setEditingPost(post);
    setTitle(post.title);
    setCategory(post.category);
    setAmount(String(post.amount));
    setImage(post.image);
    setDescription(post.description);
  };

  const handleUpdateSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!editingPost) return;
    setFormError("");

    const numericAmount = Number(amount);
    if (!title.trim() || Number.isNaN(numericAmount) || numericAmount <= 0) {
      setFormError("Please enter a valid title and positive amount.");
      return;
    }

    try {
      await updateDonation({
        id: editingPost._id,
        title: title.trim(),
        category,
        amount: numericAmount,
        image: image.trim(),
        description: description.trim()
      }).unwrap();
      setEditingPost(null);
      setStatusNotice("Donation post updated.");
    } catch (error) {
      const msg =
        (error as { data?: { message?: string } })?.data?.message ||
        "Failed to update donation post.";
      setFormError(msg);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingPost) return;
    try {
      await deleteDonation(deletingPost._id).unwrap();
      setDeletingPost(null);
      setStatusNotice("Donation post deleted.");
    } catch {
      setDeletingPost(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#DCE4EC] bg-white p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-xl font-bold text-[#0E2235]">
            All Donation Posts
          </h2>
          <p className="mt-1 text-sm text-[#4A6075]">
            Edit campaign details or remove completed relief posts from the platform.
          </p>
        </div>

        <Link
          to="/dashboard/create-donation"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#0B6E75] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#085459]"
        >
          <PlusCircle className="h-4 w-4" aria-hidden="true" />
          Add Donation Post
        </Link>
      </div>

      {statusNotice && (
        <div
          role="status"
          className="flex items-center justify-between rounded-lg border border-[#BBDDE0] bg-[#E4F2F3] px-4 py-3 text-sm font-semibold text-[#085459]"
        >
          <span>{statusNotice}</span>
          <button
            type="button"
            onClick={() => setStatusNotice("")}
            className="text-xs underline"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="overflow-hidden rounded-xl border border-[#DCE4EC] bg-white">
        {isLoading ? (
          <div className="p-8 text-sm text-[#4A6075]">
            Loading donation posts...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-[#DCE4EC] bg-[#EDF3F7] text-[#0E2235]">
                <tr>
                  <th className="px-5 py-3.5 font-display font-bold">Title</th>
                  <th className="px-5 py-3.5 font-display font-bold">Category</th>
                  <th className="px-5 py-3.5 font-display font-bold">Amount</th>
                  <th className="px-5 py-3.5 text-right font-display font-bold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF3F7]">
                {donations.map((post) => (
                  <tr key={post._id} className="hover:bg-[#F7F9FB]">
                    <td className="px-5 py-4 font-semibold text-[#0E2235]">
                      {post.title}
                    </td>
                    <td className="px-5 py-4">
                      <span className="inline-flex rounded-md bg-[#E4F2F3] px-2.5 py-1 text-xs font-semibold text-[#085459]">
                        {post.category}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-display font-bold text-[#0B6E75]">
                      ${Number(post.amount).toLocaleString()}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(post)}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#DCE4EC] bg-white px-3 py-1.5 text-xs font-semibold text-[#0E2235] transition-colors hover:border-[#0B6E75] hover:text-[#0B6E75]"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeletingPost(post)}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#FECACA] bg-[#FEF2F2] px-3 py-1.5 text-xs font-semibold text-[#991B1B] transition-colors hover:bg-[#FEE2E2]"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      <ModalDialog
        isOpen={Boolean(editingPost)}
        title="Edit Donation Post"
        onClose={() => setEditingPost(null)}
      >
        <form onSubmit={handleUpdateSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="edit-title"
              className="block text-sm font-semibold text-[#0E2235]"
            >
              Title
            </label>
            <input
              id="edit-title"
              type="text"
              required
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#DCE4EC] px-3.5 py-2 text-sm text-[#0E2235]"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="edit-category"
                className="block text-sm font-semibold text-[#0E2235]"
              >
                Category
              </label>
              <select
                id="edit-category"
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
                htmlFor="edit-amount"
                className="block text-sm font-semibold text-[#0E2235]"
              >
                Amount (USD)
              </label>
              <input
                id="edit-amount"
                type="number"
                min={1}
                required
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#DCE4EC] px-3.5 py-2 text-sm text-[#0E2235]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="edit-image"
              className="block text-sm font-semibold text-[#0E2235]"
            >
              Image URL
            </label>
            <input
              id="edit-image"
              type="url"
              required
              value={image}
              onChange={(event) => setImage(event.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#DCE4EC] px-3.5 py-2 text-sm text-[#0E2235]"
            />
          </div>

          <div>
            <label
              htmlFor="edit-description"
              className="block text-sm font-semibold text-[#0E2235]"
            >
              Description
            </label>
            <textarea
              id="edit-description"
              rows={3}
              required
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              className="mt-1.5 w-full rounded-md border border-[#DCE4EC] px-3.5 py-2 text-sm text-[#0E2235]"
            />
          </div>

          {formError && (
            <p className="rounded-md bg-[#FEE2E2] px-3 py-2 text-sm font-medium text-[#991B1B]">
              {formError}
            </p>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setEditingPost(null)}
              className="min-h-[44px] rounded-md border border-[#DCE4EC] px-4 py-2 text-sm font-semibold text-[#0E2235]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isUpdating}
              className="min-h-[44px] rounded-md bg-[#0B6E75] px-5 py-2 text-sm font-semibold text-white hover:bg-[#085459] disabled:opacity-60"
            >
              {isUpdating ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </ModalDialog>

      {/* Delete Confirmation Modal */}
      <ModalDialog
        isOpen={Boolean(deletingPost)}
        title="Delete Donation Post"
        onClose={() => setDeletingPost(null)}
      >
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-[#4A6075]">
            Are you sure you want to permanently remove{" "}
            <span className="font-semibold text-[#0E2235]">
              {deletingPost?.title}
            </span>
            ? This action cannot be undone.
          </p>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setDeletingPost(null)}
              className="min-h-[44px] rounded-md border border-[#DCE4EC] px-4 py-2 text-sm font-semibold text-[#0E2235]"
            >
              Keep Post
            </button>
            <button
              type="button"
              onClick={handleConfirmDelete}
              disabled={isDeleting}
              className="min-h-[44px] rounded-md bg-[#C62828] px-5 py-2 text-sm font-semibold text-white hover:bg-[#991B1B] disabled:opacity-60"
            >
              {isDeleting ? "Deleting..." : "Confirm Delete"}
            </button>
          </div>
        </div>
      </ModalDialog>
    </div>
  );
}
