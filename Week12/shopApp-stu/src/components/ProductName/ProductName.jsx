// ./src/components/ProductName.jsx
import React from 'react';
import './productName.css';

function ProductName({productName}) {
    return (
        <div>
            <strong className='product-name'>{productName}</strong>
        </div>
    );
}

export default ProductName;