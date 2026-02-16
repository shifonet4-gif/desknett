
import React, { useState, useEffect } from 'react';
import { Page, Language, UserSession, Ticket, Job } from './types';
import { translations } from './translations';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import WhyDeskNet from './pages/WhyDeskNet';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import EngineerPortal from './pages/EngineerPortal';
import AdminPortal from './pages/AdminPortal';
import ClientPortal from './pages/ClientPortal';
import Footer from './components/Footer';
import DeskBot from './components/DeskBot';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [lang, setLang] = useState<Language>('en');
  const [user, setUser] = useState<UserSession | null>(null);
  
  // Persistent Global "Database"
  const [engineers, setEngineers] = useState<UserSession[]>([]);
  const [clients, setClients] = useState<UserSession[]>([]);
  const [tickets, setTickets] = useState<Ticket[]>([
    { id: 'TK-1001', title: 'Network Hub Failure', client: 'Prism Logic', region: 'UK', type: 'On-Site', description: 'Main switch down.', status: 'In Progress', createdAt: '2h ago', hub: 'London' },
    { id: 'TK-1002', title: 'Fiber Connectivity Issue', client: 'SkyNet', region: 'US', type: 'Remote Hands', description: 'Latency spike.', status: 'Pending', createdAt: '5h ago', hub: 'NYC' }
  ]);
  const [jobs, setJobs] = useState<Job[]>([
    { id: 1, title: "Senior Infrastructure Engineer", company: "SkyNet Systems", type: "Full-time", location: "Remote", rate: "$90-110/hr", tags: ["Kubernetes", "Go", "Terraform"], posted: "2h ago" },
    { id: 2, title: "Lead Frontend Architect", company: "Prism Logic", type: "Contract", location: "New York", rate: "$120/hr", tags: ["React", "Next.js"], posted: "5h ago" },
    { id: 3, title: "Security Consultant", company: "SecureRoute", type: "Part-time", location: "Remote", rate: "$150/hr", tags: ["Cybersecurity", "Compliance"], posted: "1d ago" }
  ]);

  const t = translations[lang];

  const handleRegistration = (session: UserSession) => {
    if (session.role === 'engineer') {
      setEngineers(prev => [...prev, session]);
    } else if (session.role === 'client') {
      setClients(prev => [...prev, session]);
    }
    handleLoginSuccess(session);
  };

  const handleLoginSuccess = (session: UserSession) => {
    setUser(session);
    if (session.role === 'engineer') {
      setCurrentPage(Page.Portal_Profile);
    } else if (session.role === 'admin') {
      setCurrentPage(Page.Portal_Admin_Dashboard);
    } else if (session.role === 'client') {
      setCurrentPage(Page.Portal_Client_Dashboard);
    } else {
      setCurrentPage(Page.Home);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage(Page.Home);
  };

  const addTicket = (newTicket: Omit<Ticket, 'id' | 'createdAt' | 'status'>) => {
    const ticket: Ticket = {
      ...newTicket,
      id: `TK-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: 'Just now',
      status: 'Pending'
    };
    setTickets(prev => [ticket, ...prev]);
  };

  const applyToJob = (jobId: number) => {
    setJobs(prev => prev.map(j => j.id === jobId ? { ...j, applied: true } : j));
  };

  const isEngineerPortal = Object.values(Page).filter(v => v.toString().startsWith('portal_') && !v.toString().includes('_admin_') && !v.toString().includes('_client_')).includes(currentPage);
  const isAdminPortal = Object.values(Page).filter(v => v.toString().startsWith('portal_admin_')).includes(currentPage);
  const isClientPortal = Object.values(Page).filter(v => v.toString().startsWith('portal_client_')).includes(currentPage);
  const isPortalPage = isEngineerPortal || isAdminPortal || isClientPortal;

  const renderPage = () => {
    if (isAdminPortal && user?.role === 'admin') {
      return (
        <AdminPortal 
          user={user}
          engineers={engineers}
          clients={clients}
          tickets={tickets}
          currentPage={currentPage}
          onNavigate={setCurrentPage}
          onLogout={handleLogout}
          t={t}
          currentLang={lang}
          onLangChange={setLang}
        />
      );
    }

    if (isClientPortal && user?.role === 'client') {
      return (
        <ClientPortal
          user={user}
          tickets={tickets.filter(tk => tk.client === user.companyName || tk.client === 'Your Org')}
          onLogTicket={addTicket}
          currentPage={currentPage}
          onNavigate={setCurrentPage}
          onLogout={handleLogout}
          t={t}
          currentLang={lang}
          onLangChange={setLang}
        />
      );
    }

    if (isEngineerPortal && user?.role === 'engineer') {
      return (
        <EngineerPortal 
          user={user} 
          jobs={jobs}
          onApplyJob={applyToJob}
          currentPage={currentPage} 
          onNavigate={setCurrentPage} 
          onLogout={handleLogout} 
          t={t} 
          currentLang={lang}
          onLangChange={setLang}
        />
      );
    }

    switch (currentPage) {
      case Page.Home:
        return <Home onNavigate={setCurrentPage} t={t} />;
      case Page.AboutUs:
        return <AboutUs onNavigate={setCurrentPage} t={t} />;
      case Page.WhyDeskNet:
        return <WhyDeskNet onNavigate={setCurrentPage} t={t} />;
      case Page.Login:
        return <Login onNavigate={setCurrentPage} onLoginSuccess={handleLoginSuccess} t={t} />;
      case Page.SignUp:
        return <SignUp onNavigate={setCurrentPage} onSignUpSuccess={handleRegistration} t={t} />;
      default:
        return <Home onNavigate={setCurrentPage} t={t} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0E14]">
      {!isPortalPage && (
        <Navbar 
          currentPage={currentPage} 
          onNavigate={setCurrentPage} 
          currentLang={lang}
          onLangChange={setLang}
          t={t}
        />
      )}
      <main className={`flex-grow ${!isPortalPage ? 'pt-16' : ''}`}>
        {renderPage()}
      </main>
      {!isPortalPage && <Footer onNavigate={setCurrentPage} t={t} />}
      {!isPortalPage && <DeskBot />}
    </div>
  );
};

export default App;
