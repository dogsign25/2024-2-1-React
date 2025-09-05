// ./src/App.jsx
import './App.css'
import Privacy from './components/Privacy.jsx'

function App() {
  return (
    <>
      <h1>이력서</h1>
      <Privacy name="김동진" 
          phone="010-4965-7810"  
          email="123123212@naver.com"/>
    </>
  )
}

export default App
