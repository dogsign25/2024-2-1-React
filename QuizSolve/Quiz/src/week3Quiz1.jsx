// ./src/App.jsx
import './App.css'

function Header(){
  return(
    <h1><Hgroup></Hgroup>eader</h1>
  )
}

function Main(){
  const number = 10;
  return(
    <>
    <h1>Main</h1>
    <h2>{number}</h2>
    <h2>{number%2==0?"짝수":"홀수"}</h2>
    </>
  )
}

function Footer(){
  return(
    <>
    <h1>Footer</h1>
    </>
  )
}


function App() {
  return (
    <>
    <Header />
    <Main />
    <Footer />
    </>
  )
}

export default App
