import React from 'react'
import logo from "../images/logo.png"
import love from "../images/love.png"
import human from "../images/human.png"
import cart from "../images/cart.png"


const Navbar = () => {
  return (
      <div className=' w-480 h-13.75 flex  justify-center items-center py-14'>
          <div className=' w-291 flex justify-between items-center text-black   '>
              <div >
                  <img src={logo} alt="" />
              </div>
              <div >
                  <ul className='flex justify-between items-center gap-6 font-bold text-[17px] ' >
                      <li className='text-green-500'><a href="">Home</a></li>
                      <li><a href="">About</a></li>
                      <li><a href="">Shop</a></li>
                      <li><a href="">Pages</a></li>
                      <li><a href="">Blog</a></li>
                      <li><a href="">Contact</a></li>
                  </ul>
              </div>
              <div className='flex justify-between items-center' >
                  <img src={love} alt="" />
                  <img src={human} alt="" />
                  <img src={cart} alt="" />
              </div>
              <div>
                  <button className='py-4 px-8 bg-[#80B500] text-white font-bold '>GET A QUATE</button>
              </div>
              
          </div>
    </div>
  )
}

export default Navbar