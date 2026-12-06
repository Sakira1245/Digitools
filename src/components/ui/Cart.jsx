import React from 'react';
import { useState } from "react";
import { toast } from 'react-toastify';

const Cart = ({ product, setCart, cart, setSelectedProducts, selectedProducts, setTotalPrice, totalPrice }) => {

    const [isSelected, setIsSelected] = useState(false);

    const handleCart = () => {
        setIsSelected(true);
        setCart((prev) => prev + 1);
        setSelectedProducts([...selectedProducts, product]); //previous plus new player
        setTotalPrice(totalPrice + product.price);
        toast.success("Product is Added to Cart!");
    };

    const badgeStyles = {
        "Most Popular": "badge-soft badge-accent",
        "Popular": "badge-primary badge-soft",
        "New": "badge-accent badge-soft",
        "Best Seller": "badge-warning badge-soft",
        "Recommended": "badge-secondary badge-soft",
        "Best Value": "badge-soft badge-info"
    }

    return (
        <div>
            <div key={product.id} className="w-full h-full card border border-[#F2F2F2] relative bg-base-100 shadow-sm rounded-2xl">
                <div className="card-body">
                    <div className="flex flex-col justify-between">
                        <img className='w-min h-min mb-4' src={import.meta.env.BASE_URL + product.icon.replace(/^\//, "")} alt="" />
                        {
                            product.tag ? (
                                <div className={`badge absolute rounded-full right-2 top-2 ${badgeStyles[product.tag] ?? "badge-neutral"}`}>
                                    {product.tag}
                                </div>
                            ) : null
                        }

                        <h2 className="text-2xl font-bold text-[#101727]">{product.name}</h2>
                        <span className="text-[16px] mt-4 text-[#627382] font-normal">{product.description}</span>
                    </div>
                    <p className="text-[#101727] font-bold text-2xl">
                        ${product.price}
                        <span className="text-[#627382] font-normal text-[16px]">/Mo</span>
                    </p>

                    <ul className="mt-6 flex flex-col gap-2 text-xs">
                        {product.features?.map((feature) => (
                            <li key={feature}>
                                <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                <span className="font-medium text-[#627382]">{feature}</span>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-6">
                        <button onClick={handleCart} className={`btn text-white font-bold rounded-full ${isSelected === true ? "btn-success w-full shadow-none" : "bg-linear-to-r from-indigo-500 to-purple-500 btn-block"}`}>{isSelected === true ? "✓ Added to Cart!" : "Buy Now"}</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;