import React from 'react';

const Workflow = () => {
    return (
        <div className='mx-auto container md:px-24 sm:px-20 px-48 lg:px-16 bg-linear-to-r from-indigo-500 to-purple-500 py-30 text-white'>
            <h3 className='font-extrabold text-center text-[40px]'>Ready to Transform Your Workflow?</h3>
            <p className='text-center text-[16px] mt-4'>Join thousands of professionals who are already using Digitools to work smarter. <br /> Start your free trial today.</p>

            <div className='flex flex-row items-center justify-center mt-10 gap-4'>
                <button className="btn rounded-full bg-white shadow-none">
                    <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-500 to-purple-500">
                        Explore Products
                    </span>
                </button>
                <button className='btn btn-outline border border-white text-white rounded-full shadow-none'>View Pricing</button>
            </div>
            <p className='text-center mt-4'>14-day free trial • No credit card required • Cancel anytime</p>
        </div>
    );
};

export default Workflow;