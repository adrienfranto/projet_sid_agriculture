import React from 'react';
import { 
  Sprout, 
  Database, 
  Thermometer, 
  FileDown, 
  Beaker,
  ChevronRight,
  PlusCircle,
  LayoutDashboard
} from 'lucide-react';

const Sidebar = ({ activeTab, onTabChange }) => {
  const tables = [
    { id: 'consulter', icon: LayoutDashboard, label: 'Vue d\'ensemble' },
    { id: 'parcelles', icon: Sprout, label: 'Parcelles' },
    { id: 'sols', icon: Beaker, label: 'Sols' },
    { id: 'climats', icon: Thermometer, label: 'Climats' },
    { id: 'cultures', icon: Database, label: 'Cultures' },
  ];

  return (
    <aside className="w-72 bg-slate-900 h-screen flex flex-col fixed left-0 top-0 text-slate-300">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/20">
          <Sprout className="text-white" size={24} />
        </div>
        <span className="text-xl font-bold text-white tracking-tight">AgriData <span className="text-green-500">Pro</span></span>
      </div>

      <div className="flex-1 px-4 mt-6 overflow-y-auto custom-scrollbar">
        <div className="mb-6">
          <p className="px-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-3">Principal</p>
          <button 
            onClick={() => onTabChange('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${activeTab === 'dashboard' ? 'bg-slate-800 text-white' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <LayoutDashboard size={20} className={activeTab === 'dashboard' ? 'text-green-400' : 'text-slate-400 group-hover:text-green-400'} />
            <span className="font-medium">Tableau de bord</span>
          </button>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between px-4 mb-3">
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Gestion Tables</p>
            <PlusCircle size={14} className="text-slate-500 cursor-pointer hover:text-green-400" title="Ajouter une entrée" />
          </div>
          <div className="space-y-1">
            {tables.map((item) => (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group ${
                  activeTab === item.id 
                    ? 'bg-green-600 text-white shadow-lg shadow-green-600/20' 
                    : 'hover:bg-slate-800 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon size={20} className={activeTab === item.id ? 'text-white' : 'text-slate-400 group-hover:text-green-400'} />
                  <span className="font-medium">{item.label}</span>
                </div>
                {activeTab === item.id && <ChevronRight size={16} />}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <p className="px-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-3">Analyse & Sortie</p>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 hover:text-white transition-all group border border-slate-800/50 hover:border-green-500/30">
            <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center group-hover:bg-green-500/10 transition-colors">
              <FileDown size={18} className="text-slate-400 group-hover:text-green-400" />
            </div>
            <span className="font-medium">Exporter SIPINA</span>
          </button>
        </div>
      </div>


      <div className="p-4 mt-auto">
        <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700/50">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center text-sm font-bold text-white">AF</div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-white">Adrien Franto</span>
              <span className="text-[10px] text-slate-500">Administrateur</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

