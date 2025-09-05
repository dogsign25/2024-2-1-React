// ./src/App.jsx
//a 오픈북
//b 어려움 이미지 두개 다운받아서 화면 구성
// 자바, 파이썬 실기 시험에 집중해라
//리액트 라우터 버전6
import { BrowserRouter } from 'react-router-dom'
import './App.css'
import Home from './pages/Home.jsx'

function App() {
  return (
    <>
      <h1>리액트 라우터</h1>
      <Home />
    </>
  )
}

export default App
