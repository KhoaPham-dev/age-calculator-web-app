// src/components/DisplayResult.tsx

import React from 'react';
import './DisplayResult.css'; // Assuming you'll have a separate CSS file for DisplayResult component styles

interface DisplayResultProps {
  age: number | null;
  error: string | null;
}

const DisplayResult: React.FC<DisplayResultProps> = ({ age, error }) => {
  return (
    <div className="display-result-container">
      {error && <p className="error-message">{error}</p>}
      {age !== null && !error && <p className="age-result">Your age is: {age}</p>}
    </div>
  );
};

export default DisplayResult;
