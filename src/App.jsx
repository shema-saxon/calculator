import { useState } from 'react';
import './App.css';

function App() {
  const [display, setDisplay] = useState('');

  const addToDisplay = (value) => {
    setDisplay(display + value);
  };

  const clearDisplay = () => {
    setDisplay('');
  };

  const calculate = () => {
    try {
      // Simple safe evaluator for basic arithmetic (no eval for security)
      const tokens = display.match(/(\d+\.?\d*|\+|\-|\*|\/)/g) || [];
      if (tokens.length === 0) return;

      let result = parseFloat(tokens[0]);
      for (let i = 1; i < tokens.length; i += 2) {
        const operator = tokens[i];
        const nextNum = parseFloat(tokens[i + 1]);
        if (isNaN(nextNum)) break;

        switch (operator) {
          case '+': result += nextNum; break;
          case '-': result -= nextNum; break;
          case '*': result *= nextNum; break;
          case '/': 
            if (nextNum === 0) {
              setDisplay('Error');
              return;
            }
            result /= nextNum; 
            break;
        }
      }
      setDisplay(result.toString());
    } catch (e) {
      setDisplay('Error');
    }
  };

  const buttons = [
    ['7', '8', '9', '/'],
    ['4', '5', '6', '*'],
    ['1', '2', '3', '-'],
    ['0', 'C', '=', '+']
  ];

  return (
    <div className="app-container">
      <h1>Calculator</h1>
      <div className="calculator">
        <input 
          id="calc-display"
          type="text" 
          value={display} 
          disabled 
          className="calc-display"
        />
        {buttons.map((row, rowIndex) => (
          <div key={rowIndex} className="calc-row">
            {row.map((label) => (
              <button
                key={label}
                onClick={() => {
                  if (label === 'C') clearDisplay();
                  else if (label === '=') calculate();
                  else addToDisplay(label);
                }}
                className="calc-button"
              >
                {label}
              </button>
            ))}
          </div>
        ))}
      </div>
      <div className="info">
        Saxon Calculator Support Work Mathematics
      </div>
    </div>
  );
}

export default App;


