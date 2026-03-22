import React, { useState, useRef, useEffect } from 'react';
import { SearchInput } from '../SearchInput/SearchInput';
import { SearchResults } from '../SearchResults/SearchResults';
import { useSearchBooksQuery } from '../../app/apiSlice';
import { useDebounce } from '../../hooks/useDebounce';
import { Container } from './SearchContainer.styles';

export const SearchContainer: React.FC = () => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const debouncedQuery = useDebounce(query, 300);
  
  const { data, isFetching } = useSearchBooksQuery(debouncedQuery, {
    skip: debouncedQuery.length < 3,
  });

  const handleClear = () => {
    setQuery('');
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <Container ref={containerRef}>
      <SearchInput 
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onClear={handleClear}
        placeholder="Quick search..."
        isLoading={isFetching && query.length >= 3}
        onFocus={() => setIsFocused(true)}
      />
      
      {isFocused && query.length >= 3 && (
        <SearchResults 
          books={data?.docs} 
          isLoading={isFetching} 
          query={debouncedQuery} 
        />
      )}
    </Container>
  );
};
