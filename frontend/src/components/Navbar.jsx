import React from 'react';
import { Search, Bell, User, Settings, HelpCircle } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-10 shadow-sm">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-96 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-green-600 transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Rechercher une parcelle, une culture..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all text-sm"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <button className="p-2 hover:bg-slate-50 rounded-lg text-slate-500 hover:text-slate-700 transition-all relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        <button className="p-2 hover:bg-slate-50 rounded-lg text-slate-500 hover:text-slate-700 transition-all">
          <HelpCircle size={20} />
        </button>
        <button className="p-2 hover:bg-slate-50 rounded-lg text-slate-500 hover:text-slate-700 transition-all">
          <Settings size={20} />
        </button>
        
        <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
        
        <button className="flex items-center gap-3 pl-2 pr-1 py-1 hover:bg-slate-50 rounded-full transition-all border border-transparent hover:border-slate-200">
          <div className="flex flex-col items-end">
            <span className="text-sm font-semibold text-slate-700 leading-tight">Adrien Franto</span>
            <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">Administrateur</span>
          </div>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white font-bold shadow-md shadow-green-500/20">
            AF
          </div>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
