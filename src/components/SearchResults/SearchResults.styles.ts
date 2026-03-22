import styled from 'styled-components';

export const ResultsWrapper = styled.div`
  position: absolute;
  top: 100%;
  right: 0;
  width: 100%;
  min-width: 300px;
  margin-top: 12px;
  z-index: 1000;
`;

export const ResultsContainer = styled.div`
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
  max-height: 480px;
  overflow-y: auto;
  border: 1px solid #e9ecef;

  /* Scrollbar styling */
  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background: #ced4da;
    border-radius: 3px;
  }
`;

export const EmptyState = styled.div`
  padding: 16px;
  text-align: center;
  color: #6c757d;
  font-size: 14px;
`;

export const UpArrow = styled.div`
  position: absolute;
  top: -6px;
  right: 24px;
  width: 12px;
  height: 12px;
  background-color: white;
  transform: rotate(45deg);
  border-left: 1px solid #e9ecef;
  border-top: 1px solid #e9ecef;
  z-index: 1001;
`;
