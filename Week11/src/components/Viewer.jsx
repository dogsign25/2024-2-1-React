// .src/components/Viewer.jsx
import React from 'react';


function Viewer({number}) {
    
    return (
        <div>
            <div>현재 카운트:</div>
            <h1>{number}</h1>
        </div>
    );
}

export default Viewer;