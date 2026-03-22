import React, { forwardRef } from 'react';
import { Search, X } from 'lucide-react';
import { InputWrapper, StyledInput, IconWrapper, ClearButton, Spinner } from './SearchInput.styles';

interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  isLoading?: boolean;
  onClear?: () => void;
}

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  ({ isLoading, onClear, value, ...props }, ref) => {
    return (
      <InputWrapper>
        <StyledInput ref={ref} value={value} {...props} />
        <IconWrapper $position="right">
          {isLoading ? (
            <Spinner size={16} />
          ) : value ? (
            <ClearButton onClick={onClear} type="button">
              <X size={16} />
            </ClearButton>
          ) : (
            <Search size={16} />
          )}
        </IconWrapper>
      </InputWrapper>
    );
  }
);

SearchInput.displayName = 'SearchInput';
