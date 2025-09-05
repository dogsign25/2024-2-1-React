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
    const onChange=(e)=>{
        setInput({
            ...input,
            [e.target.name] : e.target.value,
        });  
    };
    
    return (
        <div>
            <input name='name' value={input.name} onChange={onChange}/> {input.name}<br/><br/>
            <input name='birth' type='date' value={input.birth} onChange={onChange}/> {input.birth}<br/><br/>
            <select name='country' value={input.country} onChange={onChange}>
                <option value="kr">한국</option>
                <option value="uk">영국</option>
                <option value="us">미국</option>
            </select>{input.country}<br/><br/>
            <textarea name='bio' value={input.bio} onChange={onChange}></textarea>{input.bio}<br/><br/>
        </div>
    );
}

export default Register;
