import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0);//Khoi tao state de luu tru gia tri dem
  return (
    <div>
      <p>Dem: {count}</p>
      <button onClick={() => setCount(count + 1)}>Tang</button>
    </div>
  );
}

export default App
