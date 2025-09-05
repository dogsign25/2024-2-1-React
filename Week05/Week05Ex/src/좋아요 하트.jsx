// ./src/App.jsx
import React,{ useState } from 'react'
import './App.css'

//시험 문제 안나옴
function App() {
  const[like,setlike] = useState(0);
  let heart = like % 2 === 1 ? '❤️':'';
  const clickLike=()=>{
    if (like) {
      setlike(false);
    } else {
      setlike(true);
    }
  }

  return (
    <>
      <h1>좋아요 버튼</h1>
      <button onClick={clickLike}>like</button>
      <span>{heart}</span>
    </>
  );
}

export default App
