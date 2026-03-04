import React from 'react'
import picone from '../assets/picone.png'
import {FaUsers, FaTools, FaChartLine, FaDollarSign } from "react-icons/fa";
const Whychooseus = () => {
  return (
    <div className='bg-white h-full w-full'>
        <div>
            <h1 className='text-black flex justify-center text-6xl pt-10 font-black underline decoration-orange-500 underline-offset-8'>Why Choose Us?</h1>

        <div className="flex items-center gap-30 mb-20 pl-50 pt-10">
          <div className="flex-1">
            <h2 className="text-4xl  font-bold mb-4">
              Selecting QTO House: A Decision for Excellence:
            </h2>
            <p className="text-xl text-gray-700">
              Join hands with QTO House, where we blend a decade of professional expertise with a personal touch for each project. Our certified estimators are champions of accuracy, delivering results that resonate with the cost and quality your projects deserve.
            </p>
          </div>
          <div className="flex-1">
            <img
              src={picone}
              alt="Our Team"
              className="rounded-xl shadow-lg"
            />
          </div>
        </div>
            <div className="grid grid-cols-2 gap-10 pr-50 pl-50 pb-10">
                <div className="bg-gray-100 p-6 rounded-2xl shadow-md">
                    <h3 className="flex gap-4 text-2xl font-bold mb-4"><FaUsers className="text-orange-500 text-3xl"/> Seasoned Industry Experts</h3>
                    <p className="text-gray-700 font-semibold">
                      Our estimators bring decades of field experience, providing insights that transcend conventional estimation.
                    </p>
                </div>
            
            <div className="bg-gray-100 p-8 rounded-2xl shadow-md">
            <h4 className="flex gap-4 text-2xl font-bold mb-3"><FaTools className="text-orange-500 text-3xl"/> 
              Technological Precision
            </h4>
            <p className="text-gray-700 font-semibold">
              Leveraging modern tech to refine estimation precision beyond traditional methods.
            </p>
          </div>
          <div className="bg-gray-100 p-8 rounded-2xl shadow-md">
            <h4 className="flex gap-4 text-2xl font-bold mb-3"><FaChartLine className="text-orange-500 text-3xl"/> 
              Comprehensive Project Analysis
            </h4>
            <p className="text-gray-700 font-semibold">
              We delve deep, translating project intricacies into actionable, crystal-clear estimates.
            </p>
          </div>
          <div className="bg-gray-100 p-8 rounded-2xl shadow-md">
            <h4 className="flex gap-4 text-2xl font-bold mb-3"><FaDollarSign className="text-orange-500 text-3xl"/> 
              Pricing with Perspective
            </h4>
            <p className="text-gray-700 font-semibold">
              At QTO House, value meets virtue - offering cost-efficient solutions without skimping on precision.
            </p>
          </div>
          </div>
        </div>
    </div>
  )
}

export default Whychooseus