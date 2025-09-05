// ./src/components/Body.jsx
import React from 'react';

function Body({name,location,favorList}) {
    return (
        <div>
            <p>{name}은 {location}에 거주합니다</p>
            <p>{favorList.length} 개의 음식을 좋아합니다</p>
        </div>
    )
}

export default Body;