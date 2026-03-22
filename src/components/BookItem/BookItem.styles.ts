import styled from 'styled-components';

export const ItemContainer = styled.a`
  display: flex;
  padding: 12px;
  gap: 12px;
  text-decoration: none;
  color: inherit;
  border-bottom: 1px solid #f0f0f0;
  transition: background-color 0.2s ease;
  
  &:hover {
    background-color: #f8f9fa;
  }
  
  &:last-child {
    border-bottom: none;
  }
`;

export const CoverImage = styled.img`
  width: 40px;
  height: 56px;
  object-fit: cover;
  background-color: #e9ecef;
  border-radius: 4px;
`;

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  flex: 1;
`;

export const Title = styled.div`
  font-weight: 500;
  font-size: 14px;
  color: #212529;
  margin-bottom: 4px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const Author = styled.div`
  font-size: 12px;
  color: #6c757d;
`;
