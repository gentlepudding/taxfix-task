import React from 'react';
import { BookItem } from '../BookItem/BookItem';
import { Book } from '../../app/apiSlice';
import { ResultsWrapper, ResultsContainer, EmptyState, UpArrow } from './SearchResults.styles';

interface SearchResultsProps {
  books?: Book[];
  isLoading: boolean;
  query: string;
}

export const SearchResults: React.FC<SearchResultsProps> = ({ books, isLoading, query }) => {
  if (!query) return null;

  return (
    <ResultsWrapper>
      <UpArrow />
      <ResultsContainer>
        {isLoading ? (
          <EmptyState>Searching for "{query}"...</EmptyState>
        ) : books && books.length > 0 ? (
          books.map((book) => (
            <BookItem key={book.key} book={book} />
          ))
        ) : query.length >= 3 ? (
          <EmptyState>No results found for "{query}"</EmptyState>
        ) : null}
      </ResultsContainer>
    </ResultsWrapper>
  );
};
