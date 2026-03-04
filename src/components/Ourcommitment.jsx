import React from 'react'
import comit from '../assets/comit.jpeg'
import {FaHammer, FaClock, FaTrophy, FaTools, FaThumbsUp} from "react-icons/fa";
const Ourcommitment = () => {
  return (
    <div  className='bg-white h-full w-full'> 
        <div>
             <h1 className='text-black flex justify-center text-6xl font-black underline decoration-orange-500 underline-offset-8'>Our Commitment To Value</h1>
             <div className="flex items-center gap-30 mb-20 pl-50 pt-10">
                       <div className="flex-1">
                         <img
                           src={comit}
                           alt="Our Team"
                           className="rounded-xl shadow-lg"
                         />
                       </div>
                       <div className="flex-1 pr-50">
                         <h2 className="text-4xl  font-bold mb-4">
                           Selecting QTO House: A Decision for Excellence:
                         </h2>
                         <p className="text-xl text-gray-700">
                           Join hands with QTO House, where we blend a decade of professional expertise with a personal touch for each project. Our certified estimators are champions of accuracy, delivering results that resonate with the cost and quality your projects deserve.
                         </p>
                       </div>
                </div>
            <div className="grid grid-cols-3 gap-10 pr-50 pl-50 pb-10">
                <div className="bg-gray-100 p-6 rounded-2xl shadow-md border-2 border-orange-500 p-8 rounded-xl">
                    <h3 className=" flex gap-4 text-2xl font-bold mb-4 "><FaHammer className="text-orange-500 text-3xl"/> Forge Your Bid with Confidence</h3>
                    <p className="text-gray-700 font-semibold">
                      Craft bids that stand distinguished in the competitive bidding arena with QTO House as your ally in estimation.
                    </p>
                </div>
            
            <div className="bg-gray-100 p-8 rounded-2xl shadow-md border-2 border-orange-500 p-8 rounded-xl">
                <h4 className="flex gap-4 text-2xl font-bold mb-3"><FaClock className="text-orange-500 text-3xl"/> Streamlined Estimating
                </h4>
                <p className="text-gray-700 font-semibold">
                 Redirect your energy to the projects that matter most. We handle the intricacies of estimating, ensuring timely, accurate, and detailed outcomes.
                </p>
          </div>
          <div className="bg-gray-100 p-8 rounded-2xl shadow-md border-2 border-orange-500 p-8 rounded-xl">
                <h4 className="flex gap-4 text-2xl font-bold mb-3"><FaTools className="text-orange-500 text-3xl"/> Precision Empowerment
                </h4>
                <p className="text-gray-700 font-semibold">
                 QTO House is your strategic partner, enhancing your estimates with the precision you need to win and manage contracts assertively.
                </p>
          </div>
          <div className="bg-gray-100 p-8 rounded-2xl shadow-md border-2 border-orange-500 p-8 rounded-xl">
                <h4 className="flex gap-4 text-2xl font-bold mb-3"><FaThumbsUp className="text-orange-500 text-3xl"/> Reliable Estimating Partners
                </h4>
                <p className="text-gray-700 font-semibold">
                At QTO House, precision and diligence define our services, ensuring you receive comprehensive support for every bid.
                </p>
          </div>
          <div className="bg-gray-100 p-8 rounded-2xl shadow-md border-2 border-orange-500 p-8 rounded-xl">
                <h4 className="flex gap-4 text-2xl font-bold mb-3"><FaTrophy className="text-orange-500 text-3xl"/> Bid Better, Win More
                </h4>
                <p className="text-gray-700 font-semibold">
                Harness our estimation expertise to craft compelling bids that secure your success in the cut-throat construction market.
                </p>
          </div>
        </div>
        </div>
    </div>
  )
}

export default Ourcommitment