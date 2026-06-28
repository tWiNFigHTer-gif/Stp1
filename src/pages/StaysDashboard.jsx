import React, { useState } from 'react';
import { Home, Calendar, BarChart3, Settings, ShieldCheck, ChevronLeft, ChevronRight, Plus } from 'lucide-react';

export default function StaysDashboard() {
  const [activeTab, setActiveTab] = useState('bookings'); // Navigation sidebar active state
  const [selectedDay, setSelectedDay] = useState(15); // Selected calendar day

  // Mock data for occupants/bookings - Localized to Indian tourist details
  const liveCheckins = [
    { id: 1, guest: 'Aarav Mehta', room: 'Himalayan Suite 4', status: 'Checked In', date: 'Jun 25 - Jul 02', avatar: 'AM', price: '₹4,500/night' },
    { id: 2, guest: 'Rohan Sharma', room: 'Ganges View Cottage 10', status: 'Check-in Pending', date: 'Jun 28 - Jul 05', avatar: 'RS', price: '₹3,800/night' },
    { id: 3, guest: 'Priya Patel', room: 'Royal Palace Loft A', status: 'Checked In', date: 'Jun 20 - Jun 30', avatar: 'PP', price: '₹7,200/night' },
    { id: 4, guest: 'Divya Rao', room: 'Pine Forest Lodge 2', status: 'Checked In', date: 'Jun 24 - Jun 29', avatar: 'DR', price: '₹3,100/night' },
  ];

  // Calendar configuration
  const daysInMonth = 30;
  const startOffset = 1; // Starts on Tuesday for offset rendering
  const occupiedDays = [3, 4, 5, 10, 11, 12, 13, 18, 19, 20, 24, 25, 26, 27, 28];

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-xs overflow-hidden flex flex-col md:flex-row min-h-[600px] font-sans">
      
      {/* LEFT SIDEBAR */}
      <aside className="w-full md:w-64 bg-gray-50 border-r border-gray-200 p-6 flex flex-col justify-between">
        <div className="space-y-6">
          <div className="text-xs font-bold text-brand-navy-slate uppercase tracking-wider px-3">
            Navigation
          </div>
          
          <nav className="space-y-1.5" aria-label="Sidebar navigation">
            <button
              onClick={() => setActiveTab('properties')}
              className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
                activeTab === 'properties'
                  ? 'bg-brand-navy text-white'
                  : 'text-brand-navy-slate hover:text-brand-orange hover:bg-brand-orange/5'
              }`}
            >
              <Home className="h-4 w-4" />
              <span>Properties</span>
            </button>

            <button
              onClick={() => setActiveTab('bookings')}
              className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
                activeTab === 'bookings'
                  ? 'bg-brand-navy text-white'
                  : 'text-brand-navy-slate hover:text-brand-orange hover:bg-brand-orange/5'
              }`}
            >
              <Calendar className="h-4 w-4" />
              <span>Occupancy / Bookings</span>
            </button>

            <button
              onClick={() => setActiveTab('analytics')}
              className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
                activeTab === 'analytics'
                  ? 'bg-brand-navy text-white'
                  : 'text-brand-navy-slate hover:text-brand-orange hover:bg-brand-orange/5'
              }`}
            >
              <BarChart3 className="h-4 w-4" />
              <span>Revenue Analytics</span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
                activeTab === 'settings'
                  ? 'bg-brand-navy text-white'
                  : 'text-brand-navy-slate hover:text-brand-orange hover:bg-brand-orange/5'
              }`}
            >
              <Settings className="h-4 w-4" />
              <span>Portal Settings</span>
            </button>
          </nav>
        </div>

        {/* Brand/SaaS Footer Note */}
        <div className="mt-8 pt-4 border-t border-gray-200 text-xs text-brand-navy-slate font-medium">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="h-2 w-2 rounded-full bg-brand-green"></span>
            <span>Premium Tier Account</span>
          </div>
          <p className="text-[10px] leading-relaxed">
            Standard ISO 27001 Data Security enabled on check-ins.
          </p>
        </div>
      </aside>

      {/* CENTER SECTION */}
      <div className="flex-1 p-6 md:p-8 space-y-8 bg-white">
        
        {/* Dash Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-gray-100">
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-brand-navy">Premium Stays Management</h1>
            <p className="text-xs font-semibold text-brand-navy-slate mt-0.5">
              Live guest tracking, automated revenue projections, and room scheduling.
            </p>
          </div>
          <button className="flex items-center gap-1.5 bg-brand-navy hover:bg-brand-orange text-white text-xs font-bold px-3 py-2 rounded-lg transition-all active:scale-95 shadow-sm">
            <Plus className="h-3.5 w-3.5" /> New Booking
          </button>
        </div>

        {/* Live Check-ins strip */}
        <div>
          <h2 className="text-sm font-bold text-brand-navy-slate uppercase tracking-wider mb-3">
            Live Check-ins
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {liveCheckins.map((checkin) => (
              <div 
                key={checkin.id}
                className="p-4 rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:border-brand-orange hover:shadow-md cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                      checkin.status === 'Checked In' 
                        ? 'bg-brand-green/10 text-brand-green' 
                        : 'bg-brand-orange/10 text-brand-orange'
                    }`}>
                      {checkin.status}
                    </span>
                    <span className="text-xs font-bold text-brand-navy">{checkin.price}</span>
                  </div>
                  <h3 className="text-sm font-bold text-brand-navy group-hover:text-brand-orange transition-colors">
                    {checkin.guest}
                  </h3>
                  <p className="text-xs text-brand-navy-slate mt-0.5">{checkin.room}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-[10px] text-brand-navy-slate font-medium">
                  <span>{checkin.date}</span>
                  <div className="h-5 w-5 rounded-full bg-brand-navy text-white text-[9px] font-bold flex items-center justify-center">
                    {checkin.avatar}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Grid: Calendar & Revenue Line Graph */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Occupancy Calendar */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-sm font-bold text-brand-navy-slate uppercase tracking-wider">
                Occupancy Calendar
              </h2>
              <div className="flex items-center space-x-2">
                <button className="p-1 rounded-md border border-gray-200 hover:bg-gray-50 active:scale-90 transition-all">
                  <ChevronLeft className="h-4 w-4 text-brand-navy-slate" />
                </button>
                <span className="text-xs font-bold text-brand-navy">June 2026</span>
                <button className="p-1 rounded-md border border-gray-200 hover:bg-gray-50 active:scale-90 transition-all">
                  <ChevronRight className="h-4 w-4 text-brand-navy-slate" />
                </button>
              </div>
            </div>

            <div className="border border-gray-200 rounded-xl p-4 bg-white">
              {/* Calendar Days Heading */}
              <div className="grid grid-cols-7 gap-2 text-center text-[10px] font-extrabold text-brand-navy-slate uppercase mb-2">
                <div>Su</div>
                <div>Mo</div>
                <div>Tu</div>
                <div>We</div>
                <div>Th</div>
                <div>Fr</div>
                <div>Sa</div>
              </div>

              {/* Days Grid */}
              <div className="grid grid-cols-7 gap-2 text-center">
                {/* Offset blanks */}
                {Array.from({ length: startOffset }).map((_, i) => (
                  <div key={`offset-${i}`} className="aspect-square"></div>
                ))}
                
                {/* Days numbers */}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const isOccupied = occupiedDays.includes(day);
                  const isSelected = selectedDay === day;

                  return (
                    <button
                      key={`day-${day}`}
                      onClick={() => setSelectedDay(day)}
                      className={`aspect-square rounded-lg text-xs font-bold flex flex-col items-center justify-center transition-all relative ${
                        isSelected
                          ? 'bg-brand-navy text-white ring-2 ring-brand-orange/30'
                          : isOccupied
                            ? 'bg-brand-orange/10 text-brand-orange hover:bg-brand-orange/20'
                            : 'bg-gray-50 text-brand-navy hover:ring-2 hover:ring-brand-orange/30'
                      }`}
                    >
                      <span>{day}</span>
                      {isOccupied && !isSelected && (
                        <span className="absolute bottom-1 h-1 w-1 rounded-full bg-brand-orange"></span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Legend & Summary */}
              <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center text-[10px] text-brand-navy-slate font-medium">
                <div className="flex space-x-3">
                  <span className="flex items-center gap-1">
                    <span className="h-2.5 w-2.5 rounded-sm bg-brand-orange/20 border border-brand-orange/30"></span> Booked
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="h-2.5 w-2.5 rounded-sm bg-gray-50 border border-gray-200"></span> Available
                  </span>
                </div>
                <span>Day selected: <strong className="text-brand-navy">June {selectedDay}</strong></span>
              </div>
            </div>
          </div>

          {/* Revenue Analytics Line Graph */}
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-sm font-bold text-brand-navy-slate uppercase tracking-wider">
              Revenue Projections
            </h2>

            <div className="border border-gray-200 rounded-xl p-4 bg-white h-[262px] flex flex-col justify-between">
              
              {/* Stat Block */}
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-bold text-brand-navy-slate uppercase tracking-wider block">YTD Net Bookings</span>
                  <span className="text-2xl font-black text-brand-navy">₹18,43,200</span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-brand-green flex items-center gap-0.5 justify-end">
                    +12.4%
                  </span>
                  <span className="text-[9px] font-bold text-brand-navy-slate uppercase tracking-wider">vs last period</span>
                </div>
              </div>

              {/* Custom Line Graph (SVG) */}
              <div className="relative h-32 w-full flex items-end">
                <svg className="w-full h-full text-gray-100" viewBox="0 0 300 100" preserveAspectRatio="none">
                  {/* Grid Lines */}
                  <line x1="0" y1="20" x2="300" y2="20" stroke="#F3F4F6" strokeWidth="1" />
                  <line x1="0" y1="50" x2="300" y2="50" stroke="#F3F4F6" strokeWidth="1" />
                  <line x1="0" y1="80" x2="300" y2="80" stroke="#F3F4F6" strokeWidth="1" />

                  {/* Gradient Area under line */}
                  <defs>
                    <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FF4D00" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#FF4D00" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  <path 
                    d="M 10 90 Q 60 70 100 50 T 180 60 T 250 20 L 290 20 L 290 100 L 10 100 Z" 
                    fill="url(#chart-grad)" 
                  />

                  {/* Line Chart path */}
                  <path 
                    d="M 10 90 Q 60 70 100 50 T 180 60 T 250 20 L 290 20" 
                    fill="none" 
                    stroke="#FF4D00" 
                    strokeWidth="3.5" 
                    strokeLinecap="round" 
                  />

                  {/* Node Highlights on Hover/Active */}
                  <circle cx="100" cy="50" r="4.5" fill="#FF4D00" stroke="#FFFFFF" strokeWidth="1.5" />
                  <circle cx="250" cy="20" r="4.5" fill="#FF4D00" stroke="#FFFFFF" strokeWidth="1.5" className="animate-ping" />
                  <circle cx="250" cy="20" r="4.5" fill="#FF4D00" stroke="#FFFFFF" strokeWidth="1.5" />
                </svg>

                {/* Floating revenue value projection */}
                <div className="absolute top-[8px] right-[40px] bg-brand-navy text-white text-[9px] font-bold px-2 py-0.5 rounded shadow-sm">
                  Peak: ₹4.2L
                </div>
              </div>

              {/* Chart Labels */}
              <div className="flex justify-between items-center text-[9px] font-extrabold text-brand-navy-slate uppercase pt-1 border-t border-gray-100">
                <span>Jan</span>
                <span>Feb</span>
                <span>Mar</span>
                <span>Apr</span>
                <span>May</span>
                <span>Jun</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
