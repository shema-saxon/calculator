import { useState } from "react";

function Add() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);
  const [decision, setDecision] = useState("");
  const [color, setColor] = useState("");

  const getColorClass = (num) => {
    const n = Number(num);
    if (isNaN(n)) return '';
    return n < 100 ? 'input-red' : 'input-blue';
  };

  function HundleAdd(e) {
    e.preventDefault();
    const n1 = parseInt(num1);
    const n2 = parseInt(num2);
    if (isNaN(n1) || isNaN(n2)) {
      setResult(null);
      setDecision("Invalid numbers");
      setColor("orange");
      return;
    }
    const sum = n1 + n2;
    setResult(sum);
    
    if (sum > 100) {
      setColor("blue");
      setDecision(`Result ${sum} is greater than 100`);
    } else {
      setColor("red");
      setDecision(`Result ${sum} is less than or equal to 100`);
    }
  }

  return (
    <div className="add-container">
      <h1>Add Two Numbers</h1>
      <form onSubmit={HundleAdd}>
        <input 
          type="number" 
          placeholder="Enter number 1 (<100 red, ≥100 blue)" 
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          className={`input ${getColorClass(num1)}`}
        />
        <input 
          type="number" 
          placeholder="Enter number 2 (<100 red, ≥100 blue)" 
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          className={`input ${getColorClass(num2)}`}
        />
        <button type="submit">Add Numbers</button>
      </form>
      {result !== null && (
        <div>
          <p>Result: <strong>{result}</strong></p>
          <p style={{color}}>Decision: {decision}</p>
        </div>
      )}
    </div>
  );
}

export default Add;
