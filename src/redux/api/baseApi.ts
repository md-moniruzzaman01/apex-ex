import { createApi } from "@reduxjs/toolkit/query/react";
import baseQueryWithReauth from "./baseQueryWithReauth";

const baseApi = createApi({
  reducerPath: "api",
  // baseQuery: fetchBaseQuery({
  //   baseUrl: SERVER_URL,
  // }),
  baseQuery: baseQueryWithReauth,
  tagTypes: ["user", "loanParts", "warehouse", "pod", "partner"],
  endpoints: () => ({}),
});

export default baseApi;
