// ./src/App.jsx
import './App.css'

const user = {
  name : "kim",
  isLogin : false,

}


function App() {
  return (
    <>
      <h1>안녕, 리액트</h1>
      <h1>{user.isLogin === true ? (<div>로그아웃</div>):(<div>로그인</div>)}</h1>
    </>
  )
}

export default App
