import React from 'react';

const Pricing = () => {
    return (
        <div className='mx-auto container md:px-24 px-30 lg:px-16 py-20'>
            <div className='flex flex-col items-center gap-4 mb-10'>
                <h3 className='font-extrabold text-5xl text-center'>Simple, Transparent Pricing</h3>
                <p className='text-[#627382]'>Choose the plan that fits your needs. Upgrade or downgrade anytime.</p>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7'>
                <div className="card bg-base-100 shadow-sm rounded-2xl">
                    <div className="card-body">
                        <div className="flex flex-col justify-between">
                            <h2 className="text-2xl font-bold text-[#101727]">Starter</h2>
                            <span className="text-[16px] text-[#627382] font-normal">Perfect for getting started</span>
                        </div>
                        <p className="text-[#101727] font-bold text-[40px]">
                            $0
                            <span className="text-[#627382] font-normal text-[20px]">/month</span>
                        </p>

                        <ul className="mt-6 flex flex-col gap-2 text-xs">
                            <li>
                                <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                <span className='font-medium text-[#627382]'>Access to 10 free tools</span>
                            </li>
                            <li>
                                <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                <span className='font-medium text-[#627382]'>Basic templates</span>
                            </li>
                            <li>
                                <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                <span className='font-medium text-[#627382]'>Community support</span>
                            </li>
                            <li>
                                <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                <span className='font-medium text-[#627382]'>1 project per month</span>
                            </li>
                        </ul>
                        <div className="mt-6">
                            <button className="btn bg-linear-to-r from-indigo-500 to-purple-500 btn-block text-white font-bold rounded-full">Get Started Free</button>
                        </div>
                    </div>
                </div>
                <div className="card bg-base-100 shadow-sm bg-linear-to-r from-indigo-500 to-purple-500 rounded-2xl">
                    <span className="badge text-sm bg-[#FEF3C6] rounded-full text-[#BB4D00] absolute -top-3 left-1/2 -translate-x-1/2">
                        Most Popular
                    </span>
                    <div className="card-body">
                        <div className="flex flex-col justify-between">
                            <h2 className="text-2xl text-white font-bold">Pro</h2>
                            <span className="text-[16px] text-white font-normal">Best for professionals</span>
                        </div>
                        <p className="text-white font-bold text-[40px]">
                            $29
                            <span className="text-white font-normal text-[20px]">/Month</span>
                        </p>

                        <ul className="mt-6 flex flex-col gap-2 text-xs text-white">
                            <li>
                                <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                <span className='font-medium'>Access to all premium tools</span>
                            </li>
                            <li>
                                <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                <span className='font-medium'>Unlimited templates</span>
                            </li>
                            <li>
                                <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                <span className='font-medium '>Priority support</span>
                            </li>
                            <li>
                                <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                <span className='font-medium'>Unlimited projects</span>
                            </li>
                            <li>
                                <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                <span className='font-medium'>Cloud sync</span>
                            </li>
                            <li>
                                <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                <span className='font-medium'>Advanced analytics</span>
                            </li>

                        </ul>
                        <div className="mt-6">
                            <button className="btn btn-block font-bold rounded-full bg-white shadow-none">
                                <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-500 to-purple-500">
                                    Get Started Free
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
                <div className="card bg-base-100 shadow-sm rounded-2xl">
                    <div className="card-body">
                        <div className="flex flex-col justify-between">
                            <h2 className="text-2xl font-bold text-[#101727]">Enterprise</h2>
                            <span className="text-[16px] text-[#627382] font-normal">For teams and businesses</span>
                        </div>
                        <p className="text-[#101727] font-bold text-[40px]">
                            $99
                            <span className="text-[#627382] font-normal text-[20px]">/Month</span>
                        </p>

                        <ul className="mt-6 flex flex-col gap-2 text-xs">
                            <li>
                                <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                <span className='font-medium text-[#627382]'>Everything in Pro</span>
                            </li>
                            <li>
                                <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                <span className='font-medium text-[#627382]'>Team collaboration</span>
                            </li>
                            <li>
                                <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                <span className='font-medium text-[#627382]'>Custom integrations</span>
                            </li>
                            <li>
                                <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                <span className='font-medium text-[#627382]'>Dedicated support</span>
                            </li>
                            <li>
                                <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                <span className='font-medium text-[#627382]'>SLA guarantee</span>
                            </li>
                            <li>
                                <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                <span className='font-medium text-[#627382]'>Custom branding</span>
                            </li>

                        </ul>
                        <div className="mt-6">
                            <button className="btn bg-linear-to-r from-indigo-500 to-purple-500 btn-block text-white font-bold rounded-full">Get Started Free</button>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    );
};

export default Pricing;