// ./src/pages/HomePage/HomePage.jsx
import React from 'react';
import {data} from '../../database/data.jsx';
import ProductCard from '../../components/ProductCard/ProductCard.jsx';
import './homePage.css';

function HomePage() {
    console.log(data);
    return (
        <main className='product'> 
           <ul className='product-list'>
            {data.map(item => (
                <ProductCard id={item.id} productName={item.productName} 
                price={item.price} thumbnailImg={item.thumbnailImg}/>
            ))}
           </ul>
           <a className='link-btn cart-link' href="#"></a>
        </main>
    );
}

export default HomePage;