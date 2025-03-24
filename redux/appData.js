import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { clearUserInfo, setUserInfo } from "./slices/userSlice";

import { base_url } from "@/lib/constants";

import {
  getCookie,
  setCookie,
  scheduleAccessTokenRefresh,
} from "@/lib/session";
import {
  clearLastRefreshTime,
  setLastRefreshTime,
} from "./slices/refreshIntervalSlice";

const baseQuery = fetchBaseQuery({
  baseUrl: base_url,

  prepareHeaders: (headers) => {
    const access_token = getCookie("access_token");

    if (access_token && access_token !== "undefined") {
      headers.set("Authorization", `Bearer ${access_token}`);
    }

    return headers;
  },

  // async responseHandler(args, api, extraOptions) {
  //   const result = await baseQuery(args, api, extraOptions);

  //   if (result?.error?.status === 401) {
  //     const refresh_token = getCookie("refresh_token");

  //     if (refresh_token) {
  //       const refreshResult = await api.dispatch(
  //         api.endpoints.tokenRefresh.initiate({ refresh_token: refresh_token })
  //       );

  //       if (refreshResult?.data) {
  //         setCookie("access_token", refreshResult?.data?.access, 15);

  //         return await baseQuery(args, api, extraOptions);
  //       }
  //     }
  //   }

  //   return result;
  // },
});

