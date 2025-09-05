function Main() {
    const number = 10;
    return (
      <main>
        <h1>main</h1>
        <h2>{number}</h2>
        <h2>{number + 11}</h2>
        <h2>{number%2===0 ? "짝수":"홀수"}</h2>
      </main>
    )
  }
  
  export default Main;
  