// ./src/App.jsx
import './App.css'
import Register from './components/Register'
import IterationSample from './components/IterationSample'
//1교시 회원가입 Register.jsx
//2교시 동적배열 렌더링
function App() {
  return (
    <>
      <h1>회원 가입</h1>
      <Register />
      <hr />
      <h1>동적 배열 렌더링</h1>
      <IterationSample/>
    </>
  )
}

export default App
