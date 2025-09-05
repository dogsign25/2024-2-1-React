import React, {useState}from 'react';
import Info from './components/Info';
import Posts from './pages/Posts';

//npm i json-server
//npm i axios
function App() {
  const [vi,setVi] = useState(false);
  return (
    <div>
      <h1>회원정보</h1>
      <button onClick={()=>{
        setVi(!vi)
      }}>{vi ? '숨기기':'보이기'}</button>
      {vi && <Info />}
    </div>
  );
}

export default App;