
import React, { useState } from 'react';
import { Search, Filter, MapPin, Clock, DollarSign, Bookmark, Briefcase } from 'lucide-react';

interface FindJobsProps {
  t: any;
}

const FindJobs: React.FC<FindJobsProps> = ({ t }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const mockJobs = [
    { id: 1, title: "Senior Infrastructure Engineer", company: "SkyNet Systems", type: "Full-time", location: "Remote", rate: "$90-110/hr", tags: ["Kubernetes", "Go", "Terraform"], posted: "2h ago" },
    { id: 2, title: "Lead Frontend Architect", company: "Prism Logic", type: "Contract", location: "New York", rate: "$120/hr", tags: ["React", "Next.js"], posted: "5h ago" },
    { id: 3, title: "Security Consultant", company: "SecureRoute", type: "Part-time", location: "Remote", rate: "$150/hr", tags: ["Cybersecurity", "Compliance"], posted: "1d ago" },
    { id: 4, title: "DevOps Engineer", company: "CloudScale Inc.", type: "Full-time", location: "Remote", rate: "$85-105/hr", tags: ["AWS", "Jenkins"], posted: "3d ago" },
  ];

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row gap-4 mb-10">
        <div className="flex-grow relative">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            type="text" 
            className="w-full bg-white border border-slate-200 rounded-2xl py-4 pl-14 pr-6 text-slate-900 outline-none focus:border-slate-400 transition-all font-medium shadow-sm"
            placeholder={t.portal.search_placeholder}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="px-6 py-4 bg-white border border-slate-200 rounded-2xl text-slate-600 font-bold hover:bg-slate-50 transition-all flex items-center justify-center shadow-sm">
          <Filter className="w-5 h-5 mr-2" /> {t.portal.filters}
        </button>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center mb-6">
          <p className="text-slate-400 font-black text-[10px] uppercase tracking-widest">{mockJobs.length} {t.portal.matches_found}</p>
        </div>

        {mockJobs.map(job => (
          <div key={job.id} className="bg-white border border-slate-200 rounded-[1.5rem] p-6 hover:shadow-xl hover:shadow-slate-200/50 transition-all group cursor-pointer flex flex-col md:flex-row items-start md:items-center gap-6 relative">
            <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-xl font-black text-slate-300 group-hover:text-slate-900 transition-colors">
              {job.company[0]}
            </div>
            
            <div className="flex-grow">
              <h3 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-indigo-600 transition-colors">{job.title}</h3>
              <div className="flex flex-wrap gap-4 text-xs text-slate-500 font-medium mb-4">
                <span className="flex items-center"><Briefcase className="w-3.5 h-3.5 mr-1.5 text-slate-300" /> {job.company}</span>
                <span className="flex items-center"><MapPin className="w-3.5 h-3.5 mr-1.5 text-slate-300" /> {job.location}</span>
                <span className="flex items-center font-bold text-slate-900"><DollarSign className="w-3.5 h-3.5 mr-1 text-green-500" /> {job.rate}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {job.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 bg-slate-50 border border-slate-100 rounded-lg text-[10px] font-bold text-slate-500 uppercase tracking-widest">{tag}</span>
                ))}
              </div>
            </div>

            <div className="flex items-center space-x-3 w-full md:w-auto mt-4 md:mt-0 pt-4 md:pt-0 border-t border-slate-50 md:border-none">
              <button className="p-3 bg-slate-50 rounded-xl text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-all"><Bookmark className="w-5 h-5" /></button>
              <button className="flex-grow md:flex-grow-0 px-6 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition-all shadow-lg shadow-slate-200">
                {t.portal.apply_now}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FindJobs;
