import React, {useState} from 'react';
import axios from 'axios';

function Posts() {
    const [title,setTitle] = useState('');
    const [body,setBody] = useState('');

    const onSubmit =()=>{
        axios.post('http://localhost:3001/posts',{
            title: title,
            body : body,
        });
        setTitle('');
        setBody('');
    }

    return (
        <div>
            <div>
                <label>Title</label>
                <input value={title} onChange={(e)=>{
                    setTitle(e.target.value)
                }}/>
                <br />
                <label>Body</label>
                <textarea value={body}
                rows="20" onChange={(e)=>{
                    setBody(e.target.value)
                }}/>
                <br />
                <button onClick={onSubmit}>Post</button>
            </div>
        </div>
    );
}

export default Posts;