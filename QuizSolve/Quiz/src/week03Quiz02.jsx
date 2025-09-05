import React from 'react';
import Resume from './components/Resume';

function App() {
  return (
    <div style={{border:"solid 1px",width:"500px"}}>
      <Resume name="김동진" hobby="백패킹" food="꽈배기" color="green"/>
    </div>
  );
}

export default App;