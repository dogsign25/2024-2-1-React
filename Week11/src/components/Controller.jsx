// .src/components/Controller.jsx
import React from 'react';

function Controller({onCountHandle}) {

    return (
        <div>
            <button onClick={()=> onCountHandle(-1)}>-1</button>
            <button onClick={()=> onCountHandle(-10)}>-10</button>
            <button onClick={()=> onCountHandle(-100)}>-100</button>
            <button onClick={()=> onCountHandle(100)}>+100</button>
            <button onClick={()=> onCountHandle(10)}>+10</button>
            <button onClick={()=> onCountHandle(1)}>+1</button>
        </div>
    );
}

export default Controller;