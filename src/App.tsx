import { useState } from 'react';
import InputForm from './components/InputForm';
import DisplayResult from './components/DisplayResult';
import { useAgeCalculator } from './hooks/useAgeCalculator';
import './App.css'; // Assuming you'll have a separate CSS file for App component styles

function App() {
  const { yearOfBirth, age, error, handleYearChange, handleCalculateAge } = useAgeCalculator();

  return (
    <div className="app-container">
      <h1>Age Calculator</h1>
      <InputForm
        yearOfBirth={yearOfBirth}
        onYearChange={handleYearChange}
        onCalculate={handleCalculateAge}
        error={error}
      />
      <DisplayResult age={age} error={error} />
    </div>
  );
}

export default App;
