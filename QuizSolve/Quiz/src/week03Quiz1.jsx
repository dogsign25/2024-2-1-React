// ./src/App.jsx
import './App.css'
import Career from './components/Career.jsx'
import Privacy from './components/Privacy.jsx'
import WorkSkills from './components/WorkSkills.jsx'
import Awards from './components/Awards.jsx' 

function App() {
  return (
    <>
      <h1>이력서</h1>
      <Privacy name="김동진" 
          phone="010-4965-7810"  
          email="123123212@naver.com"/>
      <WorkSkills content="123"/>
      <Career title="학력" content="동미대" />
      <Career title="경력" content="광명대장" />
      <Awards awards="고창 3위"/>
    </>
  )
}

export default App
