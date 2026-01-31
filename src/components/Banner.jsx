import React from 'react'
import leaves from "../images/leaves.png"
import flag from "../images/flag.png"

import banner from "../images/banner.png"

const Banner = () => {
    return (
        <div className='relative bg-[#F7F5EB] h-195 w-480   '>
            <div className='flex  '>
                <img className='absolute -top-25 right-160' src={leaves} alt="" />
                <div className='flex items-center absolute top-40 left-100'>
                    <div className=''>
                        <div className='text-black flex items-center gap-3 '>
                            <img src={flag} alt="davnsdb;sb" />
                            <p>100% genuine Products</p>
                        </div>
                        <div>
                            <h1 className='font-bold text-7xl mt-3 '>Tasty & Healthy <br />
                                organic Food</h1>
                        </div>
                        <div>
                            <button className='py-4 px-8 mt-9 bg-[#80B500] text-white font-bold '>Explore Products</button>
                        </div>
                    </div>
                    <div>
                        <img src={banner} alt="" />

                    </div>


                </div>
            </div>
            
            
      
          
          
    </div>
  )
}

export default Banner