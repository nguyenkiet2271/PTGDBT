import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useCallback } from 'react';

function App() {
  const [count, setCount] = useState(0);

  //Su dung useCallback de tao ham khong bi tao lai khi render lai
  const showAlert = useCallback(() => alert("Hello world!"), []);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Render lai </button>
      <button onClick={showAlert}>Thong bao</button>
    </div>
  );
}

export default App
