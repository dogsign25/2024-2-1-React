import React from 'react';

function Awards(props) {
    return (
        <div>
            <h2>수상경력</h2>
            <p>{props.awards}</p>
        </div>
    );
}

export default Awards;