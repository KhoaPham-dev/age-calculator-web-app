// src/components/DisplayResult.test.tsx

import { render, screen } from '@testing-library/react';
import DisplayResult from './DisplayResult';
import '@testing-library/jest-dom';

describe('DisplayResult', () => {
  test('renders nothing when age is null and no error', () => {
    render(<DisplayResult age={null} error={null} />);
    expect(screen.queryByText(/Your age is:/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/error/i)).not.toBeInTheDocument();
  });

  test('renders the age when age is provided and no error', () => {
    render(<DisplayResult age={30} error={null} />);
    expect(screen.getByText(/Your age is: 30/i)).toBeInTheDocument();
    expect(screen.queryByText(/error/i)).not.toBeInTheDocument();
  });

  test('renders the error message when an error is provided', () => {
    const errorMessage = 'Invalid input';
    render(<DisplayResult age={null} error={errorMessage} />);
    expect(screen.getByText(errorMessage)).toBeInTheDocument();
    expect(screen.queryByText(/Your age is:/i)).not.toBeInTheDocument();
  });

  test('renders only the error message when both age and error are provided (error takes precedence)', () => {
    const errorMessage = 'Invalid input';
    render(<DisplayResult age={30} error={errorMessage} />);
    expect(screen.getByText(errorMessage)).toBeInTheDocument();
    expect(screen.queryByText(/Your age is:/i)).not.toBeInTheDocument();
  });
});