export const api = createApi({
  reducerPath: "api",

  baseQuery,

  tagTypes: [
    "User",
    "Country",
    "ChatRooms",
    "Contracts",
    "Cargo",
    "Milestones",
    "Documents",
    "Tickets",
    "BillingTransactions",
    "Banks",
    "Cards",
  ],

  endpoints: (builder) => ({
    register: builder.mutation({
      query: (credentials) => ({
        url: "/user/auth/register/",

        method: "POST",

        body: credentials,

        headers: { "Content-Type": "application/json" },
      }),

      onQueryStarted: async (arg, { queryFulfilled }) => {
        try {
          await queryFulfilled;
        } catch (err) {
          console.error("Register failed:", err);
        }
      },
    }),

    verifyEmail: builder.mutation({
      query: (credentials) => ({
        url: "/user/auth/verify/",

        method: "POST",

        body: credentials,

        headers: { "Content-Type": "application/json" },
      }),

      onQueryStarted: async (arg, { queryFulfilled }) => {
        try {
          await queryFulfilled;
        } catch (err) {
          console.error("Register failed:", err);
        }
      },
    }),

    resetPassword: builder.mutation({
      query: ({uuid, token, credentials}) => ({
        url: `/user/auth/reset-password/${uuid}/${token}/`,

        method: "POST",

        body: credentials,

        headers: { "Content-Type": "application/json" },
      }),

      onQueryStarted: async (arg, { queryFulfilled }) => {
        try {
          await queryFulfilled;
        } catch (err) {
          console.error("Register failed:", err);
        }
      },
    }),

    changePassword: builder.mutation({
      query: (credentials) => ({
        url: "/user/auth/change-password/",

        method: "POST",

        body: credentials,

        headers: { "Content-Type": "application/json" },
      }),

      onQueryStarted: async (arg, { queryFulfilled }) => {
        try {
          await queryFulfilled;
        } catch (err) {
          console.error("Register failed:", err);
        }
      },
    }),

    forgetPassword: builder.mutation({
      query: (credentials) => ({
        url: "/user/auth/forgot-password/",

        method: "POST",

        body: credentials,

        headers: { "Content-Type": "application/json" },
      }),

      onQueryStarted: async (arg, { queryFulfilled }) => {
        try {
          await queryFulfilled;
        } catch (err) {
          console.error("Register failed:", err);
        }
      },
    }),

    updateProfile: builder.mutation({
      query: (credentials) => ({
        url: "/user/me/update/",

        method: "PATCH",

        body: credentials,

        headers: { "Content-Type": "application/json" },
      }),

      onQueryStarted: async (arg, { dispatch, queryFulfilled }) => {
        try {
          await queryFulfilled;
          await dispatch(api.endpoints.getUser.initiate());
        } catch (err) {
          console.error("Register failed:", err);
        }
      },
    }),

    getUser: builder.query({
      query: () => "/user/me/",
      providesTags: ["User"],
      headers: { "Content-Type": "application/json" },
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          const result = await queryFulfilled;
          // console.log("getUser response:", result);
          dispatch(setUserInfo(result?.data?.data));
          document.cookie = `user=${JSON.stringify(
            result?.data?.data
          )}; path=/; max-age=604800`;
        } catch (err) {
          console.error("getUser query failed:", err);
        }
      },
    }),
    logout: builder.mutation({
      query: (credentials) => ({
        url: "/user/auth/logout/",

        method: "POST",

        body: credentials,

        headers: { "Content-Type": "application/json" },
      }),

      onQueryStarted: async (arg, { dispatch, queryFulfilled }) => {
        try {
          await queryFulfilled;

          document.cookie =
            "access_token=; max-age=0; path=/; Secure; SameSite=Strict";

          document.cookie =
            "refresh_token=; max-age=0; path=/; Secure; SameSite=Strict";
          document.cookie = "user=; max-age=0; path=/; Secure; SameSite=Strict";
          dispatch(clearUserInfo());
          dispatch(clearLastRefreshTime());

          window.location.href = "/login";
        } catch (err) {
          console.error("logout failed:", err);
        }
      },
    }),

    tokenRefresh: builder.mutation({
      query: (credentials) => ({
        url: "/user/auth/token/refresh/",

        method: "POST",

        body: credentials,

        headers: { "Content-Type": "application/json" },
      }),

      onQueryStarted: async (arg, { queryFulfilled }) => {
        try {
          const r = await queryFulfilled;
          console.log(r);
        } catch (err) {
          console.error("Register failed:", err);
        }
      },
    }),

    login: builder.mutation({
      query: (credentials) => ({
        url: "/user/auth/login/",
        method: "POST",
        body: credentials,
        headers: { "Content-Type": "application/json" },
      }),
      onQueryStarted: async (arg, { dispatch, queryFulfilled }) => {
        try {
          const result = await queryFulfilled;
          // console.log(result);
          // Save tokens in cookies
          setCookie("access_token", result?.data?.data?.access_token, 15 * 60);
          setCookie(
            "refresh_token",
            result?.data?.data?.refresh_token,
            7 * 24 * 60 * 60
          );

          dispatch(setLastRefreshTime(Date.now()));

          // ✅ Start the token refresh process
          scheduleAccessTokenRefresh(api, dispatch, Date.now());
          // Trigger the getUser query
          await dispatch(api.endpoints.getUser.initiate());
        } catch (err) {
          console.error("Login failed:", err);
        }
      },
      invalidatesTags: ["User"],
    }),
    submitKyc: builder.mutation({
      query: (credentials) => {
        const formData = new FormData();

        // Append text fields
        formData.append("back_document", credentials.back_document);
        formData.append("front_document", credentials.front_document);
        formData.append("country", credentials.country);
        formData.append("document_type", credentials.document_type);
        formData.append("face_capture", credentials.face_capture);
        formData.append("user", credentials.user);

        return {
          url: "/user/kyc/submit/",

          method: "POST",

          body: formData,

          // headers: { "Content-Type": "application/json" },
        };
      },

      onQueryStarted: async (arg, { queryFulfilled }) => {
        try {
          const r = await queryFulfilled;
          // console.log("kyc", r);
        } catch (err) {
          console.error("Register failed:", err);
        }
      },
      invalidatesTags: ["User"],
    }),
    createChatRoom: builder.mutation({
      query: (credentials) => ({
        url: "/communication/chatroom/create/",

        method: "POST",

        body: credentials,

        headers: { "Content-Type": "application/json" },
      }),

      onQueryStarted: async (arg, { queryFulfilled }) => {
        try {
          await queryFulfilled;
          // console.log("kyc", r);
        } catch (err) {
          console.error("Register failed:", err);
        }
      },
    }),
    getCountries: builder.query({
      query: () => "/cargo_admin/countries/",
      providesTags: ["Country"],
      headers: { "Content-Type": "application/json" },
    }),
    getPendingTask: builder.query({
      query: () => "/cargo_admin/tasks/pending/",
      // providesTags: ["Country"],
      headers: { "Content-Type": "application/json" },
    }),

    getContract: builder.query({
      query: () => "/contract/all/",
      // providesTags: ["Contract"],
      headers: { "Content-Type": "application/json" },
    }),

    getContractTemplates: builder.query({
      query: () => "/contract/templates/",
      // providesTags: ["Contract"],
      headers: { "Content-Type": "application/json" },
    }),

    getContractTerms: builder.query({
      query: () => "/contract/terms/",
      // providesTags: ["Contract"],
      headers: { "Content-Type": "application/json" },
    }),

    createContract: builder.mutation({
      query: (credentials = {}) => ({
        url: "/contract/",

        method: "POST",

        body: credentials,

        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }),

      onQueryStarted: async (arg, { queryFulfilled }) => {
        try {
          await queryFulfilled;
          // console.log("kyc", r);
        } catch (err) {
          console.error("Register failed:", err);
        }
      },
    }),
    getAllContracts: builder.query({
      query: () => "/contract/",
      providesTags: ["Contracts"],

      headers: { "Content-Type": "application/json" },
    }),

    updateContract: builder.mutation({
      query: ({ credentials, uid }) => ({
        url: `/contract/${uid}/`,

        method: "PATCH",

        body: credentials,

        headers: { "Content-Type": "application/json" },
      }),

      onQueryStarted: async (arg, { queryFulfilled }) => {
        try {
          await queryFulfilled;
          // console.log("kyc", r);
        } catch (err) {
          console.error("Register failed:", err);
        }
      },
    }),
    deleteContract: builder.mutation({
      query: ({ uid }) => ({
        url: `/contract/${uid}/`,

        method: "DELETE",

        // body: credentials,

        headers: { "Content-Type": "application/json" },
      }),

      onQueryStarted: async (arg, { queryFulfilled }) => {
        try {
          await queryFulfilled;
          // console.log("kyc", r);
        } catch (err) {
          console.error("Register failed:", err);
        }
      },
      invalidatesTags: ["Contracts"],
    }),
    getChatRooms: builder.query({
      query: () => "/communication/chatrooms/",
      providesTags: ["ChatRooms"],
      headers: { "Content-Type": "application/json" },
    }),
    getChatMessages: builder.query({
      query: (room_name) => `/communication/chatroom/messages/${room_name}/`,
      headers: { "Content-Type": "application/json" },
    }),
    getChatLinks: builder.query({
      query: (room_name) => `/communication/chatroom/${room_name}/links/`,
      headers: { "Content-Type": "application/json" },
    }),
    getChatSearch: builder.query({
      query: (room_name, search) => `/communication/chatroom/messages/${room_name}/search/?query=${search}`,
      headers: { "Content-Type": "application/json" },
    }),
    getChatNotepad: builder.query({
      query: (room_name) => `/communication/chatroom/${room_name}/notepad/`,
      headers: { "Content-Type": "application/json" },
    }),
    createChatNotepad: builder.mutation({
      query: ({credentials, room_name}) => ({
        url: `/communication/chatroom/${room_name}/notepad/`,

        method: "POST",

        body: credentials,

        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }),

      onQueryStarted: async (arg, { queryFulfilled }) => {
        try {
          await queryFulfilled;
          // console.log("kyc", r);
        } catch (err) {
          console.error("Register failed:", err);
        }
      },
    }),
    getUserByEmail: builder.query({
      query: (credentials) => ({
        url: `/user/check/`,

        method: "GET",

        body: credentials,

        headers: { "Content-Type": "application/json" },
      }),
    }),

    userDetailsByEmail: builder.mutation({
      query: (credentials) => ({
        url: `/user/check/?email=${credentials.email}`,
        method: "GET",
        // body: credentials,

        headers: { "Content-Type": "application/json" },
      }),

      onQueryStarted: async (arg, { queryFulfilled }) => {
        try {
          await queryFulfilled;
          // console.log("kyc", r);
        } catch (err) {
          console.error("Register failed:", err);
        }
      },
    }),
    uploadSignedDoc: builder.mutation({
      query: ({ uid, document }) => {
        const formData = new FormData();
        formData.append("document", document);
        return {
          url: `/contract/${uid}/upload-signed-document/`,
          method: "POST",
          body: formData,
        };
      },

      onQueryStarted: async (arg, { queryFulfilled }) => {
        try {
          await queryFulfilled;
          // console.log("kyc", r);
        } catch (err) {
          console.error("Register failed:", err);
        }
      },
      invalidatesTags: ["Contracts"],
    }),

    createMilestone: builder.mutation({
      query: ({ credentials, contract_uid }) => ({
        url: `/contract/${contract_uid}/milestones/`,
        method: "POST",
        body: credentials,

        headers: { "Content-Type": "application/json" },
      }),

      onQueryStarted: async (arg, { queryFulfilled }) => {
        try {
          await queryFulfilled;
          // console.log("kyc", r);
        } catch (err) {
          console.error("Register failed:", err);
        }
      },
    }),
    createCargoDoc: builder.mutation({
      query: ({ credentials, id }) => {
        const formData = new FormData();
        formData.append("file", credentials.file);
        return {
          url: `/cargo/${id}/documents/`,
          method: "POST",
          body: formData,
        };
      },

      onQueryStarted: async (arg, { queryFulfilled }) => {
        try {
          await queryFulfilled;
          // console.log("kyc", r);
        } catch (err) {
          console.error("Register failed:", err);
        }
      },
      invalidatesTags: ["Documents"],
    }),

    getCargoDoc: builder.query({
      query: ({ id }) => `/cargo/${id}/documents/`,
      // query: (contract_uid) => `/contract/7AYBOM/milestones/`,
      providesTags: ["Documents"],
      headers: { "Content-Type": "application/json" },
    }),

    getMilestones: builder.query({
      query: ({ contract_uid }) => `/contract/${contract_uid}/milestones/`,
      // query: (contract_uid) => `/contract/7AYBOM/milestones/`,
      providesTags: ["Milestones"],
      headers: { "Content-Type": "application/json" },
    }),
    getTimelines: builder.query({
      query: ({ contract_uid }) => `/contract/${contract_uid}/timelines/`,
      // query: (contract_uid) => `/contract/7AYBOM/milestones/`,
      // providesTags: ["Milestones"],
      headers: { "Content-Type": "application/json" },
    }),
    updateMilestone: builder.mutation({
      query: ({ credentials, id, contract_uid }) => ({
        url: `/contract/${contract_uid}/milestones/${id}/`,

        method: "PATCH",

        body: credentials,

        headers: { "Content-Type": "application/json" },
      }),

      onQueryStarted: async (arg, { queryFulfilled }) => {
        try {
          await queryFulfilled;
          // console.log("kyc", r);
        } catch (err) {
          console.error("Register failed:", err);
        }
      },
      invalidatesTags: ["Milestones"],
    }),
    getContractDetails: builder.query({
      query: (uid) => `/contract/${uid}/detail/`,
      headers: { "Content-Type": "application/json" },
    }),
    getAllCargo: builder.query({
      query: (uid) => `/cargo/`,
      headers: { "Content-Type": "application/json" },
    }),
    getCargoDetails: builder.query({
      query: (id) => `/cargo/${id}/`,
      providesTags: ["Cargo"],
      headers: { "Content-Type": "application/json" },
    }),
    updateCargo: builder.mutation({
      query: ({ credentials, id }) => ({
        url: `/cargo/${id}/`,

        method: "PUT",

        body: credentials,

        headers: { "Content-Type": "application/json" },
      }),

      onQueryStarted: async (arg, { queryFulfilled }) => {
        try {
          await queryFulfilled;
          // console.log("kyc", r);
        } catch (err) {
          console.error("Register failed:", err);
        }
      },
      invalidatesTags: ["Cargo"],
    }),

    getDashStats: builder.query({
      query: () => `/cargo_admin/dashboard/`,
      headers: { "Content-Type": "application/json" },
    }),
    getNotification: builder.query({
      query: () => `/cargo_admin/notifications/`,
      headers: { "Content-Type": "application/json" },
    }),
    getNews: builder.query({
      query: () => `/cargo_admin/news/`,
      headers: { "Content-Type": "application/json" },
    }),
    getTicket: builder.query({
      query: () => `/ticket/`,
      providesTags: ["Tickets"],
      headers: { "Content-Type": "application/json" },
    }),
    getTicketStats: builder.query({
      query: () => "/ticket/ticket-stats/",
      providesTags: ["Tickets"],
      headers: { "Content-Type": "application/json" },
    }),
    getTicketTask: builder.query({
      query: (id) => `/ticket/${id}/tasks/`,
      providesTags: ["Tickets"],
      headers: { "Content-Type": "application/json" },
    }),
    updateTaskStatus: builder.mutation({
      query: ({ id, taskId, isCompleted }) => ({
        url: `/ticket/${id}/tasks/${taskId}/`,
        method: "PATCH",
        body: { is_completed: isCompleted },
      }),
      invalidatesTags: ["Tickets"],
    }),
    createTicketTask: builder.mutation({
      query: ({credentials, id}) => ({
        url: `/ticket/${id}/tasks/`,

        method: "POST",

        body: credentials,

        headers: { "Content-Type": "application/json" },
      }),

      onQueryStarted: async (arg, { queryFulfilled }) => {
        try {
          await queryFulfilled;
        } catch (err) {
          console.error("Register failed:", err);
        }
      },
    }),
    createTicket: builder.mutation({
      query: (credentials) => {
        const formData = new FormData();

        // Append text fields
        formData.append("name", credentials.name);
        formData.append("priority_level", credentials.priority_level);
        formData.append("ticket_type", credentials.ticket_type);
        formData.append("description", credentials.description);

        // Append the file (documents)
        if (credentials.documents) {
          formData.append("documents", credentials.documents);
        }

        // Handle conditional `groupage_data`
        if (credentials.ticket_type === "GROUPAGE" && credentials.groupage) {
          Object.entries(credentials.groupage).forEach(([key, value]) => {
            formData.append(`groupage[${key}]`, value);
          });
        }

        return {
          url: `/ticket/`,
          method: "POST",
          body: formData,
        };
      },

      onQueryStarted: async (arg, { queryFulfilled }) => {
        try {
          await queryFulfilled;
        } catch (err) {
          console.error("Ticket creation failed:", err);
        }
      },
      invalidatesTags: ["Tickets"],
    }),
    getTicketLocations: builder.query({
      query: () => `/ticket/locations/`,
      // providesTags: ["Tickets"],
      headers: { "Content-Type": "application/json" },
    }),
    getTicketCarriers: builder.query({
      query: () => `/ticket/carriers/`,
      providesTags: ["Tickets"],
      headers: { "Content-Type": "application/json" },
    }),
    getTicketActivityLog: builder.query({
      query: (id) => `/ticket/${id}/activity-logs/`,
      providesTags: ["Tickets"],
      headers: { "Content-Type": "application/json" },
    }),
    getSkipperRooms: builder.query({
      query: () => "/skipper/chatrooms/",
      // providesTags: ["ChatRooms"],
      headers: { "Content-Type": "application/json" },
    }),
    getSkipperMessages: builder.query({
      query: (room_name) => `/skipper/chatroom/messages/${room_name}/`,
      headers: { "Content-Type": "application/json" },
    }),
    getBalance: builder.query({
      query: () => `/billing/balance/`,
      headers: { "Content-Type": "application/json" },
    }),
    payment: builder.mutation({
      query: (credentials) => ({
        url: "/billing/pay/",

        method: "POST",

        body: credentials,

        headers: { "Content-Type": "application/json" },
      }),

      onQueryStarted: async (arg, { queryFulfilled }) => {
        try {
          await queryFulfilled;
        } catch (err) {
          console.error("payment failed:", err);
        }
      },
      invalidatesTags: ["BillingTransactions"],
    }),
    getBillingTransactions: builder.query({
      query: () => "/billing/transactions/",
      providesTags: ["BillingTransactions"],
      headers: { "Content-Type": "application/json" },
    }),

    createBank: builder.mutation({
      query: (credentials) => ({
        url: "/billing/bank-accounts/",

        method: "POST",

        body: credentials,

        headers: { "Content-Type": "application/json" },
      }),

      onQueryStarted: async (arg, { queryFulfilled }) => {
        try {
          await queryFulfilled;
        } catch (err) {
          console.error("CREATION failed:", err);
        }
      },
      invalidatesTags: ["Banks"],
    }),
    createCard: builder.mutation({
      query: (credentials) => ({
        url: "/billing/cards/",

        method: "POST",

        body: credentials,

        headers: { "Content-Type": "application/json" },
      }),

      onQueryStarted: async (arg, { queryFulfilled }) => {
        try {
          await queryFulfilled;
        } catch (err) {
          console.error("CREATION failed:", err);
        }
      },
      invalidatesTags: ["Cards"],
    }),
    getBankList: builder.query({
      query: () => "/billing/bank-accounts/",
      providesTags: ["Banks"],
      headers: { "Content-Type": "application/json" },
    }),
    updateBank: builder.mutation({
      query: ({ credentials, id }) => ({
        url: `/billing/bank-accounts/${id}/`,

        method: "PATCH",

        body: credentials,

        headers: { "Content-Type": "application/json" },
      }),

      onQueryStarted: async (arg, { queryFulfilled }) => {
        try {
          await queryFulfilled;
          // console.log("kyc", r);
        } catch (err) {
          console.error("Register failed:", err);
        }
      },
      invalidatesTags: ["Banks"],
    }),
    deleteBank: builder.mutation({
      query: (id) => ({
        url: `/billing/bank-accounts/${id}/`,

        method: "DELETE",

        // body: credentials,

        headers: { "Content-Type": "application/json" },
      }),

      onQueryStarted: async (arg, { queryFulfilled }) => {
        try {
          await queryFulfilled;
          // console.log("kyc", r);
        } catch (err) {
          console.error("Register failed:", err);
        }
      },
      invalidatesTags: ["Banks"],
    }),

    withdraw: builder.mutation({
      query: (credentials) => ({
        url: "/billing/withdraw/",

        method: "POST",

        body: credentials,

        headers: { "Content-Type": "application/json" },
      }),

      onQueryStarted: async (arg, { queryFulfilled }) => {
        try {
          await queryFulfilled;
        } catch (err) {
          console.error("CREATION failed:", err);
        }
      },
    }),

    getCardList: builder.query({
      query: () => "/billing/cards/",
      providesTags: ["Cards"],
      headers: { "Content-Type": "application/json" },
    }),
    updateCard: builder.mutation({
      query: ({ credentials, id }) => ({
        url: `/billing/cards/${id}/`,

        method: "PATCH",

        body: credentials,

        headers: { "Content-Type": "application/json" },
      }),

      onQueryStarted: async (arg, { queryFulfilled }) => {
        try {
          await queryFulfilled;
          // console.log("kyc", r);
        } catch (err) {
          console.error("Register failed:", err);
        }
      },
      invalidatesTags: ["Cards"],
    }),
    deleteCard: builder.mutation({
      query: (id) => ({
        url: `/billing/cards/${id}/`,

        method: "DELETE",

        // body: credentials,

        headers: { "Content-Type": "application/json" },
      }),

      onQueryStarted: async (arg, { queryFulfilled }) => {
        try {
          await queryFulfilled;
          // console.log("kyc", r);
        } catch (err) {
          console.error("Register failed:", err);
        }
      },
      invalidatesTags: ["Cards"],
    }),
  }),
});

