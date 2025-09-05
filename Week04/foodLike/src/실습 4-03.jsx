// ./src/App.jsx
import './App.css'

function Potato(){
  return(
    <h3>I like potato</h3>
  )
}

function Food(props){
  return(
    <h3>I like {props.fav}</h3>
  )
}

function App() {
  return (
    <div>
      <h1>Hello React!!!</h1>
      <Food fav = "Kimchi" />
      <Food fav = "Ramen" />
      <Food fav = "Samgiopsal" />
      <Food fav = "Chukumi" />
    </div>
  )
}

export default App
