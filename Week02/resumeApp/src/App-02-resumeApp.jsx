// ./src/App.jsx
import './App.css'
import './components/Privacy.jsx'
// 3주차 quiz2 중간고사 문제
function Privacy(props){
  return (
    <>
    <h2>개인정보</h2>
    <p>이름 : {props.name}</p>
    <p>연락처 : {props.phone}</p>
    <p>메일 : {props.email}</p>
    </>
  )
}

function WorkSkills(props) {
  return(
    <>
    <h2>업무 스킬</h2>
    <p>내용: {props.content}</p>
    </>
  )
}

function Career(props) {
  return(
    <>
      <h2>학력과 경력</h2>
      <p>{props.title}</p>
      <p>{props.content}</p>
    </>
  );
}


function Awards(props) {
  return(
    <>
    <h2>수상</h2>
    <p>내용: {props.content}</p>
    </>
  )
}

function App() {
  return (
    <div>
      <h1>이력서</h1>
      <Privacy 
        name="김동진"
        phone="010-4965-7810"
        email="djkim0831@naver.com"
      />
      <WorkSkills content="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Praesentium"/>
      <Career title="학력" content="동양미래대학교" />
      <Career title="경력" content="Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem, ipsum."/>
      <Awards content="Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem, ipsum."/>
    </div>
  )
}

export default App;
