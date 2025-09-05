// ./src/App.jsx
import './App.css'
import Body from './components/Body'

function App() {
  const Bodyprops = {
    name : "김동진",
    location : "광명",
    favorList : ["파스타","빵"],
  };

  return (
    <>
      <h1>[예제] 스프레드 연산자</h1>
      <Body {...Bodyprops} />
    </>
  )
}

export default App
