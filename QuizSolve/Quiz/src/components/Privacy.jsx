// ./src/components/Privacy.jsx

function Privacy(props){
    return(
        <>
        <section>
            <h2>개인정보</h2>
            <p style={{color:'green'}}>이름 : {props.name}</p>
            <p>연락처 : {props.phone}</p>
            <p>이메일 : {props.email}</p>
        </section>
        </>
    )
}

export default Privacy;