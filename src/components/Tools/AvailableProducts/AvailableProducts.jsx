import React, { useState } from 'react';
import Cart from '../../ui/Cart';

const AvailableProducts = ({ products, setCart, cart, selectedProducts, setSelectedProducts, setTotalPrice, totalPrice }) => {

    return (
        <div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10'>
                {
                    products.map(product => {
                        return <Cart key={product.id} product={product} cart={cart} setCart={setCart} selectedProducts={selectedProducts} setSelectedProducts={setSelectedProducts} setTotalPrice={setTotalPrice} totalPrice={totalPrice}></Cart>
                    })
                }
            </div>

        </div>
    );
};

export default AvailableProducts;