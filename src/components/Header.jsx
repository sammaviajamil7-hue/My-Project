import React from 'react'
import logo from '../assets/logo.png'
import { HiHome, HiUser, HiBriefcase, HiFolder } from "react-icons/hi";
const Header = () => {
  return (
    <div className='flex justify-between p-8'>
      <div className="flex items-center">
        <img src={logo} />
      </div>
      <div className="flex text-white">
        <ul className="flex gap-10 p-4 font-bold">
          <li className="flex items-center gap-1"><HiHome className="text-orange-500"/>Home</li>
          <li className="flex items-center gap-1"><HiUser className="text-orange-500"/>About</li>
          <li className="flex items-center gap-1"><HiFolder className="text-orange-500"/>Projects</li>
          <li className="flex items-center gap-1"><HiBriefcase className="text-orange-500"/>Careers</li>
        </ul>
      </div>

    </div>
  )
}

export default Header
