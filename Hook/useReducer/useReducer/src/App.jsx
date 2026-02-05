import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useReducer } from 'react';

function reducer(state, action) {
  if (action === 'tang') return state + 1;
  if (action === 'giam') return state - 1;
  return state;
}

function App() {
  const [count, dispatch] = useReducer(reducer, 0);
  return (
    <div>
      <p>Dem: {count}</p>
      <button onClick={() => dispatch('tang')}>Tang</button>
      <button onClick={() => dispatch('giam')}>Giam</button>
    </div>
  );
}

export default App
