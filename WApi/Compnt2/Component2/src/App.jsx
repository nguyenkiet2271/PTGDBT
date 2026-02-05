import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios';

//Create

function App() {

  //dung axios de gui yeu cau them bai viet moi
  const handleAdd = async () => {
    const response = await axios.post('https://jsonplaceholder.typicode.com/posts', {
      title: 'Học React',
      body: 'Axios',
      userId: 1
    });

    //Xu ly phan hoi
    console.log(response.data);
    alert("Them thanh cong!");
  };

  return (
    <div>
      <button onClick={handleAdd}>Them bai viet moi</button>
    </div>
  );
}

export default App
