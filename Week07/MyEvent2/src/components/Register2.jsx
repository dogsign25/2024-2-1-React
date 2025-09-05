// ./src/components/Register.jsx
import React, { useState } from 'react';
/*회원가입 폼 화면 만들기 <input />
1.이름     name text
2.생년월일  birth date
3.국적     country select
4.자기소개  bio textarea
*/
function Register(props) {
    const [input,setInput] = useState({
        name:"",
        birth:"",
        country:"",
        bio:"",
    })

    //이름
    const onChangeName=(e)=>{
        setInput({
            ...input,
            name : e.target.value,
        });  
    };
    //생년월일
    const onChangeBirth=(e)=>{
        setInput({
            ...input,
            birth : e.target.value,
        });  
    };
    //국가
    const onChangeCountry=(e)=>{
        setInput({
            ...input,
            country : e.target.value,
        });  
    };
    //자기소개
    const onChangeBio=(e)=>{
        setInput({
            ...input,
            bio : e.target.value,
        });  
    };
    return (
        <div>
            <input value={input.name} onChange={onChangeName}/> {input.name}<br/><br/>
            <input type='date' value={input.birth} onChange={onChangeBirth}/> {input.birth}<br/><br/>
            <select value={input.country} onChange={onChangeCountry}>
                <option value="kr">한국</option>
                <option value="uk">영국</option>
                <option value="us">미국</option>
            </select>{input.country}<br/><br/>
            <textarea value={input.bio} onChange={onChangeBio}></textarea>{input.bio}<br/><br/>
        </div>
    );
}

export default Register;