export const {
  useRegisterMutation,

  useVerifyEmailMutation,

  useLoginMutation,

  useLogoutMutation,

  useGetUserQuery,

  useTokenRefreshMutation,

  useSubmitKycMutation,

  useGetCountriesQuery,

  useGetContractQuery,
  useGetContractTemplatesQuery,
  useGetContractTermsQuery,
  useCreateContractMutation,
  useGetAllContractsQuery,
  useUpdateContractMutation,
  useGetChatRoomsQuery,
  useCreateChatRoomMutation,
  useGetChatMessagesQuery,
  useLazyGetUserByEmailQuery,
  useUserDetailsByEmailMutation,
  useCreateMilestoneMutation,
  useGetMilestonesQuery,
  useGetContractDetailsQuery,
  useUploadSignedDocMutation,
  useDeleteContractMutation,
  useGetAllCargoQuery,
  useGetCargoDetailsQuery,
  useUpdateCargoMutation,
  useUpdateMilestoneMutation,
  useGetCargoDocQuery,
  useCreateCargoDocMutation,
  useGetDashStatsQuery,
  useGetNotificationQuery,
  useCreateTicketMutation,
  useGetTicketQuery,
  useGetTicketStatsQuery,
  useGetSkipperMessagesQuery,
  useGetSkipperRoomsQuery,
  useGetTicketCarriersQuery,
  useGetTicketLocationsQuery,
  useChangePasswordMutation,
  useUpdateProfileMutation,
  usePaymentMutation,
  useGetBillingTransactionsQuery,
  useCreateBankMutation,
  useCreateCardMutation,
  useGetBankListQuery,
  useUpdateBankMutation,
  useDeleteBankMutation,
  useWithdrawMutation,
  useGetCardListQuery,
  useUpdateCardMutation,
  useDeleteCardMutation,
  useGetNewsQuery,
  useGetTicketActivityLogQuery,
  useGetBalanceQuery,
  useCreateTicketTaskMutation,
  useGetTicketTaskQuery,
  useUpdateTaskStatusMutation,
  useGetPendingTaskQuery,
  useForgetPasswordMutation,
  useResetPasswordMutation,
  useGetChatLinksQuery,
  useGetChatSearchQuery,
  useGetTimelinesQuery,
  useGetChatNotepadQuery,
  useCreateChatNotepadMutation,
} = api;
