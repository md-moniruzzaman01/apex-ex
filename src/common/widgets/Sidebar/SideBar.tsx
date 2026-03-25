const SideBar = () => {
  const navItems = [
    { icon: "▣", label: "Overview", active: true ,href:"/admin/dashboard"},
    { icon: "◈", label: "Shipments", active: false,href:"/admin/shipments" },
    { icon: "◎", label: "Analytics", active: false,href:"" },
    { icon: "◫", label: "Customers", active: false,href:"/customer" },
    { icon: "◉", label: "Routes", active: false,href:"" },
  ];

  const systemItems = [
    { icon: "◱", label: "Settings" },
    { icon: "◳", label: "Reports" },
    { icon: "◧", label: "API Docs" },
  ];

  return (
    <aside
      className="hidden w-[220px] flex-shrink-0 border-r border-slate-200 bg-white text-slate-900 transition-colors lg:block dark:border-white/[0.06] dark:bg-[#06090F] dark:text-white"
      style={{ minHeight: "100vh" }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5 border-b border-slate-200 px-5 py-5 dark:border-white/[0.06]">
        <div className="clip-hex flex h-7 w-7 items-center justify-center bg-amber-400">
          <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
            <path d="M1 5.5L5.5 1L10 5.5L5.5 10L1 5.5Z" fill="#080C14" />
          </svg>
        </div>
        <span className="text-[16px] font-extrabold tracking-tight">
          APEX<span className="text-amber-400">EX</span>
        </span>
      </div>

      {/* Nav */}
      <nav className="px-3 py-4">
        <p className="mb-3 px-2 text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400 dark:text-white/20">
          Main
        </p>
        {navItems.map((n) => (
          <a
            key={n.label}
            href={n.href}
            className={`mb-0.5 flex items-center gap-3 px-3 py-2.5 text-[12px] font-semibold transition-all ${
              n.active
                ? "border-l-2 border-amber-400 bg-amber-400/[0.06] text-amber-500 dark:text-amber-400"
                : "border-l-2 border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-white/40 dark:hover:bg-white/[0.03] dark:hover:text-white/70"
            }`}
          >
            <span className="text-[14px]">{n.icon}</span>
            {n.label}
          </a>
        ))}

        <p className="mb-3 mt-6 px-2 text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400 dark:text-white/20">
          System
        </p>
        {systemItems.map((n) => (
          <a
            key={n.label}
            href="#"
            className="mb-0.5 flex items-center gap-3 border-l-2 border-transparent px-3 py-2.5 text-[12px] font-semibold text-slate-600 transition-all hover:bg-slate-50 hover:text-slate-900 dark:text-white/40 dark:hover:bg-white/[0.03] dark:hover:text-white/70"
          >
            <span className="text-[14px]">{n.icon}</span>
            {n.label}
          </a>
        ))}
      </nav>

      {/* User Section */}
      <div className="absolute bottom-0 left-0 w-[220px] border-t border-slate-200 px-4 py-4 dark:border-white/[0.06]">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center bg-amber-400/20 text-[11px] font-bold text-amber-500 dark:text-amber-400">
            AD
          </div>
          <div>
            <p className="text-[12px] font-bold">Admin</p>
            <p className="text-[9px] tracking-wider text-slate-400 dark:text-white/25">
              admin@apexex.com
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default SideBar;