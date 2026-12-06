import React from 'react';
import userImg from '../../assets/Group 6.svg'
import userPackage from '../../assets/ship.svg'
import deployPackage from '../../assets/deploy.svg'

const Steps = () => {
    return (
        <div className='mx-auto container py-28 bg-[#F9FAFC] px-30 md:px-20 lg:px-16'>
            <div className='flex flex-col items-center gap-4 mb-10'>
                <h3 className='font-extrabold text-center text-5xl'>Get Started in 3 Steps</h3>
                <p className='text-[#627382] text-[16px] sm:text-center'>Start using premium digital tools in minutes, not hours.</p>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                <div className="card relative bg-base-100 shadow-sm p-6 rounded-2xl">
                    <div className="card-body">
                        <span className="badge bg-linear-to-r from-indigo-500 to-purple-500 w-10 h-10 rounded-full absolute top-5 right-5 text-white font-bold">01</span>
                        <div className="flex flex-col justify-center items-center text-center">
                            <img src={userImg} alt="" />
                            <h2 className="text-2xl font-bold mt-4">Create Account</h2>
                            <p className='text-[#627382] mt-4'>Sign up for free in seconds. No credit card required to get started.</p>
                        </div>
                    </div>
                </div>
                <div className="card relative bg-base-100 shadow-sm p-6 rounded-2xl">
                    <div className="card-body">
                        <span className="badge bg-linear-to-r from-indigo-500 to-purple-500 w-10 h-10 rounded-full absolute top-5 right-5 text-white font-bold">02</span>
                        <div className="flex flex-col justify-center items-center text-center">
                            <img src={userPackage} alt="" />
                            <h2 className="text-2xl font-bold mt-4">Choose Products</h2>
                            <p className='text-[#627382] mt-4'>Browse our catalog and select the tools that fit your needs.</p>
                        </div>
                    </div>
                </div>
                <div className="card relative bg-base-100 shadow-sm p-6 rounded-2xl">
                    <div className="card-body">
                        <span className="badge bg-linear-to-r from-indigo-500 to-purple-500 w-10 h-10 rounded-full absolute top-5 right-5 text-white font-bold">03</span>
                        <div className="flex flex-col justify-center items-center text-center">
                            <img src={deployPackage} alt="" />
                            <h2 className="text-2xl font-bold mt-4">Start Creating</h2>
                            <p className='text-[#627382] mt-4'>Download and start using your premium tools immediately.</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Steps;