
import React, { useState } from 'react';
import { Search as SearchIcon, Briefcase, Users, ArrowRight, Sparkles } from 'lucide-react';

interface PortalSearchProps {
  t: any;
}

const PortalSearch: React.FC<PortalSearchProps> = ({ t }) => {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'jobs' | 'people'>('all');

  const categories = [
    { id: 'all', label: 'All Results' },
    { id: 'jobs', label: 'Jobs', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'people', label: 'Engineers', icon: <Users className="w-4 h-4" /> },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-500 text-slate-900">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center px-4 py-1.5 bg-slate-100 border border-slate-200 rounded-full text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4">
          <Sparkles className="w-4 h-4 mr-2 text-indigo-500" /> {t.portal.discovery_network}
        </div>
        <h1 className="text-4xl font-bold text-slate-900 tracking-tight">{t.portal.search_global}</h1>
        <p className="text-slate-500 font-medium">{t.portal.search_desc}</p>
      </div>

      <div className="space-y-6">
        <div className="relative group">
          <SearchIcon className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 w-6 h-6 group-focus-within:text-slate-900 transition-colors" />
          <input 
            type="text" 
            className="w-full bg-white border border-slate-200 rounded-3xl py-6 pl-16 pr-8 text-slate-900 outline-none focus:border-slate-400 focus:ring-8 focus:ring-slate-200/20 transition-all font-medium text-xl shadow-sm"
            placeholder={t.portal.search_placeholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="flex justify-center space-x-2">
          {categories.map(cat => (
            <button 
              key={cat.id} 
              onClick={() => setActiveTab(cat.id as any)}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold flex items-center transition-all ${activeTab === cat.id ? 'bg-slate-900 text-white shadow-lg shadow-slate-200' : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-200'}`}
            >
              {cat.icon && <span className="mr-2">{cat.icon}</span>}
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4 pt-10">
        <h3 className="text-slate-400 font-black text-[10px] uppercase tracking-widest mb-4 px-2">{t.portal.trending_now}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {['DevOps Engineer', 'React Native Lead', 'Cloud Architect', 'Cybersecurity'].map(term => (
            <button key={term} className="p-6 bg-white border border-slate-200 rounded-[2rem] hover:border-slate-400 transition-all flex items-center justify-between group shadow-sm">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center mr-4 group-hover:bg-slate-100 transition-colors"><SearchIcon className="w-4 h-4 text-slate-300" /></div>
                <span className="text-slate-700 font-bold">{term}</span>
              </div>
              <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-slate-900 transform group-hover:translate-x-1 transition-all" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PortalSearch;
