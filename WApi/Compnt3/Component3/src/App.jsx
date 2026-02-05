import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

//DELETE

function App() {
  const [list, setList] = useState([
    { id: 1, title: 'Bai viet so 1' },
    { id: 2, title: 'Bai viet so 2' }
  ]);

  const handleDelete = async (id) => {
    // Goi API xoa
    await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
      method: 'DELETE',
    });

   //Cap nhat lai giao dien
    const newList = list.filter(item => item.id !== id);
    setList(newList);
    alert("Da xoa ID: " + id);
  };

  return (
    <div>
      {list.map(item => (
        <div key={item.id}>
          {item.title} 
          <button onClick={() => handleDelete(item.id)}>Xoa</button>
        </div>
      ))}
    </div>
  );
}

export default App
