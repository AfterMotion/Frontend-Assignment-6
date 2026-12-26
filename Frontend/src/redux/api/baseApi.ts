import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError
} from "@reduxjs/toolkit/query/react";
import type { RootState } from "../store";
import { handleOfflineFallback } from "./localFallback";
import {
  AuthResponse,
  CreateDonationPayload,
  DonationPost,
  DonationStats,
  PledgePayload,
  UpdateDonationPayload
} from "../../types/donation";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api/v1";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: API_BASE_URL,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.token;
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  }
});

/**
 * Uses the Express + MongoDB API first, and falls back seamlessly only on network failure.
 */
const baseQueryWithFallback: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const result = await rawBaseQuery(args, api, extraOptions);
  if (result.error && result.error.status === "FETCH_ERROR") {
    const fallback = handleOfflineFallback(args);
    if ("error" in fallback) {
      return { error: fallback.error as FetchBaseQueryError };
    }
    return { data: fallback.data };
  }
  return result;
};

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: baseQueryWithFallback,
  tagTypes: ["Donations", "Donation", "Stats"],
  endpoints: (builder) => ({
    registerUser: builder.mutation<
      AuthResponse,
      { name: string; email: string; password: string }
    >({
      query: (body) => ({
        url: "/auth/register",
        method: "POST",
        body
      })
    }),
    loginUser: builder.mutation<
      AuthResponse,
      { email: string; password: string }
    >({
      query: (body) => ({
        url: "/auth/login",
        method: "POST",
        body
      })
    }),
    getDonations: builder.query<DonationPost[], void>({
      query: () => "/donations",
      transformResponse: (response: { data: DonationPost[] }) => response.data,
      providesTags: ["Donations"]
    }),
    getDonationById: builder.query<DonationPost, string>({
      query: (id) => `/donations/${id}`,
      transformResponse: (response: { data: DonationPost }) => response.data,
      providesTags: (_result, _error, id) => [{ type: "Donation", id }]
    }),
    getDonationStats: builder.query<DonationStats, void>({
      query: () => "/donations/stats",
      transformResponse: (response: { data: DonationStats }) => response.data,
      providesTags: ["Stats"]
    }),
    createDonation: builder.mutation<DonationPost, CreateDonationPayload>({
      query: (body) => ({
        url: "/donations",
        method: "POST",
        body
      }),
      transformResponse: (response: { data: DonationPost }) => response.data,
      invalidatesTags: ["Donations", "Stats"]
    }),
    updateDonation: builder.mutation<DonationPost, UpdateDonationPayload>({
      query: ({ id, ...body }) => ({
        url: `/donations/${id}`,
        method: "PATCH",
        body
      }),
      transformResponse: (response: { data: DonationPost }) => response.data,
      invalidatesTags: (_result, _error, { id }) => [
        "Donations",
        "Stats",
        { type: "Donation", id }
      ]
    }),
    deleteDonation: builder.mutation<DonationPost, string>({
      query: (id) => ({
        url: `/donations/${id}`,
        method: "DELETE"
      }),
      transformResponse: (response: { data: DonationPost }) => response.data,
      invalidatesTags: ["Donations", "Stats"]
    }),
    pledgeDonation: builder.mutation<
      { donation: DonationPost },
      PledgePayload
    >({
      query: ({ donationId, ...body }) => ({
        url: `/donations/${donationId}/pledge`,
        method: "POST",
        body
      }),
      transformResponse: (response: { data: { donation: DonationPost } }) =>
        response.data,
      invalidatesTags: (_result, _error, { donationId }) => [
        "Donations",
        "Stats",
        { type: "Donation", id: donationId }
      ]
    })
  })
});

export const {
  useRegisterUserMutation,
  useLoginUserMutation,
  useGetDonationsQuery,
  useGetDonationByIdQuery,
  useGetDonationStatsQuery,
  useCreateDonationMutation,
  useUpdateDonationMutation,
  useDeleteDonationMutation,
  usePledgeDonationMutation
} = baseApi;
