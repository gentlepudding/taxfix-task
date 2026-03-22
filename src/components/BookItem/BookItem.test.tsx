import React from 'react';
import { render, screen } from '@testing-library/react';
import { BookItem } from './BookItem';

describe('BookItem', () => {
  const mockBook = {
    key: '1',
    title: 'The Hobbit',
    author_name: ['J.R.R. Tolkien'],
    cover_i: 12345
  };

  it('renders book title and author correctly', () => {
    render(<BookItem book={mockBook} />);
    
    expect(screen.getByText('The Hobbit')).toBeInTheDocument();
    expect(screen.getByText('J.R.R. Tolkien')).toBeInTheDocument();
  });

  it('uses default image base64 when cover_i is not provided', () => {
    const noCoverBook = { ...mockBook, cover_i: undefined };
    render(<BookItem book={noCoverBook} />);
    
    const coverImg = screen.getByRole('img');
    expect(coverImg).toHaveAttribute('src', 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7');
  });
  
  it('uses correct OpenLibrary external URL for cover_i when provided', () => {
    render(<BookItem book={mockBook} />);
    
    const coverImg = screen.getByRole('img');
    expect(coverImg).toHaveAttribute('src', 'https://covers.openlibrary.org/b/id/12345-S.jpg');
  });
});
