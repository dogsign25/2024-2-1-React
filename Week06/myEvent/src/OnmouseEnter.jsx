// ./src/App.jsx
import './App.css'

function App() {
  const handleOnMouseEnter = () => {
    console.log("안녕하세요!");
  }

  const handelOnMouseLeave =()=>{
    console.log("안녕히가세요!");
  }
  return (
    <>
      <h1 onMouseEnter={handleOnMouseEnter} onMouseLeave={handelOnMouseLeave}>여기에 마우스를 올려보세요!</h1>
    </>
  )
}

export default App
