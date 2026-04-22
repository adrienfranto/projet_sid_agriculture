import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Sprout, Beaker, Thermometer, Database, LayoutDashboard, 
  ArrowRight, FileDown, MapPin, Droplets, Wind, Sun
} from 'lucide-react';
import Layout from './components/Layout';
import CrudTable from './components/CrudTable';

const API_BASE_URL = 'http://localhost:8000';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [parcelles, setParcelles] = useState([]);
  const [counts, setCounts] = useState({ sols: 0, climats: 0, cultures: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [pRes, sRes, clRes, cuRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/parcelle`).catch(() => ({ data: [] })),
        axios.get(`${API_BASE_URL}/sol`).catch(() => ({ data: [] })),
        axios.get(`${API_BASE_URL}/climat`).catch(() => ({ data: [] })),
        axios.get(`${API_BASE_URL}/culture`).catch(() => ({ data: [] }))
      ]);
      setParcelles(pRes.data || []);
      setCounts({
        sols: (sRes.data || []).length,
        climats: (clRes.data || []).length,
        cultures: (cuRes.data || []).length
      });
    } catch (error) {
      console.error('Data fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/parcelle/export`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'export_sipina.txt');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      alert("Erreur export");
    }
  };

  // Transformation des parcelles en options pour les sélecteurs
  const parcelleOptions = (parcelles || []).map(p => ({
    label: `Parcelle #${p.id} (${p.distance_eau_km}km)`,
    value: p.id
  }));

  const renderContent = () => {
    if (loading && activeTab === 'dashboard') {
      return <div className="flex justify-center p-20"><div className="animate-spin h-10 w-10 border-4 border-green-500 border-t-transparent rounded-full"></div></div>;
    }

    switch (activeTab) {
      case 'dashboard':
        return (
          <div>
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-slate-800">Dashboard</h2>
              <button onClick={fetchData} className="bg-green-50 text-green-600 px-4 py-2 rounded-lg font-medium">Actualiser</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <p className="text-sm text-slate-500 font-bold uppercase tracking-wider mb-1">Parcelles</p>
                <p className="text-3xl font-black text-green-600">{parcelles.length}</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <p className="text-sm text-slate-500 font-bold uppercase tracking-wider mb-1">Sols</p>
                <p className="text-3xl font-black text-blue-600">{counts.sols}</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <p className="text-sm text-slate-500 font-bold uppercase tracking-wider mb-1">Climats</p>
                <p className="text-3xl font-black text-orange-600">{counts.climats}</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <p className="text-sm text-slate-500 font-bold uppercase tracking-wider mb-1">Cultures</p>
                <p className="text-3xl font-black text-purple-600">{counts.cultures}</p>
              </div>
            </div>
            <div className="bg-green-600 p-10 rounded-3xl text-white flex justify-between items-center shadow-2xl shadow-green-600/20">
              <div>
                <h3 className="text-3xl font-black mb-2 tracking-tight">Export SIPINA</h3>
                <p className="text-green-100 text-lg opacity-90">Générez votre fichier .txt formaté pour l'analyse SID.</p>
              </div>
              <button onClick={handleExport} className="px-10 py-4 bg-white text-green-700 font-black rounded-2xl hover:bg-green-50 transition-all flex items-center gap-3 shadow-lg active:scale-95">
                <FileDown size={24} /> EXPORTER MAINTENANT
              </button>
            </div>
          </div>
        );

      case 'consulter':
        return (
          <CrudTable 
            title="Vue d'ensemble" 
            endpoint="parcelle"
            hideAdd={true}
            customButton={
              <button 
                onClick={handleExport}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-blue-600/20"
              >
                <FileDown size={20} /> Exporter .txt
              </button>
            }
            columns={[
              { key: 'id', label: 'ID' },
              { key: 'sol', label: 'Sol', render: (item) => item.sol ? `${item.sol.sol_type} (${item.sol.ph})` : '-' },
              { key: 'climat', label: 'Climat', render: (item) => item.climat ? `${item.climat.temperature}/${item.climat.humidite}` : '-' },
              { key: 'culture', label: 'Culture', render: (item) => item.culture ? `${item.culture.culture} (${item.culture.engrais_kg}kg)` : '-' },
              { key: 'distance_eau_km', label: 'Dist. Eau', render: (item) => `${item.distance_eau_km} km` }
            ]}
            fields={[{ name: 'distance_eau_km', label: 'Distance Eau (km)', type: 'number', required: true }]}
          />
        );

      case 'parcelles':
        return <CrudTable title="Gestion des Parcelles" endpoint="parcelle" columns={[{ key: 'id', label: 'ID' }, { key: 'distance_eau_km', label: 'Distance Eau' }]} fields={[{ name: 'distance_eau_km', label: 'Distance Eau (km)', type: 'number', required: true, placeholder: 'ex: 0.14' }]} />;

      case 'sols':
        return (
          <CrudTable 
            title="Gestion des Sols" 
            endpoint="sol" 
            columns={[
              { key: 'parcelle_id', label: 'ID Parcelle' },
              { key: 'sol_type', label: 'Type' },
              { key: 'ph', label: 'pH' }
            ]} 
            fields={[
              { name: 'parcelle_id', label: 'Sélectionner Parcelle', type: 'select', options: parcelleOptions, required: true },
              { name: 'sol_type', label: 'Type de Sol', type: 'select', required: true, options: [
                { label: 'Argileux', value: 'argileux' },
                { label: 'Limoneux', value: 'limoneux' },
                { label: 'Sableux', value: 'sableux' },
                { label: 'Humifère', value: 'humifere' }
              ]},
              { name: 'ph', label: 'Niveau pH', type: 'select', required: true, options: [
                { label: 'Acide', value: 'acide' },
                { label: 'Neutre', value: 'neutre' },
                { label: 'Basique', value: 'basique' }
              ]}
            ]} 
          />
        );

      case 'climats':
        return (
          <CrudTable 
            title="Gestion Climats" 
            endpoint="climat" 
            columns={[
              { key: 'parcelle_id', label: 'Parcelle' },
              { key: 'humidite', label: 'Humidité' },
              { key: 'temperature', label: 'Temp.' },
              { key: 'pluie', label: 'Pluie' },
              { key: 'ensoleillement', label: 'Soleil' }
            ]} 
            fields={[
              { name: 'parcelle_id', label: 'Sélectionner Parcelle', type: 'select', options: parcelleOptions, required: true },
              { name: 'humidite', label: 'Humidité', type: 'select', required: true, options: [
                { label: 'Faible', value: 'faible' },
                { label: 'Moyenne', value: 'moyenne' },
                { label: 'Elevée', value: 'elevee' }
              ]},
              { name: 'temperature', label: 'Température', type: 'select', required: true, options: [
                { label: 'Froide', value: 'froide' },
                { label: 'Tempérée', value: 'temperee' },
                { label: 'Chaude', value: 'chaude' }
              ]},
              { name: 'pluie', label: 'Pluviométrie', type: 'select', required: true, options: [
                { label: 'Faible', value: 'faible' },
                { label: 'Moyenne', value: 'moyenne' },
                { label: 'Forte', value: 'forte' }
              ]},
              { name: 'ensoleillement', label: 'Ensoleillement', type: 'select', required: true, options: [
                { label: 'Faible', value: 'faible' },
                { label: 'Normal', value: 'normal' },
                { label: 'Fort', value: 'fort' }
              ]}
            ]} 
          />
        );

      case 'cultures':
        return (
          <CrudTable 
            title="Gestion Cultures" 
            endpoint="culture" 
            columns={[
              { key: 'parcelle_id', label: 'Parcelle' },
              { key: 'culture', label: 'Plante' },
              { key: 'engrais_kg', label: 'Engrais' }
            ]} 
            fields={[
              { name: 'parcelle_id', label: 'Sélectionner Parcelle', type: 'select', options: parcelleOptions, required: true },
              { name: 'culture', label: 'Type de Culture', type: 'select', required: true, options: [
                { label: 'Riz', value: 'riz' },
                { label: 'Maïs', value: 'mais' },
                { label: 'Manioc', value: 'manioc' },
                { label: 'Haricot', value: 'haricot' },
                { label: 'Patate Douce', value: 'patate_douce' },
                { label: 'Arachide', value: 'arachide' }
              ]},
              { name: 'engrais_kg', label: 'Engrais (kg/ha)', type: 'number', required: true }
            ]} 
          />
        );

      default:
        return <div className="p-8">Section non trouvée</div>;
    }
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </Layout>
  );
}

export default App;
