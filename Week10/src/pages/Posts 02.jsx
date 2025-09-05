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
        <div className="container">
            <div className="mb-3">
                <label className="form-label">Title</label>
                <input className="form-control" value={title} onChange={(e)=>{
                    setTitle(e.target.value)
                }}/>
                <br />
                <label className="form-label">Body</label>
                <textarea value={body} className="form-control"
                rows="20" onChange={(e)=>{
                    setBody(e.target.value)
                }}/>
                <br />
                <button className="btn btn-primary" onClick={onSubmit}>Post</button>
            </div>
        </div>
    );
}

export default Posts;