// src/components/InputForm.test.tsx

import { render, screen, fireEvent } from '@testing-library/react';
import InputForm from './InputForm';
import '@testing-library/jest-dom';

describe('InputForm', () => {
  const mockOnYearChange = jest.fn();
  const mockOnCalculate = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders the input field and button', () => {
    render(
      <InputForm
        yearOfBirth=""
        onYearChange={mockOnYearChange}
        onCalculate={mockOnCalculate}
        error={null}
      />
    );
    expect(screen.getByLabelText(/Enter Year of Birth:/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Calculate Age/i })).toBeInTheDocument();
  });

  test('displays the provided yearOfBirth value', () => {
    render(
      <InputForm
        yearOfBirth="1990"
        onYearChange={mockOnYearChange}
        onCalculate={mockOnCalculate}
        error={null}
      />
    );
    expect(screen.getByDisplayValue('1990')).toBeInTheDocument();
  });

  test('calls onYearChange when input value changes', () => {
    render(
      <InputForm
        yearOfBirth=""
        onYearChange={mockOnYearChange}
        onCalculate={mockOnCalculate}
        error={null}
      />
    );
    const inputElement = screen.getByLabelText(/Enter Year of Birth:/i);
    fireEvent.change(inputElement, { target: { value: '1995' } });
    expect(mockOnYearChange).toHaveBeenCalledTimes(1);
  });

  test('calls onCalculate when button is clicked', () => {
    render(
      <InputForm
        yearOfBirth="1990"
        onYearChange={mockOnYearChange}
        onCalculate={mockOnCalculate}
        error={null}
      />
    );
    const buttonElement = screen.getByRole('button', { name: /Calculate Age/i });
    fireEvent.click(buttonElement);
    expect(mockOnCalculate).toHaveBeenCalledTimes(1);
  });

  test('calls onCalculate when Enter key is pressed in the input field', () => {
    render(
      <InputForm
        yearOfBirth="1990"
        onYearChange={mockOnYearChange}
        onCalculate={mockOnCalculate}
        error={null}
      />
    );
    const inputElement = screen.getByLabelText(/Enter Year of Birth:/i);
    fireEvent.keyPress(inputElement, { key: 'Enter', code: 13, charCode: 13 });
    expect(mockOnCalculate).toHaveBeenCalledTimes(1);
  });

  test('displays error message when error prop is provided', () => {
    const errorMessage = 'Invalid year format';
    render(
      <InputForm
        yearOfBirth="abc"
        onYearChange={mockOnYearChange}
        onCalculate={mockOnCalculate}
        error={errorMessage}
      />
    );
    expect(screen.getByText(errorMessage)).toBeInTheDocument();
  });

  test('applies aria-invalid attribute when error is present', () => {
    const errorMessage = 'Invalid year format';
    render(
      <InputForm
        yearOfBirth="abc"
        onYearChange={mockOnYearChange}
        onCalculate={mockOnCalculate}
        error={errorMessage}
      />
    );
    const inputElement = screen.getByLabelText(/Enter Year of Birth:/i);
    expect(inputElement).toHaveAttribute('aria-invalid', 'true');
  });

  test('does not apply aria-invalid attribute when no error is present', () => {
    render(
      <InputForm
        yearOfBirth="1990"
        onYearChange={mockOnYearChange}
        onCalculate={mockOnCalculate}
        error={null}
      />
    );
    const inputElement = screen.getByLabelText(/Enter Year of Birth:/i);
    expect(inputElement).not.toHaveAttribute('aria-invalid');
  });
});
