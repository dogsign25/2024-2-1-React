// ./src/components/Register.jsx
import React, { useState } from 'react';
/*회원가입 폼 화면 만들기 <input />
1.이름     name text
2.생년월일  birth date
3.국적     country select
4.자기소개  bio textarea
*/
function Register(props) {
    const [name,setName] = useState("");
    const [birth,setBirth] = useState("");
    const [country,setCountry] = useState("");
    const [bio,setBio] = useState("");

    //이름
    const onChangeName=(e)=>{
        setName(e.target.value);  
    };
    //생년월일
    const onChangeBirth=(e)=>{
        setBirth(e.target.value);  
    };
    //국가
    const onChangeCountry=(e)=>{
        setCountry(e.target.value);  
    };
    //자기소개
    const onChangeBio=(e)=>{
        setBio(e.target.value);  
    };
    return (
        <div>
            <input value={name} onChange={onChangeName}/> {name}<br/><br/>
            <input type='date' value={birth} onChange={onChangeBirth}/> {birth}<br/><br/>
            <select value={country} onChange={onChangeCountry}>
                <option value="kr">한국</option>
                <option value="uk">영국</option>
                <option value="us">미국</option>
            </select>{input.country}<br/><br/>
            <textarea value={bio} onChange={onChangeBio}></textarea>{bio}<br/><br/>
        </div>
    );
}

export default Register;
