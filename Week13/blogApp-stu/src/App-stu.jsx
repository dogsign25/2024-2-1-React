// ./src/App.jsx
import { useState } from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { GlobalStyle } from "./AppStyle.js"
import UserContext from "./context/UserContext"
import Home from "./pages/Home/Home"
import BlogDetail from "./pages/BlogDetail/BlogDetail"
// import data from "./database/data.json"
// import "./app.css"

function App() {
  const [userId, setUserId] = useState(1)
  const [isLogin, setIsLogin] = useState(true)
  // console.log(data)
  return (
    <>
      <GlobalStyle/>




    </>
  );
}

export default App;