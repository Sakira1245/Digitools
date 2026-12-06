import React from 'react';
const Stats = () => {
  return (
    <div className="container mx-auto px-4">
      <div className="bg-linear-to-r from-indigo-500 to-purple-500 py-5">
        
        <div className="stats w-full bg-transparent text-white">
          
          <div className="stat place-items-center ">
            
            <div className="stat-value">50K+</div>
            <div className="stat-desc text-white">
              Active Users
            </div>
          </div>

          <div className="stat place-items-center">
            
            <div className="stat-value">200+</div>
            <div className="stat-desc text-white">Premium Tools</div>
          </div>

          <div className="stat place-items-center">
            
            <div className="stat-value">4.9</div>
            <div className="stat-desc text-white">Rating</div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Stats;