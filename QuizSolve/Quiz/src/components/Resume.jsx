import React from 'react';

function Resume(props) {
    return (
        <div>
            <h1>{props.name} 자기소개서</h1>
            <h1>안녕하세요</h1>
            <h2>취미 : {props.hobby}</h2>
            <h2>좋아하는 음식 : {props.food}</h2>
            <h2>좋아하는 색 : 
                <span style={{color : props.color}}>{props.color}</span>
            </h2>
        </div>
    );
}

export default Resume;