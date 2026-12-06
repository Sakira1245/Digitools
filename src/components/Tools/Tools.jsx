import React, { use, useState } from 'react';
import AvailableProducts from './AvailableProducts/AvailableProducts';
import SelectedProducts from './SelectedProducts/SelectedProducts';
import Cart from '../ui/Cart';

const Tools = ({ productsPromise, setCart, cart, setTotalPrice, totalPrice }) => {
    const products = use(productsPromise);

    // using state for the buttons products and cart

    const [selectedType, setSelectedType] = useState("available");
    const [selectedProducts, setSelectedProducts] = useState([]);

    return (
        <div className='mx-auto container py-30 px-30 md:px-20 lg:px-16'>
            <div className='flex flex-col justify-center items-center gap-4'>
                <h3 className='text-5xl text-center font-extrabold'>Premium Digital Tools</h3>
                <p className='text-[#627382] leading-5 text-[16px] text-center'>Choose from our curated collection of premium digital products designed <br className='block sm:hidden' /> to boost your productivity and creativity.</p>
                <div className="join rounded-full overflow-hidden border-[#F6F6F6] border join-horizontal">
                    <button onClick={() => setSelectedType("available")} className={`btn join-item bg-linear-to-r ${selectedType === "available" ? "from-indigo-500 to-purple-500 text-white" : "btn-ghost"}`}>Products</button>
                    <button onClick={() => setSelectedType("selected")} className={`btn join-item bg-linear-to-r ${selectedType === "selected" ? "from-indigo-500 to-purple-500 text-white" : "btn-ghost"}`}>Cart ({selectedProducts.length})</button>
                </div>
            </div>

            <div className={selectedType === "available" ? "" : "hidden"}>
                <AvailableProducts products={products} setCart={setCart} cart={cart} selectedProducts={selectedProducts} setSelectedProducts={setSelectedProducts} setTotalPrice={setTotalPrice} totalPrice={totalPrice} />
            </div>

            <div className={selectedType === "selected" ? "" : "hidden"}>
                <SelectedProducts selectedProducts={selectedProducts} setCart={setCart} setTotalPrice={setTotalPrice} totalPrice={totalPrice} setSelectedProducts={setSelectedProducts} />
            </div>
        </div>
    );
};

export default Tools;