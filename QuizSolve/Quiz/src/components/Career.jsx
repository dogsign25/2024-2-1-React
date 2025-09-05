import React from 'react';

function Career(props) {
    return (
        <div>
            <h2>학력과 경력</h2>
            <p>{props.title}사항</p>
            <p>{props.content}</p>
        </div>
    );
}

export default Career;