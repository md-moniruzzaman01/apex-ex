import { useState } from 'react';
import orders from '../../../../public/order.json';
import bg from '/pexels-mart-production-7706494.jpg';
import GlobalNavbar from '../../../common/widgets/GlobalNavbar/GlobalNavbar';
import { FiPackage, FiMapPin, FiTruck, FiCheckCircle } from 'react-icons/fi';

const SearchTrack = () => {
  const item = orders.data.find(order => order.id === 1);

  return (
    <div className="">
      {/* Background Image with refined overlay */}
      <div

      className="relative min-h-screen bg-cover bg-center"

      style={{ backgroundImage: `url(${bg})` }}

    >

      <div className="relative z-20">
        <GlobalNavbar />
      </div>

      <main className=" px-4 lg:px-8 pb-20 relative z-10  h-screen  flex items-center justify-center">
        <div className="flex flex-col lg:flex-row gap-8 container">
          
          {/* Left Side: Modern Glassmorphic Form */}
          <div className="lg:w-1/3">
            <div className="bg-white/80 backdrop-blur-md shadow-xl rounded-2xl border border-white p-8 sticky top-24">
              <h2 className="text-xl font-bold text-slate-800 mb-1">Track Shipment</h2>
              <p className="text-slate-500 text-sm mb-6">Enter your details to get real-time updates.</p>
              
              <form className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    Courier ID
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. #123456"
                    className="w-full px-4 py-3 rounded-xl bg-slate-100 border-transparent focus:bg-white focus:ring-2 focus:ring-orange-500 transition-all outline-none"
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    Service Level
                  </label>
                  <select className="w-full px-4 py-3 rounded-xl bg-slate-100 border-transparent focus:bg-white focus:ring-2 focus:ring-orange-500 transition-all outline-none appearance-none">
                    <option>Standard Delivery</option>
                    <option>Premium Express</option>
                  </select>
                </div>

                <button className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-orange-200 transition-all transform active:scale-95">
                  Track Now
                </button>
              </form>
            </div>
          </div>

          {/* Right Side: Clean Shipment Details */}
          <div className="lg:w-2/3">
            {item ? (
              <div className="space-y-6">
                {/* Header Card */}
                <div className="bg-white shadow-sm rounded-2xl p-6 border border-slate-200 flex flex-wrap justify-between items-center gap-4">
                  <div>
                    <span className="text-orange-600 font-bold text-sm tracking-widest uppercase">Currently In Transit</span>
                    <h1 className="text-2xl font-black text-slate-800">Order #{item.id}</h1>
                  </div>
                  <div className="text-right">
                    <p className="text-slate-400 text-xs uppercase font-bold">Total Charges</p>
                    <p className="text-2xl font-bold text-slate-900">${item.charges.totalUSD}</p>
                  </div>
                </div>

                {/* Progress Visualizer */}
                <div className="bg-white shadow-sm rounded-2xl p-8 border border-slate-200">
                   <div className="flex justify-between relative">
                      {/* Line */}
                      <div className="absolute top-5 left-0 w-full h-1 bg-slate-100 z-0"></div>
                      <div className="absolute top-5 left-0 w-2/3 h-1 bg-orange-500 z-0"></div>

                      {[
                        { icon: <FiPackage />, label: 'Order Placed', done: true },
                        { icon: <FiTruck />, label: 'In Transit', done: true },
                        { icon: <FiMapPin />, label: 'Out for Delivery', done: false },
                        { icon: <FiCheckCircle />, label: 'Delivered', done: false },
                      ].map((step, idx) => (
                        <div key={idx} className="relative z-10 flex flex-col items-center">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step.done ? 'bg-orange-500 text-white' : 'bg-slate-200 text-slate-400'}`}>
                            {step.icon}
                          </div>
                          <span className={`text-xs mt-3 font-bold ${step.done ? 'text-slate-800' : 'text-slate-400'}`}>{step.label}</span>
                        </div>
                      ))}
                   </div>
                </div>

                {/* Route Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <p className="text-xs font-bold text-slate-400 uppercase mb-4">Origin</p>
                    <p className="text-lg font-bold text-slate-800">{item.sender.name}</p>
                    <p className="text-slate-500">{item.sender.city}, {item.sender.country}</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <p className="text-xs font-bold text-slate-400 uppercase mb-4">Destination</p>
                    <p className="text-lg font-bold text-slate-800">{item?.recipient?.recipientName}</p>
                    <p className="text-slate-500">{item.recipient.city}, {item.recipient.country}</p>
                  </div>
                </div>

                {/* Tracking History (Replacing Table with List) */}
                <div className="bg-white shadow-sm rounded-2xl border border-slate-200 overflow-hidden">
                  <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                    <h3 className="font-bold text-slate-800">Travel History</h3>
                  </div>
                  <div className="p-6">
                    <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
                      
                      {/* History Item 1 */}
                      <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-200 group-[.is-active]:bg-orange-500 text-slate-500 group-[.is-active]:text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                          <FiCheckCircle />
                        </div>
                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-slate-200 bg-white shadow-sm">
                          <div className="flex items-center justify-between space-x-2 mb-1">
                            <div className="font-bold text-slate-800">Arrived at Hub</div>
                            <time className="font-mono text-xs text-orange-600">10:00 AM</time>
                          </div>
                          <div className="text-slate-500 text-sm">Package has reached the sorting facility in {item.sender.city}.</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-20 text-center shadow-sm border border-slate-200">
                <FiPackage className="mx-auto text-6xl text-slate-200 mb-4" />
                <h2 className="text-2xl font-bold text-slate-400">No Shipment Found</h2>
                <p className="text-slate-400">Check your ID and try again.</p>
              </div>
            )}
          </div>
        </div>
      </main>
      </div>
    </div>
  );
};

export default SearchTrack;