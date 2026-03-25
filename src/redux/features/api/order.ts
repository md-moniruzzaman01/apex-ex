import baseApi from "../../api/baseApi";

const OrderApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getOrders: builder.query({
      query: ({ token, query }) => {
        return {
          url: `/order.json?${query}`,
          headers: {
            authorization: token,
          },
        };
      },
      providesTags: [],
    }),
    getSingleOrder: builder.query({
      query: ({ token, id }) => {
        return {
          url: `/order.json/${id}`,
          headers: {
            authorization: token,
          },
        };
      },
      providesTags: [],
    }),
    deleteOrder: builder.mutation({
      query: ({ token, id }) => {
        return {
          url: `/order.json/${id}`,
          method: "DELETE",
          headers: {
            authorization: token,
          },
        };
      },
      invalidatesTags: [],
    }),
    editOrder: builder.mutation({
      query: ({ token, id }) => {
        return {
          url: `/order.json/${id}`,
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
  useDeleteOrderMutation,
  useEditOrderMutation,
  useGetOrdersQuery,
  useGetSingleOrderQuery,
} = OrderApi;
