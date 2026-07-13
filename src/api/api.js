import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://jsonplaceholder.typicode.com', // Replace with your API
  }),
  endpoints: (builder) => ({
    getPosts: builder.query({
      query: () => '/posts',
    }),
    getPostById: builder.query({
      query: (id) => `/posts/${id}`,
    }),
    getComments: builder.query({
      query: (postId) => `/posts/${postId}/comments`,
    }),
  }),
});

export const { useGetPostsQuery, useGetPostByIdQuery, useGetCommentsQuery } = apiSlice;