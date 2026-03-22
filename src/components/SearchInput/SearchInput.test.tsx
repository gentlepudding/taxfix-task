import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { SearchInput } from './SearchInput';

describe('SearchInput', () => {
  it('renders correctly with placeholder', () => {
    render(<SearchInput placeholder="Search books..." />);
    expect(screen.getByPlaceholderText('Search books...')).toBeInTheDocument();
  });

  it('calls onChange handler when typing', () => {
    const handleChange = jest.fn();
    render(<SearchInput placeholder="Search" onChange={handleChange} />);
    
    const input = screen.getByPlaceholderText('Search');
    fireEvent.change(input, { target: { value: 'Harry' } });
    
    expect(handleChange).toHaveBeenCalledTimes(1);
  });

  it('calls onClear handler when clear button is clicked', () => {
    const handleClear = jest.fn();
    // Render with a value so the clear button shows up
    render(<SearchInput value="Harry" onClear={handleClear} onChange={() => {}} />);
    
    const clearButton = screen.getByRole('button');
    fireEvent.click(clearButton);
    
    expect(handleClear).toHaveBeenCalledTimes(1);
  });
});
