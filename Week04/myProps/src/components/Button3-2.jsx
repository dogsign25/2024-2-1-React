// ./src/components/Button.jsx
import React from 'react'

const Button = ({text, color}) => {
    return(
        <>
        <button style={ { color } }>{text}</button>
        </>
    )
}

export default Button;