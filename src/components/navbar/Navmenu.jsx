import React from 'react'

import { FiUser } from "react-icons/fi";
import { BsBoxSeam } from "react-icons/bs";
import { BsHandbag } from "react-icons/bs";


const Navmenu = ({ showNav, navMenuController }) => {

  const accountNavItems = [
    {
      title: "Orders",
      icon : BsBoxSeam,
      path: "/orders"
    },
    {
      title: "Bag",
      icon : BsHandbag,
      path: "/bag"
    },
    {
      title: "Sign In",
      icon : FiUser,
      path: "/account"
    },
  ]

  return (
    <div className={`fixed inset-0 bg-[#f9f9f9c0] backdrop-blur-lg pt-[10vh] px-[3vw] ${showNav ? "translate-x-0" : "translate-x-full"} transition-all duration-700 ease-in-out z-[998] flex flex-col justify-between pb-[30vw]`} id='mobile-nav-menu'>
      <nav className='flex flex-col gap-[4vw] uppercase text-[7vw] leading-none'>
        <span onClick={navMenuController}>Home</span>
        <span onClick={navMenuController}>Shop</span>
        <span onClick={navMenuController}>Collection</span>
        <span onClick={navMenuController}>About</span>
        <span onClick={navMenuController}>Contact Us</span>
      </nav>
    </div>
  )
}

export default Navmenu