import baseApi from "../../api/baseApi";

const RecipientApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getRecipient: builder.query({
      query: ({ token, query }) => {
        return {
          url: `/recipient.json?${query}`,
          headers: {
            authorization: token,
          },
        };
      },
      providesTags: [],
    }),
    getSingleRecipient: builder.query({
      query: ({ token, id }) => {
        return {
          url: `/recipient.json/${id}`,
          headers: {
            authorization: token,
          },
        };
      },
      providesTags: [],
    }),
    deleteRecipient: builder.mutation({
      query: ({ token, id }) => {
        return {
          url: `/recipient.json/${id}`,
          method: "DELETE",
          headers: {
            authorization: token,
          },
        };
      },
      invalidatesTags: [],
    }),
    editRecipient: builder.mutation({
      query: ({ token, id }) => {
        return {
          url: `/recipient.json/${id}`,
          method: "PATCH",
          headers: {
            authorization: token,
          },
        };
      },
      invalidatesTags: [],
    }),
  }),
});

export const {
  useDeleteRecipientMutation,
  useEditRecipientMutation,
  useGetRecipientQuery,
  useGetSingleRecipientQuery,
} = RecipientApi;
