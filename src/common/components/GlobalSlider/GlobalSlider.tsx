import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../Button';

const GlobalHero = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('track');

  return (
    <section className="relative w-full bg-slate-50 overflow-hidden">
      {/* 1. Brand Background Decoration (The "Global Path" look) */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-orange-500/5 -skew-x-12 translate-x-20 hidden lg:block" />
      
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-24 lg:pt-32 lg:pb-40 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Value Proposition */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-slate-900 text-white text-[10px] font-bold uppercase tracking-[0.2em]">
              Established 1998 • Global Network
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-[0.9] tracking-tighter uppercase italic">
              Ship. <span className="text-orange-600">Track.</span> <br />
              Manage.
            </h1>
            <p className="max-w-lg text-slate-500 text-lg md:text-xl font-light leading-relaxed">
              Real-time intelligence for your global supply chain. We provide the speed of a startup with the reliability of a global giant.
            </p>
            
            <div className="flex items-center gap-8 pt-4">
              <div>
                <p className="text-2xl font-black text-slate-900 italic">220+</p>
                <p className="text-[10px] font-bold uppercase text-slate-400 tracking-widest">Countries</p>
              </div>
              <div className="w-px h-10 bg-slate-200" />
              <div>
                <p className="text-2xl font-black text-slate-900 italic">99.9%</p>
                <p className="text-[10px] font-bold uppercase text-slate-400 tracking-widest">On-Time</p>
              </div>
            </div>
          </div>

          {/* Right: The Multi-Task Portal (The DHL/FedEx Secret) */}
          <div className="lg:col-span-5">
            <div className="bg-white shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] border border-slate-100 rounded-sm">
              
              {/* Tab Navigation */}
              <div className="flex border-b border-slate-100">
                {['track', 'ship', 'quote'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-4 text-[11px] font-black uppercase tracking-widest transition-all ${
                      activeTab === tab 
                        ? 'bg-orange-600 text-white' 
                        : 'bg-white text-slate-400 hover:text-slate-900'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="p-8">
                {activeTab === 'track' && (
                  <form onSubmit={(e) => { e.preventDefault(); navigate('tracking'); }} className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tracking Number</label>
                      <textarea
                        rows={3}
                        placeholder="Enter numbers separated by commas (up to 10)..."
                        className="w-full p-4 bg-slate-50 border border-slate-200 focus:outline-none focus:border-orange-600 focus:ring-1 focus:ring-orange-600 transition-all font-mono text-sm uppercase"
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                       <label className="flex items-center gap-2 cursor-pointer group">
                          <input type="checkbox" className="w-4 h-4 accent-orange-600" />
                          <span className="text-[10px] font-bold text-slate-500 uppercase group-hover:text-slate-900">Notify me on update</span>
                       </label>
                    </div>

                    <Button sizeClass="w-full py-5 bg-[#00274C] text-white font-black uppercase tracking-[0.2em] hover:bg-orange-600 transition-all shadow-lg">
                      Track Shipment
                    </Button>
                  </form>
                )}

                {activeTab === 'ship' && (
                  <div className="py-6 text-center space-y-4">
                    <p className="text-slate-500 text-sm">Need to send a parcel globally?</p>
                    <Button sizeClass="w-full py-5 bg-orange-600 text-white font-black uppercase tracking-widest">
                      Create a Shipment
                    </Button>
                  </div>
                )}

                {activeTab === 'quote' && (
                  <div className="space-y-4">
                     <div className="grid grid-cols-2 gap-4">
                        <input placeholder="From" className="p-3 bg-slate-50 border border-slate-200 text-xs" />
                        <input placeholder="To" className="p-3 bg-slate-50 border border-slate-200 text-xs" />
                     </div>
                     <Button sizeClass="w-full py-4 bg-slate-900 text-white font-black uppercase tracking-widest">
                        Calculate Rate
                     </Button>
                  </div>
                )}
              </div>

              {/* Bottom Support Link */}
              <div className="bg-slate-50 p-4 border-t border-slate-100 flex justify-center">
                <a href="#" className="text-[10px] font-bold text-slate-400 hover:text-orange-600 uppercase tracking-widest">
                  Forgotten ID? Contact Support →
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default GlobalHero;