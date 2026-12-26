import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import authRoutes from "./routes/authRoutes.js";
import donationRoutes from "./routes/donationRoutes.js";
import { User } from "./models/User.js";
import { Donation } from "./models/Donation.js";
import { Pledge } from "./models/Pledge.js";
import { SEED_DONATIONS } from "./data/seedDonations.js";
import { readLocalStore } from "./utils/localStore.js";

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(
  cors({
    origin: process.env.CLIENT_URL ? process.env.CLIENT_URL.split(",") : "*",
    credentials: true
  })
);
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    success: true,
    service: "HarborAid Post-Disaster Relief API",
    storage: app.locals.useMongo ? "mongodb" : "local-json"
  });
});

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/donations", donationRoutes);

/**
 * Seeds MongoDB once on startup if collections are empty.
 */
async function seedMongoIfEmpty() {
  const donationCount = await Donation.countDocuments();
  if (donationCount === 0) {
    await Donation.insertMany(
      SEED_DONATIONS.map(({ _id, ...rest }) => rest)
    );
  }

  const userCount = await User.countDocuments();
  if (userCount === 0) {
    const hashedPassword = await bcrypt.hash("HarborAid2026!", 10);
    await User.create({
      name: "Nadia Rahman",
      email: "demo@harboraid.org",
      password: hashedPassword
    });
  }

  const pledgeCount = await Pledge.countDocuments();
  if (pledgeCount === 0) {
    const firstDonation = await Donation.findOne();
    if (firstDonation) {
      await Pledge.create({
        donationId: String(firstDonation._id),
        donationTitle: firstDonation.title,
        category: firstDonation.category,
        donorName: "Nadia Rahman",
        donorEmail: "demo@harboraid.org",
        amount: 250,
        note: "Initial relief dispatch commitment"
      });
    }
  }
}

async function startServer() {
  const mongoUri = process.env.MONGODB_URI?.trim();
  if (mongoUri) {
    try {
      await mongoose.connect(mongoUri);
      app.locals.useMongo = true;
      await seedMongoIfEmpty();
      console.log("Connected to MongoDB and verified initial seed data.");
    } catch (error) {
      console.warn("MongoDB connection failed, falling back to local JSON store:", error.message);
      app.locals.useMongo = false;
      readLocalStore();
    }
  } else {
    app.locals.useMongo = false;
    readLocalStore();
    console.log("MONGODB_URI not set. Using local JSON store in ./data/store.json.");
  }

  app.listen(PORT, () => {
    console.log(`HarborAid server listening on http://localhost:${PORT}`);
  });
}

startServer();
