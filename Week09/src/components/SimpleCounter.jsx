import React, { useState } from 'react';

function SimpleCounter() {
    const [count , setCount] = useState(0);
    const handleCountUp = () => {
        setCount(count + 1);
    }
    return (
        <>
          <div>{count}</div>
          <button onClick={handleCountUp}>Up</button>  
        </>
    );
}

export default SimpleCounter;