import baseApi from '../../api/baseApi';

const CustomerApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    getCustomers: builder.query({
      query: ({ token, query }) => {
        return {
          url: `/customer.json?${query}`,
          headers: {
            authorization: token,
          },
        };
      },
      providesTags: [],
    }),
    getSingleCustomer: builder.query({
      query: ({ token, id }) => {
        return {
          url: `/customer.json/${id}`,
          headers: {
            authorization: token,
          },
        };
      },
      providesTags: [],
    }),
    deleteCustomer: builder.mutation({
      query: ({ token, id }) => {
        return {
          url: `/customer.json/${id}`,
          method: 'DELETE',
          headers: {
            authorization: token,
          },
        };
      },
      invalidatesTags: [],
    }),
    editCustomer: builder.mutation({
      query: ({ token, id }) => {
        return {
          url: `/customer.json/${id}`,
          method: 'PATCH',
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
  useGetCustomersQuery,
  useDeleteCustomerMutation,
  useEditCustomerMutation,
  useGetSingleCustomerQuery,
} = CustomerApi;
