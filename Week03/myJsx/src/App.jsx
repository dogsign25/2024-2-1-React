// ./src/App.jsx
import './App.css'


const user = {
  name : "kim",
  isLogin : false,
}


function App() {
  if(user.isLogin == true){
    return <div>로그아웃</div>
  }else {
    return <div>로그인</div>
  }
}

export default App
