import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Download, Sprout, Wind, Droplets, Thermometer, Sun, Beaker, MapPin } from 'lucide-react';

const API_BASE_URL = 'http://localhost:8000';

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/parcelle`);
      setData(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const handleExport = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/parcelle/export`, {
        responseType: 'blob',
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'export_sipina.txt');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error('Export failed:', error);
      alert("Erreur lors de l'exportation du fichier.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-extrabold text-green-700 flex items-center gap-3">
              <Sprout size={40} />
              Gestion des Données Agricoles
            </h1>
            <p className="text-slate-500 mt-2">Outil d'analyse et d'export pour SIPINA</p>
          </div>
          <button
            onClick={handleExport}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-bold shadow-lg transition-all active:scale-95"
          >
            <Download size={20} />
            Exporter pour SIPINA (.txt)
          </button>
        </header>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200">
                    <th className="px-6 py-4 font-semibold text-slate-600">ID</th>
                    <th className="px-6 py-4 font-semibold text-slate-600">Sol (Type/pH)</th>
                    <th className="px-6 py-4 font-semibold text-slate-600">Climat (H/T/P/E)</th>
                    <th className="px-6 py-4 font-semibold text-slate-600">Culture / Engrais</th>
                    <th className="px-6 py-4 font-semibold text-slate-600">Dist. Eau (km)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-medium text-slate-400">#{item.id}</td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-700">{item.sol?.sol_type}</span>
                          <span className="text-sm text-slate-500 flex items-center gap-1">
                            <Beaker size={14} /> pH: {item.sol?.ph}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-slate-600">
                          <span className="flex items-center gap-1"><Droplets size={14} className="text-blue-500" /> {item.climat?.humidite}</span>
                          <span className="flex items-center gap-1"><Thermometer size={14} className="text-red-500" /> {item.climat?.temperature}</span>
                          <span className="flex items-center gap-1"><Wind size={14} className="text-slate-400" /> {item.climat?.pluie}</span>
                          <span className="flex items-center gap-1"><Sun size={14} className="text-yellow-500" /> {item.climat?.ensoleillement}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-bold text-green-700">{item.culture?.culture}</span>
                          <span className="text-sm text-slate-500">{item.culture?.engrais_kg} kg/ha</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="flex items-center gap-1 text-slate-700">
                          <MapPin size={16} className="text-slate-400" />
                          {item.distance_eau_km} km
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
