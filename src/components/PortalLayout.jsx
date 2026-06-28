import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Briefcase, Layers, Bell, CheckCircle2, ChevronDown, ShieldCheck } from 'lucide-react';

export default function PortalLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  // Get current active route or fallback
  const currentRoute = ['/jeep', '/stays'].includes(location.pathname) 
    ? location.pathname 
    : '/jeep';

  const handleWorkspaceChange = (e) => {
    navigate(e.target.value);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo Area */}
          <div className="flex items-center space-x-3">
            <div className="bg-black p-2 rounded-lg flex items-center justify-center">
              <Layers className="h-5 w-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black text-black tracking-tight flex items-center gap-1.5">
                STOP
                <span className="text-xs uppercase bg-brand-orange text-white px-1.5 py-0.5 rounded ml-1 font-bold tracking-wider">
                  Ops
                </span>
              </span>
            </div>
          </div>

          {/* Center Navigation & Workspace Selector */}
          <div className="flex items-center space-x-6">
            {/* Workspace Select */}
            <div className="flex items-center space-x-3 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200">
              <span className="text-xs font-semibold text-brand-navy-slate uppercase tracking-wider hidden sm:inline">
                Workspace
              </span>
              <div className="relative">
                <select
                  id="workspace-select"
                  value={currentRoute}
                  onChange={handleWorkspaceChange}
                  className="appearance-none bg-transparent pr-8 pl-1 py-0.5 text-sm font-bold text-brand-navy outline-none cursor-pointer focus:ring-0"
                >
                  <option value="/jeep">stop Driver Dashboard</option>
                  <option value="/stays">Premium Stays</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center text-brand-navy">
                  <ChevronDown className="h-4 w-4" />
                </div>
              </div>
            </div>

            {/* Quick Links for Desktop Navigation */}
            <nav className="hidden md:flex space-x-1" aria-label="Global Workspace navigation">
              <button
                onClick={() => navigate('/jeep')}
                className={`px-3 py-2 text-sm font-semibold rounded-md transition-colors ${
                  currentRoute === '/jeep'
                    ? 'text-brand-orange bg-brand-orange/5'
                    : 'text-brand-navy-slate hover:text-brand-navy hover:bg-gray-100'
                }`}
              >
                stop Driver Dashboard
              </button>
              <button
                onClick={() => navigate('/stays')}
                className={`px-3 py-2 text-sm font-semibold rounded-md transition-colors ${
                  currentRoute === '/stays'
                    ? 'text-brand-orange bg-brand-orange/5'
                    : 'text-brand-navy-slate hover:text-brand-navy hover:bg-gray-100'
                }`}
              >
                Premium Stays
              </button>
            </nav>
          </div>


          {/* Right Header Controls (Aesthetic Brand Utilities) */}
          <div className="flex items-center space-x-3">
            {/* Status Indicator */}
            <div className="flex items-center space-x-1.5 px-2.5 py-1 bg-brand-green/10 text-brand-green rounded-full text-xs font-bold border border-brand-green/20">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">System Live</span>
            </div>

            {/* Alert Badge */}
            <button className="p-1.5 rounded-full hover:bg-gray-100 text-brand-navy-slate relative transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-brand-orange animate-pulse"></span>
            </button>
          </div>

        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8" id="main-content">
        <Outlet />
      </main>

      {/* Corporate Light Footer */}
      <footer className="bg-white border-t border-gray-200 py-6 text-center text-xs text-brand-navy-slate font-medium">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
          <div>
            &copy; {new Date().getFullYear()} STOP Business Operations Portal. All rights reserved.
          </div>
          <div className="flex space-x-4">
            <span className="hover:text-brand-navy cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-brand-navy cursor-pointer transition-colors">Security Terms</span>
            <span className="hover:text-brand-navy cursor-pointer transition-colors flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-brand-green" /> Compliance Verified
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
