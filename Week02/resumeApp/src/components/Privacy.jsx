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

  export default Privacy;