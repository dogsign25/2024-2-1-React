// ./src/components/ProductCard.jsx
import {useRef} from 'react';
import ProductImage from '../ProductImage/ProductImage.jsx';
import ProductName from '../ProductName/ProductName.jsx';
import ProductPrice from '../ProductPrice/ProductPrice.jsx';
import './productCard.css';

function ProductCard({productName, price, thumbnailImg}) {
    const likeBtn = useRef();
    const handleLikeClick = (e) => {
        e.currentTarget.classList.toggle('on');
    };

    return (
    
            <li className='product-item'>
                <div className='product-img'>
                    <ProductImage thumbnailImg={thumbnailImg}
                                    productName={productName}
                                    />
                </div>
                <ProductName productName={productName}/>
                <button className='like-btn' ref={likeBtn}
                onClick={handleLikeClick}></button>
                <div><ProductPrice price={price}/></div>
            </li>
        
    );
}

export default ProductCard;