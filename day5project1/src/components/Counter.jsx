import React, { useState } from 'react';
import './Counter.css';

function Counter() {
  // State declaration: initialize count with 0
  const [count, setCount] = useState(0);

  // Function to increase the count by 1
  const increment = () => {
    setCount(count + 1);
  };

  // Function to decrease the count by 1
  const decrement = () => {
    setCount(count - 1);
  };

  return (
    <div className="counter-container">
      {/* Main heading */}
      <h1>Counter App</h1>
      
      {/* Display area for the count value */}
      <div className="count-display">
        <span className="count-value">{count}</span>
      </div>
      
      {/* Buttons container */}
      <div className="buttons">
        {/* Decrement button */}
        <button onClick={decrement} className="btn btn-decrement">
          -
        </button>
        {/* Increment button */}
        <button onClick={increment} className="btn btn-increment">
          +
        </button>
      </div>
      
      {/* Dynamic status message based on count value */}
      <p className="counter-status">
        {count > 0 && "✨ Positive number ✨"}
        {count === 0 && "⚡ Zero ⚡"}
        {count < 0 && "📉 Negative number 📉"}
      </p>
    </div>
  );
}

export default Counter;