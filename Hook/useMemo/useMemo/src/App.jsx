import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useMemo } from 'react';

function App() {
  const [count, setCount] = useState(0);

  //Su dung useMemo de tinh toan gia tri nhan doi
  const nhanDoi = useMemo(() => count * 2, [count]);

  return (
    <div>
      <p>Dem ban dau: {count} Sau khi nhan doi: {nhanDoi}</p>
      <button onClick={() => setCount(count + 1)}>Tang</button>
    </div>
  );
}

export default App
