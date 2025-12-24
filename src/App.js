import React from 'react';
import './style.css';

export default function App() {
  const [value, setValue] = React.useState(0);
  const intervalRef = React.useRef(null);
  const handleClick = () => {
    if (intervalRef.current) return;
    intervalRef.current = setInterval(() => {
      setValue((pre) => {
        if (pre === 10) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
          return pre;
        }
        return pre + 1;
      });
    }, 1000);
  };
  const handleStop = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };
  const handleReset = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setValue(0);
    handleClick();
  };
  return (
    <div>
      <h1>{value}</h1>
      <button onClick={handleClick}>Start Counter</button>
      <button onClick={handleStop}>Stop Counter</button>
      <button onClick={handleReset}>Reset Counter</button>
    </div>
  );
}
