// src/components/InputForm.tsx

import React from 'react';
import './InputForm.css'; // Assuming you'll have a separate CSS file for InputForm component styles

interface InputFormProps {
  yearOfBirth: string;
  onYearChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onCalculate: () => void;
  error: string | null;
}

const InputForm: React.FC<InputFormProps> = ({ yearOfBirth, onYearChange, onCalculate, error }) => {
  const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      onCalculate();
    }
  };

  return (
    <div className="input-form-container">
      <div className="input-group">
        <label htmlFor="yearOfBirth">Enter Year of Birth:</label>
        <input
          id="yearOfBirth"
          type="number"
          value={yearOfBirth}
          onChange={onYearChange}
          onKeyPress={handleKeyPress}
          placeholder="e.g., 1990"
          aria-invalid={!!error}
          aria-describedby={error ? "year-of-birth-error" : undefined}
        />
      </div>
      <button onClick={onCalculate}>Calculate Age</button>
      {error && <p id="year-of-birth-error" className="input-error-message">{error}</p>}
    </div>
  );
};

export default InputForm;
