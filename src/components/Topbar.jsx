import React from 'react'

import { CiLocationOn } from "react-icons/ci";
import { MdEmail } from "react-icons/md";

import flag from "../images/flag.png"


const Topbar = () => {
  return (
      <div className='bg-[#0A472E] w-480 h-13.75 flex  justify-center items-center text-white  '>
          <div className='w-291 flex justify-between items-center  '>
                            <div className='flex justify-between items-center'>
                                <div className='flex justify-between items-center' >
                                        <CiLocationOn className='text-green-700' />
                                        <p className='px-2'>254 Lillian, Holbrook</p>
                                    </div>
                                    <div className='px-2'>|</div>
                                    <div className='flex items-center'>
                                        <MdEmail className='text-green-700' />
                                        <p className='px-2'>info@santizex-site.com</p>
                                    </div>
                                </div>
                            <div className='flex justify-between items-center'>
                                <div className='flex justify-between items-center' >
                                        
                                    <p className='px-2'>facebook - behance - interest</p>
                                    </div>
                                    <div className='px-2'>|</div>
                                    <div className='flex items-center'>
                                        <img src={flag} alt="" />
                                        <p className='px-2'>EN</p>
                                    </div>
                                </div>
                            </div>
    </div>
  )
}

export default Topbar