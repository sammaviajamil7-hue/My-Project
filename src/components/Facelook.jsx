import React from 'react'
import itteam from '../assets/itteam.jpg'
const Facelook = () => {
  return (
    <div className="relative h-screen">

      <img
        src={itteam}
        className="absolute inset-0 w-full h-full object-cover"
        alt="IT Team"
      />

      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 flex-col flex items-center gap-6 pt-8 h-full">
        <h1 className="text-orange-400 text-6xl font-bold">
          Welcome to QTO House
        </h1>
        <p className="text-2xl font-bold mt-4 text-white">
          "Mastering the Art of Accurate Construction Estimates & Detailed Quantity Take-Offs, On Schedule & Within Your Financial Blueprint"
        </p>
      </div>
    </div>
  )
}
export default Facelook