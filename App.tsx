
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
import { authApi, ticketsApi, jobsApi, clientsApi } from './lib/api';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [lang, setLang] = useState<Language>('en');
  const [user, setUser] = useState<UserSession | null>(null);
  const [loading, setLoading] = useState(false);
  
  // Persistent Global "Database"
  const [engineers, setEngineers] = useState<UserSession[]>([]);
  const [clients, setClients] = useState<UserSession[]>([]);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);

  const t = translations[lang];

  // Load data from backend on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [ticketsData, jobsData, clientsData] = await Promise.all([
          ticketsApi.getAll(),
          jobsApi.getAll(),
          clientsApi.getAll(),
        ]);
        
        setTickets(ticketsData || []);
        setJobs(jobsData || []);
        setClients(clientsData || []);
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleRegistration = async (session: UserSession) => {
    try {
      // Data is already saved via the API in the signup page
      if (session.role === 'engineer') {
        setEngineers(prev => [...prev, session]);
      } else if (session.role === 'client') {
        const clientsData = await clientsApi.getAll();
        setClients(clientsData || []);
      }
      handleLoginSuccess(session);
    } catch (error) {
      console.error('Registration error:', error);
    }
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

  const addTicket = async (newTicket: Omit<Ticket, 'id' | 'createdAt' | 'status'>) => {
    try {
      const ticket = await ticketsApi.create(
        newTicket.title,
        newTicket.client,
        newTicket.region,
        newTicket.type,
        newTicket.description,
        newTicket.hub
      );
      setTickets(prev => [ticket, ...prev]);
    } catch (error) {
      console.error('Error creating ticket:', error);
    }
  };

  const applyToJob = async (jobId: number) => {
    if (!user) return;
    try {
      await jobsApi.apply(jobId, user.id);
      setJobs(prev => prev.map(j => j.id === jobId ? { ...j, applied: true } : j));
    } catch (error) {
      console.error('Error applying to job:', error);
    }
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
