import React from 'react';
import './Footer.css'
import footerImg from '../../assets/logo-footer.png';

const Footer = () => {
    return (
        <div className=' mt-[150px] md:mt-[378px] bg-[#06091A]'>

            <div className='p-4 border-2 border-white max-w-[1320px] mx-auto relative top-[-125px] bg-[#3a373718] rounded-[24px]'>
                <div className=' bg-image rounded-[24px] border border-gray-400 shadow-2xl text-center py-[88px] '>
                    <h1 className='font-bold text-[32px] '>Subscribe to our Newsletter</h1>
                    <p>Get the latest updates and news right in your inbox!</p>
                    <div className='flex flex-col md:flex-row justify-center items-center gap-6 mt-6'>
                        <input type="email" placeholder="Enter your email" className="input" />
                        <button className='py-[10px] px-[30px] font-bold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-[12px] '>Subscribe</button>
                    </div>
                </div>
            </div>

            <div>
                <img className='block mx-auto' src={footerImg} alt="" />


                <div className='grid max-w-[1320px] mx-auto grid-cols-1 md:grid-cols-3 gap-10 md:gap-[177px] text-white mt-[64px] text-center md:text-left mb-[72px]'>
                    <div>
                        <h2 className='text-[18px]'>About Us</h2>
                        <p className='text-[#ffffff80] my-3'>We are a passionate team dedicated to providing the best services to our customers.</p>
                    </div>
                    <div>
                        <h2 className='text-[18px]'>Quick Links</h2>
                        <ul className='text-[#ffffff80] my-3'>
                            <li>Home</li>
                            <li>Services</li>
                            <li>About</li>
                            <li>Contact</li>
                        </ul>
                    </div>
                    <div>
                        <h1 className='text-[18px]'>Subscribe</h1>
                        <p className='text-[#ffffff80] my-3'>Subscribe to our newsletter for the latest updates.</p>

                        <div className="join">
                            <input type='email' className="input join-item rounded-l-full text-black" placeholder="Enter your email" />
                            <button className="btn join-item rounded-r-full bg-gradient-to-r from-indigo-500 from-10% via-sky-500">Subscribe</button>
                        </div>
                    </div>

                </div>
                <div className='text-center py-8 text-white border-t border-gray-300'>
                    <h2>@2024 Your Company All Rights Reserved.</h2>
                </div>
            </div>
        </div>
    );
};

export default Footer;