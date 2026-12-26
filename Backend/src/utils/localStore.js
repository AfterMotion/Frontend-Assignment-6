import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import bcrypt from "bcryptjs";
import { SEED_DONATIONS } from "../data/seedDonations.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, "../../data");
const DATA_FILE = path.join(DATA_DIR, "store.json");

/**
 * Ensures the local JSON data file exists and is initialized with seed records.
 * Used automatically when MONGODB_URI is not configured for local development.
 */
function ensureLocalStore() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    const demoPasswordHash = bcrypt.hashSync("HarborAid2026!", 10);
    const initialData = {
      users: [
        {
          _id: "usr-demo-01",
          name: "Nadia Rahman",
          email: "demo@harboraid.org",
          password: demoPasswordHash,
          createdAt: new Date().toISOString()
        }
      ],
      donations: SEED_DONATIONS.map((item) => ({
        ...item,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      })),
      pledges: [
        {
          _id: "plg-001",
          donationId: "don-001",
          donationTitle: "Emergency Dry Ration Packs for Coastal Flood Families",
          category: "Food",
          donorName: "Nadia Rahman",
          donorEmail: "demo@harboraid.org",
          amount: 250,
          note: "Priority coastal boat dispatch",
          createdAt: new Date().toISOString()
        },
        {
          _id: "plg-002",
          donationId: "don-003",
          donationTitle: "Trauma First Aid and Field Triage Medical Kits",
          category: "Medical",
          donorName: "Tariq Hossain",
          donorEmail: "tariq@example.org",
          amount: 400,
          note: "Mobile clinic support",
          createdAt: new Date().toISOString()
        }
      ]
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2), "utf8");
  }
}

export function readLocalStore() {
  ensureLocalStore();
  const raw = fs.readFileSync(DATA_FILE, "utf8");
  return JSON.parse(raw);
}

export function writeLocalStore(data) {
  ensureLocalStore();
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf8");
}
