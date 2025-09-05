// ./src/components/IterationSample.jsx
//데이터제거
//map() concat() filter()
import { useState } from "react"

const IterationSample = () => {
    const [names,setNames] = useState([
        {id:1,text:'눈사람'},
        {id:2,text:'얼음'},
        {id:3,text:'눈'},
        {id:4,text:'바람'},
    ]);
    const [inputText, setInputText] = useState('');
    const [nextId, setNextId] = useState(5);

    const onClick = () => {
        const nextNames = names.concat({
            id:nextId,
            text:inputText
        });
        setNextId(nextId+1);
        setNames(nextNames);
        setInputText('');
    }

    const onRemove = id =>{
        const nextNames = names.filter(name => name.id !== id);
        setNames(nextNames);
    }

    const onChange = e => setInputText(e.target.value);

    const nameList = names.map(name=>(
        <li key={name.id} onDoubleClick={()=> onRemove(name.id)}>
            {name.text}</li>));
    
    
    
    return(
    <>
    <input value={inputText} onChange={onChange} />
    <button onClick={onClick}>추가</button>
        <ul>{nameList}</ul>
    </>
)};

export default IterationSample;



//jsx
//짜시오
//괄호
//1~7주차 시험범위