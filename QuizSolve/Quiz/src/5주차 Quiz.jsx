import React, { useState } from 'react';

function App() {
  const [light, setLight] = useState(false);
  let text = light ? "끄기":"켜기";
  let color = light  ? 'orange':'gray';
  let text1 = light  ? "ON":"OFF";
  const clickLight = () =>{
    setLight(!light);
  }
  const [count, setCount] = useState(0);
  
  return (
    <div>
     <h1>[Quiz] State</h1>
     <h1 style={{backgroundColor:color}}>{text1}</h1> 
     <button onClick={clickLight}>{text}</button>
     <h1>{count}</h1>
     <button onClick={()=>{
      setCount(count+1)
     }}>+</button>
    </div>
  );
}

export default App;