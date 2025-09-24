import React from 'react';
import './Banner.css'
import bannerImg from '../../assets/banner-main.png'

const Banner = () => {
    return (
        <div  className='mt-[24px] mb-[88px] py-[64px] text-center banner-bg rounded-[24px]'>
         
               <div className='space-y-[24px]'>
                 <img className='block mx-auto' src={bannerImg} alt="" />

                <h1 className='banner-heading font-bold text-white'>Assemble Your Ultimate Dream 11 Cricket Team</h1>
                <p className='text-white'>Beyond Boundaries Beyond Limits</p>
                <span className='p-2 border-2 border-[#E7FE29] rounded-[12px] inline-block'>
                    <button className="btn bg-[#E7FE29] rounded-[12px]">Claim Free Credit</button>
                </span>
               </div>
            
        </div>
    );
};

export default Banner;