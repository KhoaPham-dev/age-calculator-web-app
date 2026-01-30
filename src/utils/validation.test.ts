// src/utils/validation.test.ts

import { validateYear, calculateAge } from './validation';

describe('validateYear', () => {
  const currentYear = new Date().getFullYear();

  test('should return null for a valid year', () => {
    expect(validateYear((currentYear - 30).toString())).toBeNull();
  });

  test('should return error for non-numeric input', () => {
    expect(validateYear('abcd')).toBe('Please enter a valid four-digit year.');
  });

  test('should return error for non-four-digit year', () => {
    expect(validateYear('123')).toBe('Please enter a valid four-digit year.');
    expect(validateYear('12345')).toBe('Please enter a valid four-digit year.');
  });

  test('should return error for future year', () => {
    expect(validateYear((currentYear + 1).toString())).toBe('Year of birth cannot be in the future.');
  });

  test('should return error for year before 1900', () => {
    expect(validateYear('1899')).toBe('Please enter a year of birth after 1899.');
  });

  test('should return null for year 1900', () => {
    expect(validateYear('1900')).toBeNull();
  });

  test('should return error for year being current year but not 4 digits', () => {
    expect(validateYear(currentYear.toString().slice(0, 3))).toBe("Please enter a valid four-digit year.");
  });
});

describe('calculateAge', () => {
  test('should calculate the correct age', () => {
    const currentYear = new Date().getFullYear();
    expect(calculateAge(1990)).toBe(currentYear - 1990);
    expect(calculateAge(2000)).toBe(currentYear - 2000);
  });
});
