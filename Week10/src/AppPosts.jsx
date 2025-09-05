import React from 'react';
import Info from './components/Info';
import Posts from './pages/Posts';

//npm i json-server
//npm i axios
function App(props) {
  return (
    <div>
      <h1>Posts</h1>
      <Posts />
    </div>
  );
}

export default App;