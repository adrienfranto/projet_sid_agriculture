import React from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

const Layout = ({ children, activeTab, onTabChange }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar activeTab={activeTab} onTabChange={onTabChange} />
      <div className="flex-1 ml-72 flex flex-col">
        <Navbar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
        <footer className="px-8 py-4 border-t border-slate-200 text-slate-400 text-xs flex justify-between">
          <p>© 2026 AgriData Pro - Système de Gestion des Données Agricoles</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-green-600 transition-colors">Conditions d'utilisation</a>
            <a href="#" className="hover:text-green-600 transition-colors">Politique de confidentialité</a>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Layout;
