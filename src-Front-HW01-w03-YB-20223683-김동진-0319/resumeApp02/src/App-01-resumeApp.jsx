// ./src/App.jsx
import './App.css'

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

function App() {
  return (
    <div>
      <h1>이력서</h1>
      <Privacy 
        name="김동진"
        phone="010-4965-7810"
        email="djkim0831@naver.com"
      />
    </div>
  )
}

export default App;
