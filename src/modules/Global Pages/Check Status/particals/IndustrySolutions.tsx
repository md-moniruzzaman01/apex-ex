const IndustrySolutions = () => (
  <section className="py-20 px-6 max-w-7xl mx-auto">
    <div className="grid lg:grid-cols-2 gap-16 items-center">
      <div>
        <h2 className="text-3xl font-black mb-6 uppercase italic border-l-8 border-orange-500 pl-6">
          Logistics for the <br /> <span className="text-orange-600">Connected World</span>
        </h2>
        <p className="text-slate-600 text-lg mb-8">
          We provide specialized shipping and tracking solutions for every industry. From healthcare to high-tech, we move the world with 99.9% delivery success.
        </p>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-slate-50 border border-slate-100 font-bold text-xs uppercase tracking-widest">E-commerce</div>
          <div className="p-4 bg-slate-50 border border-slate-100 font-bold text-xs uppercase tracking-widest">Healthcare</div>
          <div className="p-4 bg-slate-50 border border-slate-100 font-bold text-xs uppercase tracking-widest">Aerospace</div>
          <div className="p-4 bg-slate-50 border border-slate-100 font-bold text-xs uppercase tracking-widest">Automotive</div>
        </div>
      </div>
      <div className="bg-slate-200 aspect-video rounded-lg overflow-hidden relative">
         <div className="absolute inset-0 bg-gradient-to-tr from-orange-600/20 to-transparent" />
         {/* Insert a professional image of a logistics hub here */}
         <div className="w-full h-full flex items-center justify-center text-slate-400 font-bold italic uppercase">Global Network Image</div>
      </div>
    </div>
  </section>
);

export default IndustrySolutions;