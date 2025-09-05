// ./src/App.jsx
import {useState} from "react";
import './App.css'

function App() {
  const productList = {
    products: [
      {
        title: "무릎 담요",
        price: 17500,
        id: 101,
      },
      {
        title: "노트북 파우치",
        price: 29000,
        id: 102,
      },
      {
        title: "스티커북",
        price: 29000,
        id: 103,
      },
      {
        title: "키링",
        price: 29000,
        id: 104,
      },
    ],
};
  return (
    <>
  {productList.products.map((item, idx)=>(
    <li key={item.id} style={{listStyle:"none"}}>
      <h2>{idx + 1 } { item.title}</h2>
      <span>{`${item.price}원`}</span>
    </li>
  )

  )}
    </>
  )
}
export default App
