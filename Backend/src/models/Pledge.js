import mongoose from "mongoose";

/**
 * Pledge schema recording individual donor contributions against relief posts.
 */
const pledgeSchema = new mongoose.Schema(
  {
    donationId: {
      type: String,
      required: true
    },
    donationTitle: {
      type: String,
      required: true
    },
    category: {
      type: String,
      required: true
    },
    donorName: {
      type: String,
      required: true
    },
    donorEmail: {
      type: String,
      required: true
    },
    amount: {
      type: Number,
      required: true,
      min: 1
    },
    note: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

export const Pledge = mongoose.model("Pledge", pledgeSchema);
