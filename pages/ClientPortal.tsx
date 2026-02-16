
import React, { useState, useEffect } from 'react';
import { Page, UserSession, Language, Ticket } from '../types';
import { 
  LayoutDashboard, PlusSquare, Ticket as TicketIcon, Layers, Briefcase, CreditCard, 
  Users, Building, HelpCircle, MessageSquare, LogOut, ChevronRight, 
  Menu, Globe, ChevronDown, Zap, Activity, 
  ArrowRight, DollarSign, MapPin, Monitor, Clock, Loader2, AlertTriangle, Check,
  Search, Bell, ShieldCheck, Mail, Filter, Download, ExternalLink, MoreVertical, Plus,
  FileText, Shield, UserCheck, Timer
} from 'lucide-react';

interface ClientPortalProps {
  user: UserSession;
  tickets: Ticket[];
  onLogTicket: (ticket: any) => void;
  currentPage: Page;
  onNavigate: (page: Page) => void;
  onLogout: () => void;
  t: any;
  currentLang: Language;
  onLangChange: (lang: Language) => void;
}

const ClientPortal: React.FC<ClientPortalProps> = ({ 
  user, 
  tickets,
  onLogTicket,
  currentPage, 
  onNavigate, 
  onLogout, 
  t,
  currentLang,
  onLangChange 
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDashboardExpanded, setIsDashboardExpanded] = useState(true);

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'ru', label: 'Русский' },
    { code: 'uz', label: "O'zbekcha" },
  ];

  // Fix: Updated subpages to match requested Admin/Client Dashboard Widgets
  const dashboardSubPages = [
    { id: Page.Portal_Client_MyTickets, label: t.client.dashboard_sections.approval, desc: t.client.dashboard_sections.approval_desc, icon: <UserCheck className="w-4 h-4" /> },
    { id: Page.Portal_Client_Opportunities, label: t.client.dashboard_sections.live, desc: t.client.dashboard_sections.live_desc, icon: <Activity className="w-4 h-4" /> },
    { id: Page.Portal_Client_Billing, label: t.client.dashboard_sections.settlement, desc: t.client.dashboard_sections.settlement_desc, icon: <CreditCard className="w-4 h-4" /> },
    { id: Page.Portal_Client_UserManagement, label: t.client.dashboard_sections.talent, desc: t.client.dashboard_sections.talent_desc, icon: <Users className="w-4 h-4" /> },
    { id: Page.Portal_Client_Messages, label: t.client.dashboard_sections.messages, desc: t.client.dashboard_sections.messages_desc, icon: <MessageSquare className="w-4 h-4" /> },
  ];

  const menuItems = [
    { id: Page.Portal_Client_LogTicket, label: t.client.menu.log_ticket, icon: <PlusSquare className="w-5 h-5" /> },
    { id: Page.Portal_Client_Opportunities, label: t.client.menu.opportunities, icon: <Briefcase className="w-5 h-5" /> },
    { id: Page.Portal_Client_CompanyProfile, label: t.client.menu.company_profile, icon: <Building className="w-5 h-5" /> },
    { id: Page.Portal_Client_Messages, label: t.client.menu.messages, icon: <MessageSquare className="w-5 h-5" /> },
    { id: Page.Portal_Client_HelpSupport, label: t.client.menu.help_support, icon: <HelpCircle className="w-5 h-5" /> },
  ];

  const [ticketForm, setTicketForm] = useState({
    title: '',
    region: 'United Kingdom (London Hub)',
    type: 'On-Site (Field Dispatch)',
    description: ''
  });

  const handleTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const hub = ticketForm.region.includes('London') ? 'London' : 
                ticketForm.region.includes('NYC') ? 'NYC' : 
                ticketForm.region.includes('Tashkent') ? 'Tashkent' : 'Global';
    setTimeout(() => {
      onLogTicket({
        title: ticketForm.title,
        region: ticketForm.region,
        type: ticketForm.type,
        description: ticketForm.description,
        client: user.companyName || 'Your Org',
        hub: hub
      });
      setIsSubmitting(false);
      setTicketForm({ title: '', region: 'United Kingdom (London Hub)', type: 'On-Site (Field Dispatch)', description: '' });
      onNavigate(Page.Portal_Client_MyTickets);
    }, 1500);
  };

  const Logo = () => (
    <div 
      className="bg-white px-5 py-2.5 rounded-xl inline-flex items-center font-black tracking-tighter cursor-pointer border border-slate-100 shadow-lg hover:scale-105 transition-all duration-300"
      onClick={() => onNavigate(Page.Home)}
    >
      <span className="text-[#4F2B93] text-xl uppercase leading-none">DESK</span>
      <span className="text-[#E92E8E] text-2xl mx-1 font-black leading-none">&</span>
      <span className="text-[#4F2B93] text-xl uppercase leading-none">NET</span>
    </div>
  );

  const PageHeader = ({ title, subtitle, icon }: { title: string, subtitle: string, icon: React.ReactNode }) => (
    <div className="flex flex-col md:flex-row md:items-center gap-6 mb-12">
      <div className="w-20 h-20 rounded-3xl bg-[#0EA5E9]/10 border border-[#0EA5E9]/20 flex items-center justify-center text-[#0EA5E9] shadow-inner">
        {React.cloneElement(icon as React.ReactElement<any>, { className: "w-10 h-10" })}
      </div>
      <div>
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none mb-3">{title}</h1>
        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{subtitle}</p>
      </div>
    </div>
  );

  const renderDashboard = () => (
    <div className="space-y-12 animate-in fade-in duration-700 max-w-[1400px] mx-auto pb-20">
      {/* PRIMARY HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5"><LayoutDashboard className="w-40 h-40" /></div>
        <div className="flex items-center gap-8 relative z-10">
          <div className="w-24 h-24 rounded-[2rem] bg-emerald-50 text-emerald-500 flex items-center justify-center shadow-inner shrink-0">
            <LayoutDashboard className="w-12 h-12" />
          </div>
          <div>
            <h1 className="text-5xl font-black text-slate-900 tracking-tight leading-none mb-4">
              {t.client.welcome_back}, {user.firstName || 'Client'}
            </h1>
            <div className="flex items-center gap-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">
              <span className="flex items-center gap-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                {t.client.system_health}: <span className="text-emerald-500 font-black">{t.client.operational}</span>
              </span>
              <span className="w-1.5 h-1.5 bg-slate-200 rounded-full"></span>
              <span className="flex items-center gap-3">
                <Globe className="w-3.5 h-3.5 text-slate-300" />
                {t.client.global_hubs}: <span className="text-slate-900">142</span>
              </span>
            </div>
          </div>
        </div>
        <button onClick={() => onNavigate(Page.Portal_Client_LogTicket)} className="px-12 py-6 bg-[#0F172A] text-white rounded-2xl font-black text-[11px] uppercase tracking-[0.4em] hover:bg-emerald-500 hover:text-[#0F172A] transition-all shadow-2xl relative z-10 flex items-center gap-4">
           {t.client.log_technical_ticket} <PlusSquare className="w-5 h-5" />
        </button>
      </div>
      
      {/* REDESIGNED DASHBOARD WIDGETS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* 1. Approval Queue */}
        <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all cursor-pointer group" onClick={() => onNavigate(Page.Portal_Client_MyTickets)}>
          <div className="flex justify-between items-start mb-10">
            <div className="w-16 h-16 bg-amber-50 text-amber-500 rounded-2xl flex items-center justify-center group-hover:bg-amber-500 group-hover:text-white transition-all">
               <UserCheck className="w-8 h-8" />
            </div>
            <span className="text-4xl font-black text-slate-900 tracking-tighter">04</span>
          </div>
          <h3 className="text-2xl font-black text-slate-900 mb-2">{t.client.dashboard_sections.approval}</h3>
          <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">{t.client.dashboard_sections.approval_desc}</p>
        </div>

        {/* 2. Live Dispatch */}
        <div className="bg-[#0F172A] p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden cursor-pointer group" onClick={() => onNavigate(Page.Portal_Client_Opportunities)}>
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-emerald-500 rounded-full blur-[60px] opacity-10 group-hover:opacity-30 transition-all"></div>
          <div className="flex justify-between items-start mb-10 relative z-10">
            <div className="w-16 h-16 bg-white/5 border border-white/10 text-emerald-400 rounded-2xl flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-[#0F172A] transition-all">
               <Activity className="w-8 h-8" />
            </div>
            <span className="text-4xl font-black text-white tracking-tighter">12</span>
          </div>
          <h3 className="text-2xl font-black text-white mb-2 relative z-10">{t.client.dashboard_sections.live}</h3>
          <p className="text-slate-500 font-bold text-xs uppercase tracking-widest relative z-10">{t.client.dashboard_sections.live_desc}</p>
        </div>

        {/* 3. Settlement Hub */}
        <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all cursor-pointer group" onClick={() => onNavigate(Page.Portal_Client_Billing)}>
          <div className="flex justify-between items-start mb-10">
            <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-all">
               <CreditCard className="w-8 h-8" />
            </div>
            <span className="text-4xl font-black text-slate-900 tracking-tighter">02</span>
          </div>
          <h3 className="text-2xl font-black text-slate-900 mb-2">{t.client.dashboard_sections.settlement}</h3>
          <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">{t.client.dashboard_sections.settlement_desc}</p>
        </div>

        {/* 4. Talent Status */}
        <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all cursor-pointer group" onClick={() => onNavigate(Page.Portal_Client_UserManagement)}>
          <div className="flex justify-between items-start mb-10">
            <div className="w-16 h-16 bg-indigo-50 text-indigo-500 rounded-2xl flex items-center justify-center group-hover:bg-indigo-500 group-hover:text-white transition-all">
               <Users className="w-8 h-8" />
            </div>
            <span className="text-4xl font-black text-slate-900 tracking-tighter">08</span>
          </div>
          <h3 className="text-2xl font-black text-slate-900 mb-2">{t.client.dashboard_sections.talent}</h3>
          <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">{t.client.dashboard_sections.talent_desc}</p>
        </div>

        {/* 5. Communications */}
        <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all cursor-pointer group lg:col-span-2" onClick={() => onNavigate(Page.Portal_Client_Messages)}>
          <div className="flex justify-between items-start mb-10">
            <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center group-hover:bg-rose-500 group-hover:text-white transition-all">
               <MessageSquare className="w-8 h-8" />
            </div>
            <div className="flex items-center gap-4">
              <span className="px-4 py-1.5 bg-rose-500 text-white rounded-full text-[10px] font-black uppercase tracking-widest">New</span>
              <span className="text-4xl font-black text-slate-900 tracking-tighter">05</span>
            </div>
          </div>
          <h3 className="text-2xl font-black text-slate-900 mb-2">{t.client.dashboard_sections.messages}</h3>
          <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">{t.client.dashboard_sections.messages_desc}</p>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (currentPage) {
      case Page.Portal_Client_Dashboard: return renderDashboard();
      case Page.Portal_Client_MyTickets: return (
        <div className="space-y-8 animate-in fade-in duration-500 max-w-[1400px] mx-auto pb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <PageHeader title={t.client.menu.my_tickets} subtitle="Management of active field tickets" icon={<TicketIcon />} />
            <div className="flex gap-4 mb-12">
               <div className="relative group">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
                  <input type="text" placeholder="Filter..." className="pl-12 pr-6 py-4 bg-white border border-slate-100 rounded-2xl font-bold text-slate-900 outline-none focus:border-emerald-500 transition-all shadow-sm w-full md:w-80" />
               </div>
               <button className="p-4 bg-white border border-slate-100 rounded-2xl text-slate-400 hover:text-emerald-500 hover:border-emerald-200 transition-all shadow-sm">
                 <Filter className="w-6 h-6" />
               </button>
            </div>
          </div>
          <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="px-10 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Reference</th>
                  <th className="px-10 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Technical Scope</th>
                  <th className="px-10 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Operational Hub</th>
                  <th className="px-10 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Status</th>
                  <th className="px-10 py-6 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {tickets.map((tk, i) => (
                  <tr key={i} className="group hover:bg-slate-50 transition-all cursor-pointer">
                    <td className="px-10 py-8 text-sm font-black text-slate-900 tracking-tight">{tk.id}</td>
                    <td className="px-10 py-8">
                      <div className="text-sm font-bold text-slate-900 mb-1">{tk.title}</div>
                      <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{tk.type}</div>
                    </td>
                    <td className="px-10 py-8 text-sm font-bold text-slate-600">{tk.hub} Hub</td>
                    <td className="px-10 py-8">
                      <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border ${tk.status === 'Completed' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : tk.status === 'In Progress' ? 'bg-blue-50 text-blue-600 border-blue-100' : 'bg-amber-50 text-amber-600 border-amber-100'}`}>
                        {tk.status}
                      </span>
                    </td>
                    <td className="px-10 py-8 text-right">
                      <button className="p-3 text-slate-300 hover:text-slate-900 transition-colors">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
      case Page.Portal_Client_Billing: return (
        <div className="space-y-12 animate-in fade-in duration-500 max-w-[1400px] mx-auto pb-20">
          <PageHeader title={t.client.equity_finance} subtitle={t.client.financial_oversight} icon={<CreditCard />} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#0F172A] p-10 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-emerald-500 rounded-full blur-[80px] opacity-20 transition-all group-hover:opacity-40"></div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-10">{t.client.current_balance}</p>
              <h2 className="text-5xl font-black tracking-tighter mb-4">$12,450.00</h2>
              <p className="text-xs font-bold text-emerald-500 flex items-center gap-2"><Check className="w-3 h-3" /> All invoices settled</p>
            </div>
            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col justify-between">
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-10">{t.client.unpaid_invoices}</p>
               <h2 className="text-5xl font-black tracking-tighter text-slate-900">$0.00</h2>
               <button className="mt-8 text-[11px] font-black text-emerald-500 uppercase tracking-widest hover:text-emerald-700 transition-colors flex items-center">
                 VIEW LEDGER <ChevronRight className="w-4 h-4 ml-1" />
               </button>
            </div>
            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col justify-between">
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-10">{t.client.payment_method}</p>
               <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-8 bg-slate-100 rounded border border-slate-200 flex items-center justify-center font-black text-[10px]">VISA</div>
                  <span className="text-sm font-bold text-slate-900">•••• 4421</span>
               </div>
               <button className="text-[11px] font-black text-slate-400 uppercase tracking-widest hover:text-slate-900 transition-colors">UPDATE METHOD</button>
            </div>
          </div>
          <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm">
            <header className="px-10 py-8 border-b border-slate-50 flex justify-between items-center">
              <h4 className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400">{t.client.transaction_history}</h4>
              <button className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center hover:text-slate-900 transition-colors">
                <Download className="w-4 h-4 mr-2" /> EXPORT PDF
              </button>
            </header>
            <div className="divide-y divide-slate-50">
               {[
                 { id: 'INV-442', date: 'June 12, 2026', amount: '$4,500.00', status: 'Paid', method: 'Wire Transfer' },
                 { id: 'INV-441', date: 'May 10, 2026', amount: '$7,950.00', status: 'Paid', method: 'Corporate Card' }
               ].map((inv, i) => (
                 <div key={i} className="px-10 py-8 flex items-center justify-between hover:bg-slate-50/50 transition-colors">
                    <div className="flex items-center gap-8">
                       <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-300"><FileText className="w-6 h-6" /></div>
                       <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{inv.id}</p>
                          <h5 className="text-lg font-bold text-slate-900 leading-none">{inv.amount}</h5>
                       </div>
                    </div>
                    <div className="text-right">
                       <p className="text-sm font-bold text-slate-900">{inv.date}</p>
                       <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">{inv.status}</p>
                    </div>
                 </div>
               ))}
            </div>
          </div>
        </div>
      );
      default: return renderDashboard();
    }
  };

  const isDashboardActive = currentPage === Page.Portal_Client_Dashboard || dashboardSubPages.some(sp => sp.id === currentPage);

  return (
    <div className="flex h-screen bg-[#FDFDFD] overflow-hidden font-['Manrope'] text-slate-900 relative">
      <aside className={`bg-white border-r border-slate-100 transition-all duration-700 flex flex-col relative z-50 ${isSidebarOpen ? 'w-[320px]' : 'w-24'}`}>
        <div className="p-10 pb-4">
          <div className={`transition-all duration-500 ${!isSidebarOpen && 'scale-75 -ml-5 opacity-0'}`}>
            <Logo />
          </div>
          {!isSidebarOpen && (
             <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center text-white mx-auto mb-10 shadow-lg">
                <ShieldCheck className="w-6 h-6" />
             </div>
          )}
        </div>

        <nav className="flex-grow px-5 space-y-1.5 custom-scrollbar overflow-x-hidden pt-10">
          <div className="space-y-1">
            <button 
              onClick={() => {
                onNavigate(Page.Portal_Client_Dashboard);
                setIsDashboardExpanded(!isDashboardExpanded);
              }} 
              className={`w-full flex items-center p-4 px-6 rounded-2xl transition-all duration-300 group ${isDashboardActive ? 'bg-emerald-500 text-white shadow-[0_10px_25px_rgba(16,185,129,0.3)]' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-900'}`}
            >
              <span className={`${isSidebarOpen ? 'mr-5' : 'mx-auto'} transition-colors ${isDashboardActive ? 'text-white' : 'text-slate-300 group-hover:text-emerald-500'}`}>
                <LayoutDashboard className="w-5 h-5" />
              </span>
              {isSidebarOpen && <span className="text-[14px] font-black flex-grow text-left tracking-tight">{t.client.menu.dashboard}</span>}
              {isSidebarOpen && <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isDashboardExpanded ? 'rotate-180' : ''}`} />}
            </button>

            {isSidebarOpen && isDashboardExpanded && (
              <div className="mt-1 space-y-1 animate-in slide-in-from-top-2 duration-300 pl-4">
                {dashboardSubPages.map((sub) => (
                  <button 
                    key={sub.id} 
                    onClick={() => onNavigate(sub.id)} 
                    className={`w-full flex items-center p-3 px-6 rounded-xl transition-all group ${currentPage === sub.id ? 'bg-slate-100 text-slate-900 font-bold border-l-4 border-emerald-500' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-700'}`}
                  >
                    <span className={`mr-4 transition-colors ${currentPage === sub.id ? 'text-emerald-500' : 'text-slate-300 group-hover:text-emerald-400'}`}>{sub.icon}</span>
                    <span className="text-[12px] font-bold tracking-tight">{sub.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="h-[1px] bg-slate-50 my-4 mx-4"></div>
          {menuItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button key={item.id} onClick={() => onNavigate(item.id)} className={`w-full flex items-center p-4 px-6 rounded-2xl transition-all duration-300 group ${isActive ? 'bg-emerald-500 text-white shadow-[0_10px_25px_rgba(16,185,129,0.3)]' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-900'}`}>
                <span className={`${isSidebarOpen ? 'mr-5' : 'mx-auto'} transition-colors ${isActive ? 'text-white' : 'text-slate-300 group-hover:text-emerald-500'}`}>{item.icon}</span>
                {isSidebarOpen && <span className="text-[14px] font-black flex-grow text-left tracking-tight">{item.label}</span>}
                {isSidebarOpen && isActive && <ChevronRight className="w-4 h-4 opacity-50" />}
              </button>
            );
          })}
        </nav>

        <div className="p-8 mt-auto">
          <button onClick={() => setShowLogoutConfirm(true)} className={`w-full flex items-center p-5 px-6 rounded-2xl text-slate-300 hover:bg-red-50 hover:text-red-600 transition-all font-black text-sm group ${!isSidebarOpen && 'justify-center'}`}>
            <LogOut className={`w-5 h-5 ${isSidebarOpen ? 'mr-5' : ''}`} />
            {isSidebarOpen && <span className="tracking-[0.2em] uppercase font-black text-[10px]">{t.client.log_out}</span>}
          </button>
        </div>
      </aside>

      <div className="flex-grow flex flex-col min-w-0 overflow-hidden relative">
        <header className="h-24 bg-white/80 backdrop-blur-xl border-b border-slate-100 flex items-center justify-between px-12 flex-shrink-0 relative z-40">
          <div className="flex items-center gap-8">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-3 -ml-3 text-slate-300 hover:text-slate-900 rounded-xl hover:bg-slate-50 transition-all active:scale-90"><Menu className="w-6 h-6" /></button>
            <div className="flex items-center gap-5">
               <span className="text-slate-200 font-black text-[11px] uppercase tracking-[0.5em] hidden md:block">{t.client.internal_system}</span>
               <ChevronRight className="w-4 h-4 text-slate-100 hidden md:block" />
               <h2 className="text-sm font-black text-slate-900 tracking-tight uppercase tracking-widest">
                  {dashboardSubPages.find(sp => sp.id === currentPage)?.label || menuItems.find(m => m.id === currentPage)?.label || "OPERATIONS"}
               </h2>
            </div>
          </div>
          <div className="flex items-center gap-8">
            <div className="hidden lg:flex items-center gap-4 pr-8 border-r border-slate-100">
               <button className="p-2.5 text-slate-300 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-all relative">
                 <Bell className="w-5 h-5" />
                 <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
               </button>
               <button className="p-2.5 text-slate-300 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-all">
                 <Mail className="w-5 h-5" />
               </button>
            </div>
            <div className="relative">
              <button onClick={() => setIsLangOpen(!isLangOpen)} className={`flex items-center space-x-3 px-4 py-2 rounded-xl transition-all duration-300 ${isLangOpen ? 'bg-slate-50 text-slate-900' : 'text-slate-400 hover:text-slate-900'}`}>
                <Globe className={`w-4 h-4 transition-colors ${isLangOpen ? 'text-emerald-500' : ''}`} />
                <span className="text-[11px] font-black uppercase tracking-widest">{currentLang}</span>
                <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${isLangOpen ? 'rotate-180' : ''}`} />
              </button>
              {isLangOpen && (
                <div className="absolute top-full right-0 mt-4 w-48 bg-white border border-slate-100 rounded-2xl shadow-2xl z-[100] animate-in fade-in zoom-in-95 duration-200 p-2">
                    {languages.map((l) => (
                      <button key={l.code} onClick={() => { onLangChange(l.code); setIsLangOpen(false); }} className={`w-full text-left px-5 py-3 rounded-xl text-[13px] font-black flex items-center justify-between transition-all ${currentLang === l.code ? 'bg-emerald-500 text-white' : 'text-slate-500 hover:bg-slate-50'}`}>{l.label}{currentLang === l.code && <Check className="w-4 h-4" />}</button>
                    ))}
                </div>
              )}
            </div>
            <div className="flex items-center gap-4">
               <div className="text-right hidden sm:block">
                  <p className="text-sm font-black text-slate-900 tracking-tight leading-none mb-1">Authenticated</p>
                  <p className="text-[10px] text-emerald-500 font-black uppercase tracking-widest">{t.client.portal_title}</p>
               </div>
               <div className="w-12 h-12 rounded-2xl bg-[#0EA5E9] flex items-center justify-center text-white font-black text-xl shadow-xl shadow-[#0EA5E9]/20 border-2 border-white ring-4 ring-slate-50 overflow-hidden cursor-pointer hover:scale-110 transition-transform">
                {user.profilePictureUrl ? (
                  <img src={user.profilePictureUrl} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  user.firstName?.[0] || 'C'
                )}
               </div>
            </div>
          </div>
        </header>
        <main className="flex-grow overflow-y-auto custom-scrollbar p-12 lg:p-16">
          {renderContent()}
        </main>
      </div>
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300" onClick={() => setShowLogoutConfirm(false)}></div>
          <div className="relative bg-white rounded-[2.5rem] p-10 max-w-md w-full shadow-[0_40px_100px_rgba(0,0,0,0.3)] border border-slate-100 animate-in zoom-in-95 duration-500">
            <div className="w-16 h-16 rounded-3xl bg-red-50 flex items-center justify-center mb-6 mx-auto shadow-inner"><AlertTriangle className="w-8 h-8 text-red-500" /></div>
            <h3 className="text-2xl font-black text-slate-900 text-center mb-2 tracking-tight">{t.client.logout_confirm_title}</h3>
            <p className="text-slate-400 text-center font-medium mb-10 leading-relaxed text-sm">{t.client.logout_confirm_desc}</p>
            <div className="flex flex-row gap-4">
              <button onClick={onLogout} className="flex-1 py-4 bg-red-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-red-700 transition-all shadow-xl shadow-red-100">{t.client.log_out}</button>
              <button onClick={() => setShowLogoutConfirm(false)} className="flex-1 py-4 bg-slate-100 text-slate-500 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-200 transition-all">{t.client.cancel}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClientPortal;
