
import React, { useState } from 'react';
import { Page, UserSession, Language, Job } from '../types';
import { 
  User, Search, MessageSquare, Briefcase, Newspaper, Settings, 
  LogOut, Bell, Menu, X, ChevronRight, Globe, AlertCircle, 
  Activity, CheckCircle, Monitor, Shield, DollarSign, MapPin, ChevronDown, Check
} from 'lucide-react';
import MyProfile from './portal/MyProfile';
import PortalSearch from './portal/Search';
import News from './portal/News';
import PortalSettings from './portal/Settings';

interface EngineerPortalProps {
  user: UserSession;
  jobs: Job[];
  onApplyJob: (jobId: number) => void;
  currentPage: Page;
  onNavigate: (page: Page) => void;
  onLogout: () => void;
  t: any;
  currentLang: Language;
  onLangChange: (lang: Language) => void;
}

const EngineerPortal: React.FC<EngineerPortalProps> = ({ 
  user, 
  jobs,
  onApplyJob,
  currentPage, 
  onNavigate, 
  onLogout, 
  t,
  currentLang,
  onLangChange 
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  const menuItems = [
    { id: Page.Portal_Profile, label: t.portal.profile, icon: <User className="w-5 h-5" /> },
    { id: Page.Portal_Jobs, label: t.portal.jobs, icon: <Briefcase className="w-5 h-5" /> },
    { id: Page.Portal_Messages, label: t.portal.messages, icon: <MessageSquare className="w-5 h-5" /> },
    { id: Page.Portal_Search, label: t.portal.search, icon: <Search className="w-5 h-5" /> },
    { id: Page.Portal_News, label: t.portal.news, icon: <Newspaper className="w-5 h-5" /> },
    { id: Page.Portal_Settings, label: t.portal.settings, icon: <Settings className="w-5 h-5" /> },
  ];

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'ru', label: 'Русский' },
    { code: 'uz', label: "O'zbekcha" },
  ];

  const Logo = () => (
    <div 
      className="bg-white px-4 py-1.5 rounded-lg flex items-center font-black tracking-tighter cursor-pointer border border-slate-100 shadow-sm"
      onClick={() => onNavigate(Page.Home)}
    >
      <span className="text-[#4F2B93] text-lg uppercase leading-none">DESK</span>
      <span className="text-[#E92E8E] text-xl mx-1 font-black leading-none">&</span>
      <span className="text-[#4F2B93] text-lg uppercase leading-none">NET</span>
    </div>
  );

  const renderJobs = () => (
    <div className="max-w-5xl mx-auto animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row gap-4 mb-6 md:mb-10">
        <div className="flex-grow relative">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input type="text" className="w-full bg-white border border-slate-200 rounded-2xl py-3 md:py-4 pl-14 pr-6 text-slate-900 outline-none focus:border-slate-400 transition-all font-medium shadow-sm" placeholder={t.portal.search_placeholder} />
        </div>
        <button className="px-6 py-3 md:py-4 bg-white border border-slate-200 rounded-2xl text-slate-600 font-bold hover:bg-slate-50 transition-all flex items-center justify-center shadow-sm">
          <Activity className="w-5 h-5 mr-2" /> {t.portal.manage_topics || 'Filter'}
        </button>
      </div>

      <div className="space-y-4">
        {jobs.map(job => (
          <div key={job.id} className="bg-white border border-slate-200 rounded-[1.5rem] p-5 md:p-6 hover:shadow-xl transition-all group flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
            <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-lg md:text-xl font-black text-slate-300 group-hover:text-slate-900 transition-colors">{job.company[0]}</div>
            <div className="flex-grow w-full">
              <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-1 group-hover:text-indigo-600 transition-colors">{job.title}</h3>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-[10px] md:text-xs text-slate-500 font-medium mb-3 md:mb-4">
                <span className="flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5" /> {job.company}</span>
                <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {job.location}</span>
                <span className="flex items-center font-bold text-slate-900"><DollarSign className="w-3.5 h-3.5 text-green-500" /> {job.rate}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {job.tags.map(tag => <span key={tag} className="px-2 py-1 bg-slate-50 border border-slate-100 rounded-lg text-[8px] md:text-[10px] font-bold text-slate-500 uppercase tracking-widest">{tag}</span>)}
              </div>
            </div>
            <div className="flex items-center gap-3 w-full md:w-auto pt-3 md:pt-0 border-t border-slate-50 md:border-none">
              {job.applied ? (
                <div className="w-full md:w-auto px-6 py-3 bg-emerald-50 text-emerald-600 rounded-xl font-black text-sm flex items-center justify-center gap-2"><CheckCircle className="w-4 h-4" /> {t.portal.active_now || 'Applied'}</div>
              ) : (
                <button onClick={() => onApplyJob(job.id)} className="w-full md:w-auto px-8 py-3 bg-slate-900 text-white rounded-xl font-black text-sm hover:bg-indigo-600 transition-all shadow-lg shadow-slate-200">
                  {t.portal.apply_now}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderContent = () => {
    switch (currentPage) {
      case Page.Portal_Profile: return <MyProfile user={user} t={t} />;
      case Page.Portal_Jobs: return renderJobs();
      case Page.Portal_Messages: return (
        <div className="h-[calc(100vh-14rem)] flex flex-col items-center justify-center text-slate-300 font-black uppercase trackingest text-xs bg-white rounded-[2rem] md:rounded-[3rem] border border-slate-200 shadow-sm animate-in fade-in duration-500 p-6 text-center">
           <MessageSquare className="w-12 h-12 md:w-16 md:h-16 mb-6 opacity-10" />
           {t.portal.messages} • {t.portal.vetted}
        </div>
      );
      case Page.Portal_Search: return <PortalSearch t={t} />;
      case Page.Portal_News: return <News t={t} />;
      case Page.Portal_Settings: return <PortalSettings t={t} />;
      default: return <MyProfile user={user} t={t} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans text-slate-900 relative">
      <div 
        className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[60] lg:hidden transition-opacity duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsSidebarOpen(false)}
      />
      
      <aside className={`fixed lg:static inset-y-0 left-0 bg-white border-r border-slate-200 transition-all duration-500 flex flex-col z-[70] ${isSidebarOpen ? 'w-72 translate-x-0' : 'w-72 -translate-x-full lg:translate-x-0 lg:w-24'}`}>
        <div className="p-8 flex items-center justify-between">
          <div className={`${!isSidebarOpen && 'lg:hidden'}`}>
            <Logo />
          </div>
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-slate-300 hover:text-slate-500 transition-colors">
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-6 h-6 mx-auto lg:block hidden" />}
          </button>
        </div>

        <nav className="flex-grow px-4 space-y-2 overflow-y-auto custom-scrollbar">
          {menuItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button key={item.id} onClick={() => { onNavigate(item.id); if(window.innerWidth < 1024) setIsSidebarOpen(false); }} className={`w-full flex items-center p-4 px-5 rounded-2xl transition-all group ${isActive ? 'bg-[#0F172A] text-white shadow-xl shadow-slate-200 font-bold' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'}`}>
                <span className={`${isSidebarOpen ? 'mr-4' : 'mx-auto'} transition-colors ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-800'}`}>{item.icon}</span>
                {isSidebarOpen && <span className="font-extrabold text-[14px] tracking-tight">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        <div className="p-6 mt-auto">
          <button onClick={() => setShowLogoutConfirm(true)} className={`w-full flex items-center p-4 px-5 rounded-2xl text-slate-400 hover:bg-red-50 hover:text-red-500 transition-all font-black text-sm ${!isSidebarOpen && 'justify-center'}`}>
            <LogOut className={`w-5 h-5 ${isSidebarOpen ? 'mr-4' : ''}`} />
            {isSidebarOpen && <span className="tracking-tight uppercase tracking-widest text-[10px]">{t.portal.end_session}</span>}
          </button>
        </div>
      </aside>

      <div className="flex-grow flex flex-col min-w-0">
        <header className="h-20 border-b border-slate-200 bg-white flex items-center justify-between px-6 md:px-12 relative z-40">
          <div className="flex items-center space-x-3">
            <button onClick={() => setIsSidebarOpen(true)} className="p-2 -ml-2 text-slate-400 hover:text-slate-900 lg:hidden">
              <Menu className="w-6 h-6" />
            </button>
            <div className="hidden sm:flex items-center space-x-3">
              <span className="text-slate-300 font-black text-[10px] uppercase tracking-[0.4em]">{t.portal.engineer_hub}</span>
              <ChevronRight className="w-4 h-4 text-slate-200" />
            </div>
            <h2 className="text-sm font-black text-slate-900 capitalize tracking-tight">{menuItems.find(m => m.id === currentPage)?.label || 'Profile'}</h2>
          </div>
          
          <div className="flex items-center space-x-4 md:space-x-6">
            <div className="relative">
              <button 
                onClick={() => setIsLangOpen(!isLangOpen)}
                className={`flex items-center space-x-2 px-3 md:px-4 py-2 rounded-xl transition-all duration-300 border ${isLangOpen ? 'bg-slate-100 border-slate-200 text-slate-900' : 'border-transparent text-slate-400 hover:text-slate-900'}`}
              >
                <Globe className={`w-4 h-4 transition-colors ${isLangOpen ? 'text-indigo-600' : ''}`} />
                <span className="text-[10px] md:text-[11px] font-black uppercase tracking-widest">{currentLang}</span>
                <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${isLangOpen ? 'rotate-180' : ''}`} />
              </button>

              {isLangOpen && (
                <div className="absolute top-full right-0 mt-3 w-40 md:w-48 bg-white border border-slate-200 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] overflow-hidden animate-in fade-in zoom-in-95 slide-in-from-top-2 duration-200 z-[100]">
                  <div className="p-2 space-y-1">
                    {languages.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => { onLangChange(l.code); setIsLangOpen(false); }}
                        className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold flex items-center justify-between transition-all ${
                          currentLang === l.code 
                            ? 'bg-[#0F172A] text-white' 
                            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                        }`}
                      >
                        {l.label}
                        {currentLang === l.code && <Check className="w-4 h-4" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center space-x-3 md:space-x-4">
               <div className="text-right hidden sm:block">
                  <p className="text-sm md:text-base font-bold text-slate-900 tracking-tighter">{user.firstName} {user.lastName}</p>
                  <p className="text-[8px] md:text-[9px] text-[#34D399] uppercase tracking-[0.3em] font-black">{t.portal.pro_certified}</p>
               </div>
               <div className="w-9 h-9 md:w-11 md:h-11 rounded-xl md:rounded-2xl bg-[#0F172A] flex items-center justify-center text-white font-black shadow-xl ring-2 md:ring-4 ring-slate-50 overflow-hidden shrink-0">
                {user.profilePictureUrl ? (
                  <img src={user.profilePictureUrl} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  user.firstName?.[0] || 'E'
                )}
               </div>
            </div>
          </div>
        </header>

        <main className="flex-grow overflow-y-auto custom-scrollbar p-6 md:p-12">
          {renderContent()}
        </main>
      </div>

      {showLogoutConfirm && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-[#0F172A]/40 backdrop-blur-md" onClick={() => setShowLogoutConfirm(false)}></div>
          <div className="relative bg-white rounded-[2rem] p-8 md:p-10 max-w-md w-full shadow-[0_40px_100px_rgba(0,0,0,0.3)] border border-slate-100 animate-in zoom-in-95 duration-300">
            <div className="w-16 h-16 rounded-3xl bg-red-50 flex items-center justify-center mb-6 mx-auto"><AlertCircle className="w-8 h-8 text-red-500" /></div>
            <h3 className="text-2xl font-black text-slate-900 text-center mb-2 tracking-tight">{t.portal.logout_confirm_title}</h3>
            <p className="text-sm md:text-base text-slate-500 text-center font-medium mb-8 leading-relaxed">{t.portal.logout_confirm_desc}</p>
            <div className="flex flex-row gap-4">
              <button onClick={onLogout} className="flex-1 py-4 bg-red-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-red-700 transition-all shadow-xl shadow-red-100">{t.nav.logout}</button>
              <button onClick={() => setShowLogoutConfirm(false)} className="flex-1 py-4 bg-slate-100 text-slate-500 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-200 transition-all">{t.portal.cancel}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EngineerPortal;
