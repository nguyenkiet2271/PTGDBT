import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react';
function App() {
  const [count, setCount] = useState(0);//Khoi tao state de luu tru gia tri dem


  useEffect(() => {
    document.title = `So lan click: ${count} lần`;
  }, [count]); //Chay lai khi count thay doi

  return <button onClick={() => setCount(count + 1)}>Doi Title Trang</button>;
}

export default App
