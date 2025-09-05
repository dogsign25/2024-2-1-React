// ./src/components/ContextSample.jsx
import React from 'react';

function ContextSample() {
    return (
        <div>
                 
        </div>
    );
}

const HelloProps = (props) => {
    const id=props.value.id;
    const name=props.value.name;
    return (
        <div>
            <h2>{id}</h2>
            <strong>{name}</strong>
            
        </div>
    );
};

const HelloPropsTwo = (props) => {
    const id=props.value.id;
    const name=props.value.name;
    return (
        <div>
            <h2>Two: {id}</h2>
            <strong>Two: {name}</strong>

        </div>
    );
};

export default ContextSample;