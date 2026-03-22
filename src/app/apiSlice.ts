import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface Book {
  key: string;
  title: string;
  author_name?: string[];
  cover_i?: number;
  id_amazon?: string[];
}

interface SearchResponse {
  numFound: number;
  docs: Book[];
}

export const booksApi = createApi({
  reducerPath: 'booksApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://openlibrary.org/' }),
  endpoints: (builder) => ({
    searchBooks: builder.query<SearchResponse, string>({
      query: (query) => `search.json?q=${encodeURIComponent(query)}&limit=10`,
    }),
  }),
});

export const { useSearchBooksQuery } = booksApi;
