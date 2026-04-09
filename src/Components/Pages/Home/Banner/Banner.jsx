import React from 'react';
import bookImage from "../../../../assets/pngwing 1.png"

const Banner = () => {
    return (
        <div>
            <div className="hero bg-base-200 min-h-[70vh] container mx-auto my-10 rounded-2xl">
  <div className="hero-content flex-col lg:flex-row-reverse w-full justify-between">
    <img
      src={bookImage}
      className=" rounded-lg"
    />
    <div className='space-y-10'>
      <h1 className="text-6xl font-bold leading-20">Books to freshen <br /> up your bookshelf</h1>
      
      <button className="btn btn-success text-white">Get Started</button>
    </div>
  </div>
</div>
        </div>
    );
};

export default Banner;