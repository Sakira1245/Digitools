import React from 'react';
import heroImg from '../../assets/96140 1.svg'
import demoImg from '../../assets/Play.svg'

const Hero = () => {
    return (
        <div className='mx-auto w-11/12 lg:px-5 px-10 mb:0 sm:mb-12 md:mb-14'>
            <div className="hero min-h-screen mx-auto">
                <div className="hero-content flex-col lg:flex-row-reverse gap-14">
                    <img
                        alt="Tailwind CSS hero component"
                        src={heroImg}
                        className="max-w-sm rounded-lg shadow-2xl"
                    />
                    <div>
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-[#101727] leading-20">Supercharge Your Digital Workflow</h1>
                        <p className="py-6 text-[#627382] text-lg font-regular leading-5">
                            Access premium AI tools, design assets, templates, and productivity software—all in one place. Start creating faster today.
                        </p>
                        <div className='flex flex-row gap-4'>
                            <button className="btn bg-linear-to-r from-indigo-500 to-purple-500 text-white font-bold rounded-full">Explore Products</button>
                            <button className="btn btn-outline btn-primary rounded-full"><img src={demoImg} alt="Play" />Watch Demo</button>
                        </div>

                    </div>
                </div>
            </div>

        </div>
    );
};

export default Hero;