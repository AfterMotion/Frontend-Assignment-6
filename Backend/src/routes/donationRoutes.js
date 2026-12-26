import crypto from "node:crypto";
import express from "express";
import { Donation } from "../models/Donation.js";
import { Pledge } from "../models/Pledge.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { readLocalStore, writeLocalStore } from "../utils/localStore.js";

const router = express.Router();

/**
 * Aggregates category totals and recent pledges for the dashboard pie chart.
 */
function buildStats(donations, pledges) {
  const categoryMap = new Map();

  for (const item of donations) {
    const current = categoryMap.get(item.category) || {
      category: item.category,
      totalAmount: 0,
      postCount: 0
    };
    current.totalAmount += Number(item.amount) || 0;
    current.postCount += 1;
    categoryMap.set(item.category, current);
  }

  const byCategory = Array.from(categoryMap.values()).sort(
    (a, b) => b.totalAmount - a.totalAmount
  );
  const totalAmount = donations.reduce(
    (sum, item) => sum + (Number(item.amount) || 0),
    0
  );
  const totalPledged = pledges.reduce(
    (sum, item) => sum + (Number(item.amount) || 0),
    0
  );

  return {
    totalAmount,
    totalPosts: donations.length,
    totalCategories: byCategory.length,
    totalPledged,
    pledgeCount: pledges.length,
    byCategory,
    recentPledges: pledges.slice(-6).reverse()
  };
}

/**
 * GET /api/v1/donations
 * Returns all relief donation posts sorted newest first.
 */
router.get("/", async (req, res) => {
  try {
    let donations = [];
    if (req.app.locals.useMongo) {
      donations = await Donation.find().sort({ createdAt: -1 }).lean();
    } else {
      const store = readLocalStore();
      donations = [...store.donations].reverse();
    }
    return res.json({
      success: true,
      data: donations
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to load donations."
    });
  }
});

/**
 * GET /api/v1/donations/stats
 * Returns aggregated category statistics for the dashboard pie chart.
 */
router.get("/stats", async (req, res) => {
  try {
    let donations = [];
    let pledges = [];
    if (req.app.locals.useMongo) {
      donations = await Donation.find().lean();
      pledges = await Pledge.find().lean();
    } else {
      const store = readLocalStore();
      donations = store.donations;
      pledges = store.pledges;
    }

    return res.json({
      success: true,
      data: buildStats(donations, pledges)
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to load donation statistics."
    });
  }
});

/**
 * GET /api/v1/donations/:id
 * Returns a single relief donation post by id.
 */
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    let donation = null;
    if (req.app.locals.useMongo) {
      donation = await Donation.findById(id).lean();
    } else {
      const store = readLocalStore();
      donation = store.donations.find((item) => String(item._id) === String(id));
    }

    if (!donation) {
      return res.status(404).json({
        success: false,
        message: "Donation post not found."
      });
    }

    return res.json({
      success: true,
      data: donation
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to load donation detail."
    });
  }
});

/**
 * POST /api/v1/donations
 * Creates a new donation post (requires authenticated session).
 */
router.post("/", requireAuth, async (req, res) => {
  try {
    const { title, category, amount, image, description } = req.body;
    if (!title || !category || !amount || !image || !description) {
      return res.status(400).json({
        success: false,
        message: "Image, category, title, amount, and description are all required."
      });
    }

    const numericAmount = Number(amount);
    if (Number.isNaN(numericAmount) || numericAmount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Amount must be a positive number."
      });
    }

    const payload = {
      title: String(title).trim(),
      category: String(category).trim(),
      amount: numericAmount,
      image: String(image).trim(),
      description: String(description).trim(),
      createdBy: req.user.email
    };

    if (req.app.locals.useMongo) {
      const created = await Donation.create(payload);
      return res.status(201).json({
        success: true,
        message: "Donation post created.",
        data: created
      });
    }

    const store = readLocalStore();
    const created = {
      _id: `don-${crypto.randomUUID().slice(0, 8)}`,
      ...payload,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    store.donations.push(created);
    writeLocalStore(store);

    return res.status(201).json({
      success: true,
      message: "Donation post created.",
      data: created
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to create donation post."
    });
  }
});

/**
 * POST /api/v1/donations/:id/pledge
 * Records a user pledge against a donation post and increments campaign total.
 */
