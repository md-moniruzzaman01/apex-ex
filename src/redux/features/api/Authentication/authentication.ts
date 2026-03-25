import baseApi from "../../../api/baseApi";

const UsersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    useLogin: builder.mutation({
      query: ({ fullData, token }) => {
        return {
          url: "/auth/login",
          headers: {
            authorization: token,
          },
          method: "POST",
          body: fullData,
        };
      },
      invalidatesTags: ["user"],
    }),
    changePassword: builder.mutation({
      query: ({ fullData, token }) => {
        return {
          url: "/auth/change-password",
          headers: {
            authorization: token,
          },
          method: "POST",
          body: fullData,
        };
      },
      invalidatesTags: ["user"],
    }),
  }),
});

export const { useUseLoginMutation, useChangePasswordMutation } = UsersApi;
