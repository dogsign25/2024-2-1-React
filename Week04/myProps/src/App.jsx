// ./src/App.jsx
import './App.css'
import Button from './components/Button'

function App() {
  return (
    <>
    <h1>[Quiz] props</h1>
      <Button text={"메일"} color="red"/>
      <Button text={"카페"}/>
      <Button text={"블로그"}/>
    </>
  )
}

export default App