router.post("/:id/pledge", requireAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const { amount, note, donorName, donorEmail } = req.body;
    const pledgeAmount = Number(amount);

    if (Number.isNaN(pledgeAmount) || pledgeAmount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid positive donation amount."
      });
    }

    if (req.app.locals.useMongo) {
      const donation = await Donation.findById(id);
      if (!donation) {
        return res.status(404).json({
          success: false,
          message: "Donation post not found."
        });
      }
      donation.amount += pledgeAmount;
      await donation.save();

      const pledge = await Pledge.create({
        donationId: String(donation._id),
        donationTitle: donation.title,
        category: donation.category,
        donorName: donorName || req.user.name,
        donorEmail: donorEmail || req.user.email,
        amount: pledgeAmount,
        note: note ? String(note).trim() : ""
      });

      return res.status(201).json({
        success: true,
        message: "Donation confirmed and recorded.",
        data: { donation, pledge }
      });
    }

    const store = readLocalStore();
    const index = store.donations.findIndex((item) => String(item._id) === String(id));
    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: "Donation post not found."
      });
    }

    store.donations[index].amount += pledgeAmount;
    store.donations[index].updatedAt = new Date().toISOString();

    const pledge = {
      _id: `plg-${crypto.randomUUID().slice(0, 8)}`,
      donationId: String(store.donations[index]._id),
      donationTitle: store.donations[index].title,
      category: store.donations[index].category,
      donorName: donorName || req.user.name,
      donorEmail: donorEmail || req.user.email,
      amount: pledgeAmount,
      note: note ? String(note).trim() : "",
      createdAt: new Date().toISOString()
    };
    store.pledges.push(pledge);
    writeLocalStore(store);

    return res.status(201).json({
      success: true,
      message: "Donation confirmed and recorded.",
      data: {
        donation: store.donations[index],
        pledge
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to confirm donation."
    });
  }
});

/**
 * PATCH /api/v1/donations/:id
 * Updates an existing donation post from the dashboard modal.
 */
router.patch("/:id", requireAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, category, amount, image, description } = req.body;
    const numericAmount = Number(amount);

    if (!title || !category || Number.isNaN(numericAmount) || numericAmount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Valid title, category, and positive amount are required."
      });
    }

    if (req.app.locals.useMongo) {
      const updated = await Donation.findByIdAndUpdate(
        id,
        {
          title: String(title).trim(),
          category: String(category).trim(),
          amount: numericAmount,
          ...(image ? { image: String(image).trim() } : {}),
          ...(description ? { description: String(description).trim() } : {})
        },
        { new: true }
      ).lean();

      if (!updated) {
        return res.status(404).json({
          success: false,
          message: "Donation post not found."
        });
      }

      return res.json({
        success: true,
        message: "Donation post updated.",
        data: updated
      });
    }

    const store = readLocalStore();
    const index = store.donations.findIndex((item) => String(item._id) === String(id));
    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: "Donation post not found."
      });
    }

    store.donations[index] = {
      ...store.donations[index],
      title: String(title).trim(),
      category: String(category).trim(),
      amount: numericAmount,
      image: image ? String(image).trim() : store.donations[index].image,
      description: description
        ? String(description).trim()
        : store.donations[index].description,
      updatedAt: new Date().toISOString()
    };
    writeLocalStore(store);

    return res.json({
      success: true,
      message: "Donation post updated.",
      data: store.donations[index]
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to update donation post."
    });
  }
});

/**
 * DELETE /api/v1/donations/:id
 * Permanently removes a donation post upon user confirmation.
 */
router.delete("/:id", requireAuth, async (req, res) => {
  try {
    const { id } = req.params;

    if (req.app.locals.useMongo) {
      const deleted = await Donation.findByIdAndDelete(id).lean();
      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: "Donation post not found."
        });
      }
      return res.json({
        success: true,
        message: "Donation post deleted.",
        data: deleted
      });
    }

    const store = readLocalStore();
    const index = store.donations.findIndex((item) => String(item._id) === String(id));
    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: "Donation post not found."
      });
    }

    const [deleted] = store.donations.splice(index, 1);
    writeLocalStore(store);

    return res.json({
      success: true,
      message: "Donation post deleted.",
      data: deleted
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to delete donation post."
    });
  }
});

export default router;
