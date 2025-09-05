import React from 'react';

function Button({text,color="blue"}) {
  return <button style={{color : color}}>{text}</button>
}



function App() {
  return (
    <div>
      <h1>[Quiz] Props</h1>
      <Button text="메일" color = "red"/>
      <Button text="카페"/>
      <Button text="블로그"/>
    </div>
  );
}

export default App;