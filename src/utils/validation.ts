// src/utils/validation.ts

const MIN_YEAR = 1900;

export const validateYear = (year: string): string | null => {
  const currentYear = new Date().getFullYear();
  const yearNum = parseInt(year, 10);

  if (!/^[0-9]{4}$/.test(year)) {
    return "Please enter a valid four-digit year.";
  }

  if (isNaN(yearNum)) {
    return "Please enter a valid four-digit year.";
  }

  if (yearNum > currentYear) {
    return "Year of birth cannot be in the future.";
  }

  if (yearNum < MIN_YEAR) {
    return `Please enter a year of birth after ${MIN_YEAR - 1}.`;
  }

  return null; // No error
};

export const calculateAge = (yearOfBirth: number): number => {
  const currentYear = new Date().getFullYear();
  return currentYear - yearOfBirth;
};
