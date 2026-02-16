
import React from 'react';
import { Shield, Bell, User, Lock, Eye, Globe, ChevronRight } from 'lucide-react';

interface PortalSettingsProps {
  t: any;
}

const PortalSettings: React.FC<PortalSettingsProps> = ({ t }) => {
  const sections = [
    { id: 'account', title: t.portal.account_settings, icon: <User className="w-5 h-5" />, desc: "Update your personal details and legal identity." },
    { id: 'notifications', title: t.portal.notifications, icon: <Bell className="w-5 h-5" />, desc: "Customize when and how you hear from us." },
    { id: 'security', title: t.portal.security, icon: <Shield className="w-5 h-5" />, desc: "Protect your account with advanced authentication." },
    { id: 'privacy', title: t.portal.privacy, icon: <Lock className="w-5 h-5" />, desc: "Control your visibility and data preferences." },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-500 text-slate-900">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">{t.portal.settings}</h1>
          <p className="text-slate-500 font-medium">Account management and platform configuration.</p>
        </div>
        <button className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold shadow-lg shadow-slate-200 hover:bg-slate-800 transition-all">
          {t.portal.save_changes}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {sections.map(section => (
          <div key={section.id} className="bg-white border border-slate-200 rounded-[1.5rem] p-6 flex items-center justify-between group hover:shadow-md transition-all cursor-pointer shadow-sm">
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all">
                {section.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-0.5 group-hover:text-indigo-600 transition-colors">{section.title}</h3>
                <p className="text-xs text-slate-400 font-medium">{section.desc}</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-200 group-hover:text-slate-400 transition-all" />
          </div>
        ))}
      </div>

      <div className="pt-10 border-t border-slate-200">
        <h3 className="text-lg font-bold text-slate-900 mb-6 uppercase tracking-widest text-[10px] text-slate-400">{t.portal.preferences}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
           <div className="flex items-center justify-between p-6 bg-white border border-slate-200 rounded-3xl shadow-sm">
              <div className="flex items-center">
                 <Globe className="w-5 h-5 text-slate-300 mr-4" />
                 <span className="text-slate-700 font-bold text-sm">{t.portal.language_label}</span>
              </div>
              <span className="text-indigo-600 font-black text-[10px] uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-lg border border-indigo-100">{t.nav.langName}</span>
           </div>
           <div className="flex items-center justify-between p-6 bg-white border border-slate-200 rounded-3xl shadow-sm">
              <div className="flex items-center">
                 <Eye className="w-5 h-5 text-slate-300 mr-4" />
                 <span className="text-slate-700 font-bold text-sm">{t.portal.theme_mode}</span>
              </div>
              <div className="w-10 h-5 bg-slate-100 rounded-full relative p-0.5 flex items-center cursor-pointer border border-slate-200">
                 <div className="w-4 h-4 bg-white shadow-sm border border-slate-200 rounded-full"></div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default PortalSettings;
