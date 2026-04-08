import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-[#F3EBDD]/90 backdrop-blur-xl border-b border-[#184D38]/10">
        <div className="flex justify-between items-center w-full px-8 md:px-12 py-5 max-w-screen-2xl mx-auto">
          <div className="text-2xl font-black tracking-tighter text-primary font-headline">GSIF</div>
          <div className="hidden lg:flex items-center space-x-10 font-body font-extrabold text-[13px] tight-caps uppercase">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `transition-colors duration-300 ${
                  isActive
                    ? "text-[#C08A3E] border-b-2 border-[#C08A3E] pb-0.5"
                    : "text-primary/80 hover:text-[#C08A3E]"
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `transition-colors duration-300 ${
                  isActive
                    ? "text-[#C08A3E] border-b-2 border-[#C08A3E] pb-0.5"
                    : "text-primary/80 hover:text-[#C08A3E]"
                }`
              }
            >
              About
            </NavLink>
            <NavLink
              to="/sas"
              className={({ isActive }) =>
                `transition-colors duration-300 ${
                  isActive
                    ? "text-[#C08A3E] border-b-2 border-[#C08A3E] pb-0.5"
                    : "text-primary/80 hover:text-[#C08A3E]"
                }`
              }
            >
              SAS
            </NavLink>
            <NavLink
              to="/research-network"
              className={({ isActive }) =>
                `transition-colors duration-300 ${
                  isActive
                    ? "text-[#C08A3E] border-b-2 border-[#C08A3E] pb-0.5"
                    : "text-primary/80 hover:text-[#C08A3E]"
                }`
              }
            >
              Research Network
            </NavLink>
             <NavLink
              to="/research-network-institution"
              className={({ isActive }) =>
                `transition-colors duration-300 ${
                  isActive
                    ? "text-[#C08A3E] border-b-2 border-[#C08A3E] pb-0.5"
                    : "text-primary/80 hover:text-[#C08A3E]"
                }`
              }
            >
              Research Network Institution
            </NavLink>
            <a
              href="#"
              className="text-primary/80 hover:text-[#C08A3E] transition-colors duration-300"
            >
              Certification
            </a>
          </div>
          <button className="bg-primary text-on-primary px-7 py-3 text-[13px] font-black font-body hover:opacity-90 transition-all duration-300 shadow-lg active:scale-95 uppercase tight-caps focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C08A3E] focus-visible:ring-offset-2">
            Get Certified
          </button>
        </div>
      </nav>

      <Outlet />

      <footer className="bg-surface linen-texture w-full pt-24 pb-12 border-t border-black/10 mt-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 px-8 md:px-12 max-w-screen-2xl mx-auto">
          <div className="col-span-1">
            <div className="text-4xl font-black text-primary mb-8 font-headline tracking-tighter">GSIF</div>
            <p className="text-primary font-semibold text-base leading-relaxed mb-10 max-w-xs">
              Establishing global benchmarks for long-term ecological and societal responsibility through scientific rigor.
            </p>
            <div className="flex space-x-6">
              <a aria-label="Share" className="text-primary hover:text-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded" href="#">
                <span className="material-symbols-outlined text-2xl" style={{fontVariationSettings: "'FILL' 0.5, 'wght' 600, 'GRAD' 0, 'opsz' 24"}}>share</span>
              </a>
              <a aria-label="Select language" className="text-primary hover:text-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded" href="#">
                <span className="material-symbols-outlined text-2xl" style={{fontVariationSettings: "'FILL' 0.5, 'wght' 600, 'GRAD' 0, 'opsz' 24"}}>language</span>
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-headline font-black text-primary mb-10 uppercase text-[11px] tight-caps tracking-[0.2em]">Navigation</h4>
            <ul className="space-y-5">
              <li><NavLink to="/" className="text-primary font-bold hover:text-secondary transition-transform duration-200 hover:translate-x-2 inline-block text-sm">Home</NavLink></li>
              <li><NavLink to="/about" className="text-primary font-bold hover:text-secondary transition-transform duration-200 hover:translate-x-2 inline-block text-sm">About GSIF</NavLink></li>
              <li><NavLink to="/sas" className="text-primary font-bold hover:text-secondary transition-transform duration-200 hover:translate-x-2 inline-block text-sm">Our Standards</NavLink></li>
              <li><NavLink to="/research-network" className="text-primary font-bold hover:text-secondary transition-transform duration-200 hover:translate-x-2 inline-block text-sm">Research Hub</NavLink></li>
            </ul>
          </div>
          <div>
            <h4 className="font-headline font-black text-primary mb-10 uppercase text-[11px] tight-caps tracking-[0.2em]">Institutional</h4>
            <ul className="space-y-5">
              <li><a className="text-primary font-bold hover:text-secondary transition-transform duration-200 hover:translate-x-2 inline-block text-sm" href="#">Governance</a></li>
              <li><a className="text-primary font-bold hover:text-secondary transition-transform duration-200 hover:translate-x-2 inline-block text-sm" href="#">Transparency</a></li>
              <li><a className="text-primary font-bold hover:text-secondary transition-transform duration-200 hover:translate-x-2 inline-block text-sm" href="#">Annual Review</a></li>
              <li><a className="text-primary font-bold hover:text-secondary transition-transform duration-200 hover:translate-x-2 inline-block text-sm" href="#">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-headline font-black text-primary mb-10 uppercase text-[11px] tight-caps tracking-[0.2em]">Global Offices</h4>
            <p className="text-base text-primary font-extrabold leading-relaxed mb-6 tracking-tight">
              Geneva • Singapore • Nairobi • São Paulo
            </p>
            <div className="mt-10 border-l-4 border-secondary pl-6 py-2">
              <p className="text-xs font-black uppercase tracking-widest text-primary/70">Member of the Global Impact Consensus.</p>
            </div>
          </div>
        </div>
        <div className="mt-24 border-t border-black/10 pt-12 flex flex-col md:flex-row justify-between items-center px-8 md:px-12 max-w-screen-2xl mx-auto space-y-6 md:space-y-0">
          <p className="text-xs text-primary font-black tracking-widest uppercase">© 2024 Global Sustainability Impact Foundation.</p>
          <div className="flex space-x-12">
            <a className="text-xs text-primary font-black uppercase tracking-widest hover:text-secondary transition-colors" href="#">Privacy</a>
            <a className="text-xs text-primary font-black uppercase tracking-widest hover:text-secondary transition-colors" href="#">Terms</a>
            <a className="text-xs text-primary font-black uppercase tracking-widest hover:text-secondary transition-colors" href="#">Cookies</a>
          </div>
        </div>
      </footer>
    </>
  );
}
