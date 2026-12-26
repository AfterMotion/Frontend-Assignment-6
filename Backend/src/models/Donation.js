import mongoose from "mongoose";

/**
 * Donation post schema representing an active relief campaign item.
 */
const donationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    category: {
      type: String,
      required: true,
      trim: true
    },
    amount: {
      type: Number,
      required: true,
      min: 1
    },
    image: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true,
      trim: true
    },
    createdBy: {
      type: String,
      default: "coordinator"
    }
  },
  { timestamps: true }
);

export const Donation = mongoose.model("Donation", donationSchema);
