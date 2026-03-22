import React from 'react';
import { Book } from '../../app/apiSlice';
import { ItemContainer, CoverImage, Content, Title, Author } from './BookItem.styles';

interface BookItemProps {
  book: Book;
  onClick?: () => void;
}

export const BookItem: React.FC<BookItemProps> = ({ book, onClick }) => {
  const coverUrl = book.cover_i 
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-S.jpg`
    : 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

  const amazonUrl = book.id_amazon && book.id_amazon.length > 0
    ? `https://www.amazon.com/dp/${book.id_amazon[0]}`
    : `https://www.amazon.com/s?k=${encodeURIComponent(book.title).replace(/%20/g, '+')}`;

  return (
    <ItemContainer href={amazonUrl} target="_blank" rel="noopener noreferrer" onClick={onClick}>
      <CoverImage src={coverUrl} alt={book.title} onError={(e) => { e.currentTarget.style.display = 'none'; }} />
      <Content>
        <Title>{book.title}</Title>
        <Author>{book.author_name?.join(', ') || 'Unknown Author'}</Author>
      </Content>
    </ItemContainer>
  );
};
