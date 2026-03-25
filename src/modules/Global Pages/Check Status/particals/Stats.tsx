

export default function Stats() {
  return (
     <div className="container mx-auto px-6 md:px-12 flex flex-wrap justify-between items-center gap-12">
      {[
        { label: "Transit Countries", val: "194" },
        { label: "Successful Deliveries", val: "2.4B" },
        { label: "Logistics Partners", val: "15k" },
        { label: "Carbon Offset", val: "40%" }
      ].map((s, i) => (
        <div key={i} className="flex flex-col">
          <span className="text-6xl font-black text-black italic tracking-tighter">{s.val}</span>
          <span className="text-orange-600 font-bold uppercase tracking-widest text-[10px] mt-2">{s.label}</span>
        </div>
      ))}
    </div>

  )
}
