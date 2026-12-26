import { FetchArgs } from "@reduxjs/toolkit/query";
import { FALLBACK_DONATIONS } from "../../data/staticContent";
import { DonationPost, DonationStats, PledgeRecord } from "../../types/donation";

const FALLBACK_KEY = "harboraid_fallback_db_v1";

interface FallbackStore {
  donations: DonationPost[];
  pledges: PledgeRecord[];
  users: Array<{ id: string; name: string; email: string; password: string }>;
}

function readFallbackStore(): FallbackStore {
  try {
    const raw = localStorage.getItem(FALLBACK_KEY);
    if (raw) {
      return JSON.parse(raw) as FallbackStore;
    }
  } catch {
    // Fall back to fresh seed snapshot.
  }

  const initial: FallbackStore = {
    donations: [...FALLBACK_DONATIONS],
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
      }
    ],
    users: [
      {
        id: "usr-demo-01",
        name: "Nadia Rahman",
        email: "demo@harboraid.org",
        password: "HarborAid2026!"
      }
    ]
  };
  localStorage.setItem(FALLBACK_KEY, JSON.stringify(initial));
  return initial;
}

function writeFallbackStore(store: FallbackStore) {
  localStorage.setItem(FALLBACK_KEY, JSON.stringify(store));
}

function computeStats(store: FallbackStore): DonationStats {
  const categoryMap = new Map<string, { category: string; totalAmount: number; postCount: number }>();
  for (const item of store.donations) {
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
  return {
    totalAmount: store.donations.reduce((s, i) => s + Number(i.amount || 0), 0),
    totalPosts: store.donations.length,
    totalCategories: byCategory.length,
    totalPledged: store.pledges.reduce((s, i) => s + Number(i.amount || 0), 0),
    pledgeCount: store.pledges.length,
    byCategory,
    recentPledges: store.pledges.slice(-6).reverse()
  };
}

/**
 * Handles requests locally via localStorage when the Express API server is unreachable,
 * ensuring the UI remains fully interactive for demo previews.
 */
export function handleOfflineFallback(args: string | FetchArgs) {
  const req = typeof args === "string" ? { url: args, method: "GET" } : args;
  const method = (req.method || "GET").toUpperCase();
  const url = req.url;
  const body = (req.body || {}) as Record<string, unknown>;
  const store = readFallbackStore();

  if (url === "/auth/login" && method === "POST") {
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const user = store.users.find((u) => u.email === email && u.password === password);
    if (!user) {
      return { error: { status: 401, data: { message: "Invalid email or password." } } };
    }
    return {
      data: {
        success: true,
        message: "Signed in successfully.",
        data: {
          token: `local-demo-token-${user.id}`,
          user: { id: user.id, name: user.name, email: user.email }
        }
      }
    };
  }

  if (url === "/auth/register" && method === "POST") {
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    if (store.users.some((u) => u.email === email)) {
      return { error: { status: 409, data: { message: "An account with this email already exists." } } };
    }
    const created = { id: `usr-${Date.now()}`, name, email, password };
    store.users.push(created);
    writeFallbackStore(store);
    return {
      data: {
        success: true,
        message: "Account registered successfully.",
        data: {
          token: `local-demo-token-${created.id}`,
          user: { id: created.id, name: created.name, email: created.email }
        }
      }
    };
  }

  if (url === "/donations" && method === "GET") {
    return { data: { success: true, data: [...store.donations].reverse() } };
  }

  if (url === "/donations/stats" && method === "GET") {
    return { data: { success: true, data: computeStats(store) } };
  }

  if (url.startsWith("/donations/") && method === "GET") {
    const id = url.replace("/donations/", "");
    const found = store.donations.find((d) => d._id === id);
    if (!found) {
      return { error: { status: 404, data: { message: "Donation post not found." } } };
    }
    return { data: { success: true, data: found } };
  }

  if (url === "/donations" && method === "POST") {
    const created: DonationPost = {
      _id: `don-${Date.now()}`,
      title: String(body.title || ""),
      category: String(body.category || "Food"),
      amount: Number(body.amount || 0),
      image: String(body.image || ""),
      description: String(body.description || ""),
      createdAt: new Date().toISOString()
    };
    store.donations.push(created);
    writeFallbackStore(store);
    return { data: { success: true, message: "Donation post created.", data: created } };
  }

  if (url.endsWith("/pledge") && method === "POST") {
    const id = url.replace("/donations/", "").replace("/pledge", "");
    const idx = store.donations.findIndex((d) => d._id === id);
    if (idx === -1) {
      return { error: { status: 404, data: { message: "Donation post not found." } } };
    }
    const pledgeAmount = Number(body.amount || 0);
    store.donations[idx].amount += pledgeAmount;
    const pledge: PledgeRecord = {
      _id: `plg-${Date.now()}`,
      donationId: id,
      donationTitle: store.donations[idx].title,
      category: store.donations[idx].category,
      donorName: String(body.donorName || "Donor"),
      donorEmail: String(body.donorEmail || ""),
      amount: pledgeAmount,
      note: String(body.note || ""),
      createdAt: new Date().toISOString()
    };
    store.pledges.push(pledge);
    writeFallbackStore(store);
    return {
      data: {
        success: true,
        message: "Donation confirmed and recorded.",
        data: { donation: store.donations[idx], pledge }
      }
    };
  }

  if (url.startsWith("/donations/") && method === "PATCH") {
    const id = url.replace("/donations/", "");
    const idx = store.donations.findIndex((d) => d._id === id);
    if (idx === -1) {
      return { error: { status: 404, data: { message: "Donation post not found." } } };
    }
    store.donations[idx] = {
      ...store.donations[idx],
      title: String(body.title || store.donations[idx].title),
      category: String(body.category || store.donations[idx].category),
      amount: Number(body.amount || store.donations[idx].amount),
      image: body.image ? String(body.image) : store.donations[idx].image,
      description: body.description
        ? String(body.description)
        : store.donations[idx].description,
      updatedAt: new Date().toISOString()
    };
    writeFallbackStore(store);
    return { data: { success: true, message: "Donation post updated.", data: store.donations[idx] } };
  }

  if (url.startsWith("/donations/") && method === "DELETE") {
    const id = url.replace("/donations/", "");
    const idx = store.donations.findIndex((d) => d._id === id);
    if (idx === -1) {
      return { error: { status: 404, data: { message: "Donation post not found." } } };
    }
    const [removed] = store.donations.splice(idx, 1);
    writeFallbackStore(store);
    return { data: { success: true, message: "Donation post deleted.", data: removed } };
  }

  return { error: { status: 404, data: { message: "Endpoint not available." } } };
}
