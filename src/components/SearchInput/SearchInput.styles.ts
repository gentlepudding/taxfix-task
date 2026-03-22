import styled, { keyframes } from 'styled-components';
import { Loader2 } from 'lucide-react';

export const InputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
`;

export const StyledInput = styled.input`
  width: 100%;
  padding: 10px 40px 10px 16px;
  border: 1px solid #ced4da;
  border-radius: 6px;
  font-size: 14px;
  outline: none;
  background-color: #f8f9fa;
  transition: all 0.2s ease;

  &:focus {
    background-color: #ffffff;
    border-color: #80bdff;
    box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.25);
  }

  &::placeholder {
    color: #6c757d;
  }
`;

export const IconWrapper = styled.div<{ $position: 'left' | 'right' }>`
  position: absolute;
  ${props => props.$position === 'left' ? 'left: 12px;' : 'right: 12px;'}
  display: flex;
  align-items: center;
  justify-content: center;
  color: #adb5bd;
`;

export const ClearButton = styled.button`
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #adb5bd;
  
  &:hover {
    color: #495057;
  }
`;

export const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

export const Spinner = styled(Loader2)`
  animation: ${spin} 1s linear infinite;
`;
