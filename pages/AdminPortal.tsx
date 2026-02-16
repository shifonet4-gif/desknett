
import React, { useState } from 'react';
import { Page, UserSession, Language, Ticket } from '../types';
import { 
  LayoutDashboard, 
  Ticket as TicketIcon, 
  FileText, 
  UserPlus, 
  CreditCard, 
  BarChart3, 
  Building2,
  MessageSquare, 
  Settings, 
  LogOut,
  ChevronDown,
  Globe,
  Activity,
  ShieldCheck,
  AlertTriangle,
  Check,
  MoreVertical
} from 'lucide-react';

interface AdminPortalProps {
  user: UserSession;
  engineers: UserSession[];
  clients: UserSession[];
  tickets: Ticket[];
  currentPage: Page;
  onNavigate: (page: Page) => void;
  onLogout: () => void;
  t: any;
  currentLang: Language;
  onLangChange: (lang: Language) => void;
}

const AdminPortal: React.FC<AdminPortalProps> = ({ 
  user, 
  engineers, 
  clients, 
  tickets,
  currentPage, 
  onNavigate, 
  onLogout, 
  t, 
  currentLang, 
  onLangChange 
}) => {
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  const menuItems = [
    { id: Page.Portal_Admin_Dashboard, label: t.admin.dashboard, icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: Page.Portal_Admin_Customers, label: t.admin.customers, icon: <Building2 className="w-5 h-5" /> },
    { id: Page.Portal_Admin_Tickets, label: t.admin.tickets, icon: <TicketIcon className="w-5 h-5" /> },
    { id: Page.Portal_Admin_Quotations, label: t.admin.quotations, icon: <FileText className="w-5 h-5" /> },
    { id: Page.Portal_Admin_Engineers, label: t.admin.engineers, icon: <UserPlus className="w-5 h-5" /> },
    { id: Page.Portal_Admin_BillingInvoices, label: t.admin.billing_invoices, icon: <CreditCard className="w-5 h-5" /> },
    { id: Page.Portal_Admin_Reports, label: t.admin.reports, icon: <BarChart3 className="w-5 h-5" /> },
    { id: Page.Portal_Admin_Messages, label: t.admin.messages, icon: <MessageSquare className="w-5 h-5" /> },
    { id: Page.Portal_Admin_Settings, label: t.admin.settings, icon: <Settings className="w-5 h-5" /> },
  ];

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'ru', label: 'Русский' },
    { code: 'uz', label: "O'zbekcha" },
  ];

  const Logo = () => (
    <div 
      className="bg-white px-4 py-2 rounded-lg inline-flex items-center font-black tracking-tighter cursor-pointer border border-slate-100 shadow-sm"
      onClick={() => onNavigate(Page.Home)}
    >
      <span className="text-[#4F2B93] text-lg uppercase leading-none">DESK</span>
      <span className="text-[#E92E8E] text-xl mx-1 font-black leading-none">&</span>
      <span className="text-[#4F2B93] text-lg uppercase leading-none">NET</span>
    </div>
  );

  const renderDashboard = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm flex flex-col justify-between h-44">
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Total Active Network</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-5xl font-black text-slate-900">{engineers.length + clients.length}</h3>
            <span className="text-xs font-bold text-emerald-500">Live Connections</span>
          </div>
        </div>
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm flex flex-col justify-between h-44">
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Global Dispatch Queue</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-5xl font-black text-slate-900">{tickets.length}</h3>
            <span className="text-xs font-bold text-amber-500">{tickets.filter(t => t.status === 'Pending').length} Awaiting Vetting</span>
          </div>
        </div>
        <div className="bg-slate-900 p-8 rounded-[2.5rem] flex flex-col justify-between h-44 text-white">
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Platform Payouts</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-4xl font-black">$48,250</h3>
            <span className="text-xs font-bold text-[#34D399]">Settled Today</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-200 p-12 text-center flex flex-col items-center shadow-sm">
         <div className="w-20 h-20 rounded-[2rem] bg-slate-50 flex items-center justify-center mb-8 border border-slate-100">
            <Activity className="w-10 h-10 text-[#DC2626]" />
         </div>
         <h4 className="text-2xl font-black text-slate-900 mb-4">{t.admin.control_center}</h4>
         <p className="text-slate-500 font-medium max-w-lg mx-auto">
           System performance is stable. {tickets.length} tickets across {clients.length} active organizations require administrative oversight.
         </p>
         <div className="mt-10 flex gap-4">
            <button onClick={() => onNavigate(Page.Portal_Admin_Tickets)} className="px-8 py-3 bg-[#DC2626] text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-red-100">Audit Dispatch Queue</button>
            <button onClick={() => onNavigate(Page.Portal_Admin_Reports)} className="px-8 py-3 bg-white border border-slate-200 text-slate-500 rounded-xl text-[10px] font-black uppercase tracking-widest">System Analytics</button>
         </div>
      </div>
    </div>
  );

  const renderTickets = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
         <h2 className="text-3xl font-black text-slate-900 tracking-tight">Global Support Queue</h2>
      </div>
      <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
         <table className="w-full">
            <tbody className="divide-y divide-slate-50">
               {tickets.length > 0 ? tickets.map((tk, i) => (
                 <tr key={i} className="hover:bg-slate-50/50 group cursor-pointer transition-all">
                    <td className="p-8">
                       <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{tk.id}</span>
                       <h4 className="text-lg font-black text-slate-900 group-hover:text-[#DC2626] transition-colors">{tk.title}</h4>
                    </td>
                    <td className="p-8">
                       <p className="text-sm font-bold text-slate-700">{tk.client}</p>
                       <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{tk.hub}</p>
                    </td>
                    <td className="p-8 text-right">
                       <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${tk.status === 'Pending' ? 'bg-amber-500 text-white shadow-lg shadow-amber-100' : 'bg-blue-500 text-white shadow-lg shadow-blue-100'}`}>{tk.status}</span>
                    </td>
                    <td className="p-8 text-right">
                       <button className="px-5 py-2 bg-slate-900 text-white rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-[#DC2626] transition-all">Vetting</button>
                    </td>
                 </tr>
               )) : (
                 <tr><td className="p-20 text-center font-bold text-slate-300 uppercase tracking-widest">No Active Tickets</td></tr>
               )}
            </tbody>
         </table>
      </div>
    </div>
  );

  const renderEngineersPage = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
         <h2 className="text-3xl font-black text-slate-900 tracking-tight">Technical Personnel</h2>
      </div>
      <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
         <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-100">
               <tr>
                  <th className="p-6 text-left text-[10px] font-black uppercase tracking-widest text-slate-400">Name</th>
                  <th className="p-6 text-left text-[10px] font-black uppercase tracking-widest text-slate-400">Email</th>
                  <th className="p-6 text-left text-[10px] font-black uppercase tracking-widest text-slate-400">Hub</th>
                  <th className="p-6 text-right text-[10px] font-black uppercase tracking-widest text-slate-400">Actions</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
               {engineers.length > 0 ? engineers.map((eng, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-all">
                     <td className="p-6 font-black text-slate-900">{eng.firstName} {eng.lastName}</td>
                     <td className="p-6 text-sm text-slate-500">{eng.email}</td>
                     <td className="p-6">
                        <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded text-[9px] font-black uppercase tracking-widest">PRO-VETTED</span>
                     </td>
                     <td className="p-6 text-right"><button className="text-slate-300 hover:text-slate-900 transition-colors"><MoreVertical className="w-4 h-4" /></button></td>
                  </tr>
               )) : (
                 <tr><td colSpan={4} className="p-20 text-center text-slate-400 italic">No manual engineers found.</td></tr>
               )}
            </tbody>
         </table>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (currentPage) {
      case Page.Portal_Admin_Dashboard: return renderDashboard();
      case Page.Portal_Admin_Tickets: return renderTickets();
      case Page.Portal_Admin_Engineers: return renderEngineersPage();
      case Page.Portal_Admin_Customers: return (
         <div className="space-y-8 animate-in fade-in duration-500">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Organization Oversight</h2>
            <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden p-20 text-center">
               <Building2 className="w-12 h-12 text-slate-100 mx-auto mb-6" />
               <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Oversight active for {clients.length} Registered Orgs</p>
            </div>
         </div>
      );
      default: return renderDashboard();
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden text-[#1E293B] relative font-sans">
      <aside className="w-72 bg-white flex flex-col border-r border-slate-200 z-50">
        <div className="p-8 pb-0">
          <div className="mb-6">
            <Logo />
          </div>
          <div className="border-t border-slate-100 pt-6 mb-8">
             <div className="inline-flex items-center px-4 py-3 bg-[#FEF2F2] border border-[#FEE2E2] rounded-xl text-[#DC2626] font-black text-[11px] tracking-widest uppercase w-full">
                <span className="w-2 h-2 bg-[#DC2626] rounded-full mr-3"></span>
                {t.admin.admin_panel_badge}
             </div>
          </div>
        </div>

        <nav className="flex-grow overflow-y-auto px-4 py-2 space-y-1 custom-scrollbar">
          {menuItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center px-4 py-3.5 rounded-xl transition-all duration-200 group ${
                  isActive ? 'bg-[#DC2626] text-white shadow-lg shadow-red-100 font-bold' : 'text-[#475569] hover:bg-slate-50 hover:text-[#1E293B] font-medium'
                }`}
              >
                <span className={`mr-4 transition-colors ${isActive ? 'text-white' : 'text-[#94A3B8] group-hover:text-[#475569]'}`}>{item.icon}</span>
                <span className="text-[15px] font-bold tracking-tight">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-6 mt-auto border-t border-slate-100 bg-white">
          <button onClick={() => setShowLogoutConfirm(true)} className="w-full flex items-center px-4 py-4 rounded-xl text-[#475569] hover:bg-red-50 hover:text-red-600 transition-all font-bold text-[15px] group">
            <LogOut className="w-5 h-5 mr-4 transition-transform group-hover:translate-x-1" />
            <span className="tracking-tight">{t.nav.logout}</span>
          </button>
        </div>
      </aside>

      <div className="flex-grow flex flex-col min-w-0 overflow-hidden">
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-10 relative z-40">
          <div className="flex items-center space-x-3">
             <div className="w-10 h-10 rounded-2xl bg-slate-900 flex items-center justify-center shadow-lg shadow-slate-200">
                <Activity className="w-5 h-5 text-[#34D399]" />
             </div>
             <div>
                <h2 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-0.5">{t.admin.control_center}</h2>
                <p className="text-sm font-bold text-slate-900 tracking-tight">{t.admin.system_status}</p>
             </div>
          </div>

          <div className="flex items-center space-x-8">
            <div className="relative">
              <button 
                onClick={() => setIsLangOpen(!isLangOpen)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 border ${isLangOpen ? 'bg-slate-100 border-slate-200 text-slate-900' : 'border-transparent text-slate-400 hover:text-slate-900'}`}
              >
                <Globe className={`w-4 h-4 transition-colors ${isLangOpen ? 'text-red-600' : ''}`} />
                <span className="text-[11px] font-black uppercase tracking-widest">{currentLang}</span>
                <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${isLangOpen ? 'rotate-180' : ''}`} />
              </button>

              {isLangOpen && (
                <div className="absolute top-full right-0 mt-3 w-48 bg-white border border-slate-200 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] overflow-hidden animate-in fade-in zoom-in-95 slide-in-from-top-2 duration-200 z-[100]">
                  <div className="p-2 space-y-1">
                    {languages.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => { onLangChange(l.code); setIsLangOpen(false); }}
                        className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold flex items-center justify-between transition-all ${
                          currentLang === l.code 
                            ? 'bg-red-600 text-white' 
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

            <div className="flex items-center space-x-4 pl-8 border-l border-slate-100">
              <div className="text-right">
                <p className="text-sm font-black text-slate-900 leading-none tracking-tight">System Admin</p>
                <p className="text-[10px] text-[#DC2626] uppercase tracking-widest mt-2 font-black">{t.admin.authorized}</p>
              </div>
              <div className="w-11 h-11 rounded-full bg-slate-100 border-2 border-white shadow-xl flex items-center justify-center text-slate-400"><ShieldCheck className="w-6 h-6" /></div>
            </div>
          </div>
        </header>
        <main className="flex-grow overflow-y-auto custom-scrollbar p-10 bg-slate-50/50">
          {renderContent()}
        </main>
      </div>

      {showLogoutConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-[#0F172A]/40 backdrop-blur-md" onClick={() => setShowLogoutConfirm(false)}></div>
          <div className="relative bg-white rounded-[2.5rem] p-10 max-w-md w-full shadow-[0_40px_100px_rgba(0,0,0,0.3)] border border-slate-100 animate-in zoom-in-95 duration-300">
            <div className="w-16 h-16 rounded-3xl bg-red-50 flex items-center justify-center mb-6 mx-auto shadow-inner"><AlertTriangle className="w-8 h-8 text-red-500" /></div>
            <h3 className="text-2xl font-black text-slate-900 text-center mb-2 tracking-tight">{t.admin.logout_confirm_title}</h3>
            <p className="text-slate-500 text-center font-medium mb-10 leading-relaxed text-sm">{t.admin.logout_confirm_desc}</p>
            <div className="flex flex-row gap-4">
              <button onClick={onLogout} className="flex-1 py-4 bg-red-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-red-700 transition-all shadow-xl shadow-red-100">{t.nav.logout}</button>
              <button onClick={() => setShowLogoutConfirm(false)} className="flex-1 py-4 bg-slate-100 text-[#475569] border border-slate-200 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-200 transition-all">{t.admin.cancel}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPortal;
