import React from 'react';
import cartImg from '../../../assets/cart.svg'
import { useState } from 'react';
import { toast } from 'react-toastify';

const SelectedProducts = ({ selectedProducts, setSelectedProducts, cart, setCart, setTotalPrice, totalPrice }) => {

    const handleDeletedSelectedProduct = (product) => {
        setSelectedProducts((prev) => prev.filter((item) => item.id !== product.id));
        setTotalPrice((prev) => prev - product.price);
        setCart((prev) => prev - 1);
        toast.error("Product is Removed from Cart!");
    }

    const handleCheckout = () => {
        toast.success("Checkout Successful!");
        setCart(0);
        setSelectedProducts([]);
        setTotalPrice(0);
    }

    return (
        <div>
            <div className='p-10 rounded-2xl border-2 border-[#F2F2F2] mt-10'>
                <h3 className='font-bold text-[#101727] text-2xl'>Your Cart</h3>
                {selectedProducts.length === 0 ? (
                    <div className='p-20 flex flex-col items-center'>
                        <img className='w-max h-max' src={cartImg} alt="" />
                        <p className='mt-4 text-[#627382]'>Your cart is empty</p>
                    </div>
                ) : (
                    <div>
                        {selectedProducts.map((product) => (
                            <div key={product.id} className='bg-[#F9FAFC] flex flex-row gap-4 p-5 rounded-2xl mt-6'>
                                <img className='w-min h-min' src={import.meta.env.BASE_URL + product.icon.replace(/^\//, "")} alt="" />
                                <div className='w-full'>
                                    <h3 className='text-[#101727] font-semibold text-[20px]'>{product.name}</h3>
                                    <p className='text-[#627382] text-[16px]'>{product.description}</p>
                                </div>
                                <button onClick={() => handleDeletedSelectedProduct(product)} className='btn btn-ghost text-[#FF3980] font-bold'>Remove</button>
                            </div>
                        ))}

                        <div className='flex flex-row justify-between mt-6'>
                            <p className='text-[#627382]'>Total:</p>
                            <p className='font-bold text-[#101727]'>${totalPrice}</p>
                        </div>
                        <button onClick={handleCheckout} className="btn mt-6 bg-linear-to-r from-indigo-500 to-purple-500 btn-block text-white font-bold rounded-full">Proceed to Checkout</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SelectedProducts;