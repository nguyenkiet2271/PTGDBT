import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {useRef} from 'react';

function App() {
  const count = useRef(0);


  
  const handleClick = () => {
    count.current = count.current + 1;//Tang gia tri luu trong useRef
    console.log("Gia tri luu", count.current);
  };

  return (
    <div>
      <p>Gia tri hien thi: {count.current}</p>
      <button onClick={handleClick}>tang</button>
    </div>
  );
}

export default App
