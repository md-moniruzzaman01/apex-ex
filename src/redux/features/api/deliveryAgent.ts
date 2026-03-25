import baseApi from "../../api/baseApi";

const DeliveryAgentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDeliveryAgents: builder.query({
      query: ({ token, query }) => {
        return {
          url: `/deliveryAgent.json?${query}`,
          headers: {
            authorization: token,
          },
        };
      },
      providesTags: [],
    }),
    getSingleDeliveryAgent: builder.query({
      query: ({ token, id }) => {
        return {
          url: `/deliveryAgent.json/${id}`,
          headers: {
            authorization: token,
          },
        };
      },
      providesTags: [],
    }),
    deleteDeliveryAgent: builder.mutation({
      query: ({ token, id }) => {
        return {
          url: `/deliveryAgent.json/${id}`,
          method: "DELETE",
          headers: {
            authorization: token,
          },
        };
      },
      invalidatesTags: [],
    }),
    editDeliveryAgent: builder.mutation({
      query: ({ token, id }) => {
        return {
          url: `/deliveryAgent.json/${id}`,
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
  useDeleteDeliveryAgentMutation,
  useEditDeliveryAgentMutation,
  useGetDeliveryAgentsQuery,
  useGetSingleDeliveryAgentQuery,
} = DeliveryAgentApi;
