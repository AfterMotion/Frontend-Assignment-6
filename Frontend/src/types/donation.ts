export type DonationCategory =
  | "Food"
  | "Shelter"
  | "Clothing"
  | "Medical"
  | "Clean Water"
  | "Hygiene";

export const DONATION_CATEGORIES: DonationCategory[] = [
  "Food",
  "Shelter",
  "Clothing",
  "Medical",
  "Clean Water",
  "Hygiene"
];

export interface DonationPost {
  _id: string;
  title: string;
  category: DonationCategory | string;
  amount: number;
  image: string;
  description: string;
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface PledgeRecord {
  _id: string;
  donationId: string;
  donationTitle: string;
  category: string;
  donorName: string;
  donorEmail: string;
  amount: number;
  note?: string;
  createdAt: string;
}

export interface CategoryStat {
  category: string;
  totalAmount: number;
  postCount: number;
}

export interface DonationStats {
  totalAmount: number;
  totalPosts: number;
  totalCategories: number;
  totalPledged: number;
  pledgeCount: number;
  byCategory: CategoryStat[];
  recentPledges: PledgeRecord[];
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    user: AuthUser;
  };
}

export interface CreateDonationPayload {
  title: string;
  category: string;
  amount: number;
  image: string;
  description: string;
}

export interface UpdateDonationPayload {
  id: string;
  title: string;
  category: string;
  amount: number;
  image?: string;
  description?: string;
}

export interface PledgePayload {
  donationId: string;
  amount: number;
  donorName: string;
  donorEmail: string;
  note?: string;
}
