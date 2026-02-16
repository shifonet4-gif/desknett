
export type NavItem = {
  label: string;
  path: string;
};

export type Message = {
  role: 'user' | 'assistant';
  content: string;
};

export enum Page {
  Home = 'home',
  AboutUs = 'about',
  WhyDeskNet = 'why',
  Login = 'login',
  SignUp = 'signup',
  // Engineer Portal Pages
  Portal_Profile = 'portal_profile',
  Portal_Jobs = 'portal_jobs',
  Portal_Messages = 'portal_messages',
  Portal_Search = 'portal_search',
  Portal_News = 'portal_news',
  Portal_Settings = 'portal_settings',
  // Admin Portal Pages
  Portal_Admin_Dashboard = 'portal_admin_dashboard',
  Portal_Admin_Customers = 'portal_admin_customers',
  Portal_Admin_Tickets = 'portal_admin_tickets',
  Portal_Admin_Quotations = 'portal_admin_quotations',
  Portal_Admin_OnSiteJobs = 'portal_admin_onsite_jobs',
  Portal_Admin_CompletedJobs = 'portal_admin_completed_jobs',
  Portal_Admin_Engineers = 'portal_admin_engineers',
  Portal_Admin_ClientJobs = 'portal_admin_client_jobs',
  Portal_Admin_BillingInvoices = 'portal_admin_billing_invoices',
  Portal_Admin_Reports = 'portal_admin_reports',
  Portal_Admin_PostJobNews = 'portal_admin_post_job_news',
  Portal_Admin_News = 'portal_admin_news',
  Portal_Admin_Messages = 'portal_admin_messages',
  Portal_Admin_Settings = 'portal_admin_settings',
  // Client Portal Pages
  Portal_Client_Dashboard = 'portal_client_dashboard',
  Portal_Client_LogTicket = 'portal_client_log_ticket',
  Portal_Client_MyTickets = 'portal_client_my_tickets',
  Portal_Client_ServicesRates = 'portal_client_services_rates',
  Portal_Client_Opportunities = 'portal_client_opportunities',
  Portal_Client_Billing = 'portal_client_billing',
  Portal_Client_UserManagement = 'portal_client_user_management',
  Portal_Client_CompanyProfile = 'portal_client_company_profile',
  Portal_Client_HelpSupport = 'portal_client_help_support',
  Portal_Client_Messages = 'portal_client_messages',
}

export type Language = 'en' | 'ru' | 'uz';

export interface Ticket {
  id: string;
  title: string;
  client: string;
  region: string;
  type: string;
  description: string;
  status: 'Pending' | 'In Progress' | 'Completed';
  createdAt: string;
  hub: string;
}

export interface Job {
  id: number;
  title: string;
  company: string;
  type: string;
  location: string;
  rate: string;
  tags: string[];
  posted: string;
  applied?: boolean;
}

export interface UserSession {
  id: string;
  role: 'engineer' | 'client' | 'admin';
  email: string;
  firstName?: string;
  lastName?: string;
  companyName?: string;
  joinedAt: string;
  profilePictureUrl?: string;
}
