// ./src/components/LoginForm.jsx
import React,{useState} from 'react';


function LoginForm() {
    const [domain,setDomain]=useState("kakao.com");
    const domains = ['naver.com','gmail.com','hanmail.com'];
    const [id,setId] = useState('');
    const onChangeDomain=(e)=>{
        setDomain(e.target.value);
    };

    return (
        <div>
            <input type="text" value={id} 
            onChange={(e)=> setId(e.target.value)}/>
            {domain ===''?null:<span>@</span>}
            <select value={domain}
            onChange={onChangeDomain}>
                {domains.map( (d)=>{
                    return <option key={d} value={d}>{d}</option>
                })}
                <option value="">직접입력</option>
            </select>
            <br />
            <input type="password" />
            <br/>
            <button>로그인</button> 
        </div>
    );
}

export default LoginForm;