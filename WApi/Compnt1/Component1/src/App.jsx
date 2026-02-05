import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

//READ

function App() {
  const [items, setItems] = useState([]);

  // Ham xu ly fetch du lieu
  const handleFetch = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const data = await response.json();
    setItems(data); // Do du lieu vao state
  };

  return (
    <div>
      <button onClick={handleFetch}>Lay ten nguoi dung</button>
      <ul>
        {items.map(user => <li key={user.id}>{user.name}</li>)}
      </ul>
    </div>
  );
}

export default App
