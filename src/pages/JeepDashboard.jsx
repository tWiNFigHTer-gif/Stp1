import React, { useState, useEffect } from 'react';
import { Navigation, AlertTriangle, User, CheckCircle, DollarSign, Calendar, ShieldAlert, ArrowRight, AlertCircle, RefreshCw } from 'lucide-react';

export default function JeepDashboard() {
  // Application Interactive States
  const [isOnline, setIsOnline] = useState(true);
  const [isSheetExpanded, setIsSheetExpanded] = useState(true);
  const [activeSheetView, setActiveSheetView] = useState('manifest'); // 'manifest', 'pricing', 'schedule'
  
  // Passenger Manifest State (Simulates starting with 4/6 check-ins) - Localized to Indian tourist names
  const [passengers, setPassengers] = useState([
    { seat: '1A', name: 'Aarav Mehta', bookingId: 'STP-9482', time: '10:30 AM', status: 'Verified' },
    { seat: '1B', name: 'Priya Sharma', bookingId: 'STP-4839', time: '10:32 AM', status: 'Verified' },
    { seat: '2A', name: 'Rajesh Patel', bookingId: 'STP-1029', time: '10:35 AM', status: 'Waiting' },
    { seat: '2B', name: 'Sunita Rao', bookingId: 'STP-5521', time: '10:38 AM', status: 'Waiting' },
  ]);

  // Telemetry & Driving Simulation States - Localized to Rishikesh
  const [vehiclePos, setVehiclePos] = useState({ x: 100, y: 450 }); // Map coordinates (Start Point)
  const [isDriving, setIsDriving] = useState(false);
  const [hasArrived, setHasArrived] = useState(false);
  const [speed, setSpeed] = useState(0);
  const [distanceRemaining, setDistanceRemaining] = useState(2.4);
  const [etaMinutes, setEtaMinutes] = useState(8);

  // Simulated Live Booking Requests (Toasts)
  const [bookingToast, setBookingToast] = useState(null);

  // Handle passenger verification
  const handleVerify = (seatToVerify) => {
    setPassengers(prev =>
      prev.map(p => p.seat === seatToVerify ? { ...p, status: 'Verified' } : p)
    );
  };

  // Simulation: Add passenger manually via sandbox
  const handleAddPassengerManually = () => {
    if (passengers.length === 4) {
      setPassengers(prev => [
        ...prev,
        { seat: '3A', name: 'Amit Verma', bookingId: 'STP-7741', time: '10:41 AM', status: 'Waiting' }
      ]);
    } else if (passengers.length === 5) {
      setPassengers(prev => [
        ...prev,
        { seat: '3B', name: 'Rohan Gupta', bookingId: 'STP-8893', time: '10:44 AM', status: 'Waiting' }
      ]);
    }
  };

  // Reset shift simulation
  const handleResetSimulation = () => {
    setPassengers([
      { seat: '1A', name: 'Aarav Mehta', bookingId: 'STP-9482', time: '10:30 AM', status: 'Verified' },
      { seat: '1B', name: 'Priya Sharma', bookingId: 'STP-4839', time: '10:32 AM', status: 'Verified' },
      { seat: '2A', name: 'Rajesh Patel', bookingId: 'STP-1029', time: '10:35 AM', status: 'Waiting' },
      { seat: '2B', name: 'Sunita Rao', bookingId: 'STP-5521', time: '10:38 AM', status: 'Waiting' },
    ]);
    setVehiclePos({ x: 100, y: 450 });
    setIsDriving(false);
    setHasArrived(false);
    setSpeed(0);
    setDistanceRemaining(2.4);
    setEtaMinutes(8);
    setBookingToast(null);
    setActiveSheetView('manifest');
  };

  // Run driving path simulation loop (Updates position on map)
  const handleStartDriving = () => {
    if (isDriving || passengers.length < 6) return;
    setIsDriving(true);
    setHasArrived(false);
    setIsSheetExpanded(false); // Minimize sheet to show map simulation clearly
    
    let progress = 0;
    const interval = setInterval(() => {
      progress += 1;
      
      // Calculate coordinates along the route
      let newX = 100;
      let newY = 450;
      if (progress <= 50) {
        // Segment 1: Horizontal Driving from (100, 450) -> (500, 450)
        newX = 100 + (progress / 50) * (500 - 100);
        newY = 450;
      } else {
        // Segment 2: Vertical Driving from (500, 450) -> (500, 150)
        newX = 500;
        newY = 450 - ((progress - 50) / 50) * (450 - 150);
      }
      setVehiclePos({ x: newX, y: newY });

      // Speed profiling (Accelerating, Cruising, Decelerating at corners and stop)
      let newSpeed = 0;
      if (progress < 10) {
        newSpeed = progress * 4.5;
      } else if (progress >= 10 && progress <= 40) {
        newSpeed = 45;
      } else if (progress > 40 && progress <= 60) {
        newSpeed = 18; // Cornering
      } else if (progress > 60 && progress < 90) {
        newSpeed = 42;
      } else {
        newSpeed = Math.max(0, (100 - progress) * 4);
      }
      setSpeed(Math.round(newSpeed));

      // Distance countdown (from 2.4 km)
      const dist = Math.max(0, 2.4 * (1 - progress / 100));
      setDistanceRemaining(parseFloat(dist.toFixed(2)));

      // ETA countdown (from 8 minutes)
      const eta = Math.max(0, Math.round(8 * (1 - progress / 100)));
      setEtaMinutes(eta);

      if (progress >= 100) {
        clearInterval(interval);
        setSpeed(0);
        setDistanceRemaining(0.0);
        setEtaMinutes(0);
        setIsDriving(false);
        setHasArrived(true);
        setIsSheetExpanded(true); // Re-open sheet upon arrival
      }
    }, 120); // 12 seconds total travel time
  };

  // Simulate incoming booking alerts when driver is ONLINE
  useEffect(() => {
    if (!isOnline || passengers.length >= 6 || isDriving || hasArrived) return;

    const timer = setTimeout(() => {
      if (passengers.length === 4) {
        setBookingToast({
          seat: '3A',
          name: 'Amit Verma',
          bookingId: 'STP-7741',
          time: '10:41 AM',
        });
      } else if (passengers.length === 5) {
        setBookingToast({
          seat: '3B',
          name: 'Rohan Gupta',
          bookingId: 'STP-8893',
          time: '10:44 AM',
        });
      }
    }, 7000); // Trigger after 7 seconds online

    return () => clearTimeout(timer);
  }, [isOnline, passengers.length, isDriving, hasArrived]);

  // Handle Toast Actions
  const handleAcceptBooking = () => {
    if (!bookingToast) return;
    setPassengers(prev => [
      ...prev,
      { seat: bookingToast.seat, name: bookingToast.name, bookingId: bookingToast.bookingId, time: bookingToast.time, status: 'Waiting' }
    ]);
    setBookingToast(null);
  };

  const handleDeclineBooking = () => {
    setBookingToast(null);
  };

  // Handle Quick Control Toggles
  const handleTogglePricing = () => {
    setActiveSheetView(prev => prev === 'pricing' ? 'manifest' : 'pricing');
  };

  const handleToggleSchedule = () => {
    setActiveSheetView(prev => prev === 'schedule' ? 'manifest' : 'schedule');
  };

  const handleTriggerEmergency = () => {
    alert("⚠️ EMERGENCY WARNING RECEIVED!\n\nSTOP Dispatch services have locked your vehicle coordinates and routed nearby assistance. Keep calm and remain with your vehicle.");
  };

  const totalCapacity = 6;
  const currentPassengerCount = passengers.length;
  const isQueueFull = currentPassengerCount >= totalCapacity;

  return (
    <div className="relative w-full h-[calc(100vh-120px)] min-h-[650px] bg-gray-100 rounded-2xl overflow-hidden border border-gray-300 shadow-xl flex flex-col justify-between font-sans">
      
      {/* SECTION 1: MAP-FIRST BACKGROUND */}
      <div className="absolute inset-0 z-0 bg-sky-50">
        {/* Custom full-screen map graphics using inline SVG */}
        <svg className="w-full h-full text-gray-200" viewBox="0 0 800 600" preserveAspectRatio="none">
          <defs>
            <pattern id="city-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E2E8F0" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#city-grid)" />
          
          {/* River Representation */}
          <path d="M -50 200 C 200 250, 400 150, 850 300 L 850 350 C 400 200, 200 300, -50 250 Z" fill="#BAE6FD" opacity="0.7" />

          {/* Major Streets (White Roads with Dark Gray Outline) */}
          <path d="M 100 0 L 100 600" stroke="#CBD5E1" strokeWidth="20" fill="none" />
          <path d="M 100 0 L 100 600" stroke="#FFFFFF" strokeWidth="16" fill="none" />

          <path d="M 500 0 L 500 600" stroke="#CBD5E1" strokeWidth="20" fill="none" />
          <path d="M 500 0 L 500 600" stroke="#FFFFFF" strokeWidth="16" fill="none" />

          <path d="M 0 150 L 800 150" stroke="#CBD5E1" strokeWidth="20" fill="none" />
          <path d="M 0 150 L 800 150" stroke="#FFFFFF" strokeWidth="16" fill="none" />

          <path d="M 0 450 L 800 450" stroke="#CBD5E1" strokeWidth="24" fill="none" />
          <path d="M 0 450 L 800 450" stroke="#FFFFFF" strokeWidth="20" fill="none" />

          {/* Navigation route line (Bold Blue/Purple line) */}
          <path d="M 100 450 L 500 450 L 500 150" stroke="#2563EB" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.85" />
          <path d="M 100 450 L 500 450 L 500 150" stroke="#3B82F6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />

          {/* Landmark Pins */}
          {/* Start Point */}
          <circle cx="100" cy="450" r="10" fill="#EF4444" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="100" cy="450" r="4" fill="#FFFFFF" />

          {/* Current Vehicle Position */}
          <g transform={`translate(${vehiclePos.x}, ${vehiclePos.y})`} className={isDriving ? "" : "animate-pulse"}>
            <circle cx="0" cy="0" r="15" fill="#FF4D00" fillOpacity="0.2" />
            <circle cx="0" cy="0" r="9" fill="#FF4D00" stroke="#FFFFFF" strokeWidth="2" />
            <polygon points="0,-4 -3,3 3,3" fill="#FFFFFF" transform={isDriving && vehiclePos.y < 450 ? "rotate(0)" : "rotate(90)"} />
          </g>

          {/* Target Destination (Laxman Jhula) */}
          <circle cx="500" cy="150" r="12" fill="#10B981" stroke="#FFFFFF" strokeWidth="2" />
          <polygon points="500,144 495,154 505,154" fill="#FFFFFF" />
        </svg>

        {/* TOP FLOATING OVERLAYS */}
        <div className="absolute top-4 left-4 right-4 z-10 flex flex-wrap gap-2 items-center justify-between pointer-events-none">
          {/* Brand Logo Pill */}
          <div className="bg-white border border-gray-300 shadow-md rounded-full px-4 py-2 flex items-center space-x-2 pointer-events-auto">
            <span className="text-xl font-black text-black tracking-tight select-none">STOP</span>
            <div className="h-2 w-2 rounded-full bg-brand-orange"></div>
          </div>

          {/* Floating Status & Navigation info chips */}
          <div className="flex items-center gap-2 pointer-events-auto flex-wrap">
            <div className="bg-white border border-gray-300 shadow-md rounded-lg px-3 py-1.5 flex items-center space-x-1.5 text-xs font-bold text-black">
              <Navigation className="h-3.5 w-3.5 text-blue-600 rotate-45" />
              <span>{isDriving ? `Driving: ${speed} km/h` : 'Route: Laxman Jhula Stand'}</span>
            </div>
            
            <div className="bg-brand-orange border border-brand-orange-hover text-white shadow-md rounded-lg px-3 py-1.5 flex items-center space-x-1.5 text-xs font-bold">
              <AlertTriangle className="h-3.5 w-3.5 text-white" />
              <span>{isDriving ? `${distanceRemaining} km remaining` : 'Traffic Alert: Congested'}</span>
            </div>

            {isDriving && (
              <div className="bg-black text-white border border-black shadow-md rounded-lg px-3 py-1.5 flex items-center space-x-1.5 text-xs font-bold">
                <span>ETA: {etaMinutes} mins</span>
              </div>
            )}
          </div>

          {/* Chunky Online/Offline toggle */}
          <div className="pointer-events-auto">
            <button
              onClick={() => setIsOnline(!isOnline)}
              className={`border shadow-md rounded-full px-4 py-2 text-xs font-black uppercase tracking-wider transition-all duration-300 flex items-center gap-2 ${
                isOnline
                  ? 'bg-black text-white border-black'
                  : 'bg-white text-gray-400 border-gray-300'
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${isOnline ? 'bg-brand-green' : 'bg-gray-300'} ${isOnline && !isDriving ? 'animate-ping' : ''}`}></span>
              <span>{isOnline ? 'Online' : 'Offline'}</span>
            </button>
          </div>
        </div>

        {/* DYNAMIC BOOKING ALERT TOAST */}
        {bookingToast && (
          <div className="absolute top-16 left-1/2 transform -translate-x-1/2 z-20 w-[90%] max-w-sm bg-black border-2 border-brand-orange text-white shadow-2xl rounded-2xl p-4 flex flex-col gap-3 pointer-events-auto animate-bounce">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-brand-orange" />
                <div>
                  <span className="text-[10px] font-black text-brand-orange uppercase tracking-wider block">Incoming Passenger</span>
                  <h4 className="text-sm font-black">{bookingToast.name}</h4>
                </div>
              </div>
              <span className="text-xs font-extrabold bg-brand-orange/20 text-brand-orange px-2 py-0.5 rounded border border-brand-orange/30">
                Seat {bookingToast.seat}
              </span>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={handleAcceptBooking}
                className="flex-1 bg-brand-green hover:bg-brand-green-hover text-white text-xs font-black uppercase py-2 rounded-lg border-2 border-black transition-all active:scale-95 shadow-sm"
              >
                Accept
              </button>
              <button
                onClick={handleDeclineBooking}
                className="flex-1 bg-white hover:bg-gray-100 text-black text-xs font-black uppercase py-2 rounded-lg border-2 border-black transition-all active:scale-95 shadow-sm"
              >
                Decline
              </button>
            </div>
          </div>
        )}

        {/* TRANSIT ARRIVAL SUCCESS OVERLAY */}
        {hasArrived && (
          <div className="absolute inset-0 bg-black/60 z-30 flex items-center justify-center p-4 pointer-events-auto">
            <div className="bg-white border-4 border-black p-8 rounded-2xl max-w-sm w-full text-center space-y-6 shadow-2xl">
              <div className="h-16 w-16 bg-brand-green text-white rounded-full flex items-center justify-center mx-auto border-4 border-black">
                <CheckCircle className="h-10 w-10" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-black text-black">Arrival Successful</h3>
                <p className="text-sm font-bold text-gray-500">
                  Delivered all 6 passengers to Laxman Jhula Stand on schedule.
                </p>
              </div>

              <div className="border border-dashed border-gray-300 rounded-lg p-3 bg-gray-50 text-left space-y-1">
                <div className="text-xs font-bold text-gray-500">TRIP REPORT:</div>
                <div className="text-xs font-black text-black flex justify-between">
                  <span>Passenger Count:</span> <span>6 / 6</span>
                </div>
                <div className="text-xs font-black text-black flex justify-between">
                  <span>Trip Duration:</span> <span>8 mins</span>
                </div>
                <div className="text-xs font-black text-black flex justify-between text-brand-green">
                  <span>Gross Fare:</span> <span>₹1,800.00</span>
                </div>
              </div>

              <button
                onClick={handleResetSimulation}
                className="w-full bg-[#FF4D00] hover:bg-brand-orange-hover text-white text-xs font-black uppercase tracking-wider py-4 rounded-xl border-2 border-black transition-all active:scale-95 shadow-md flex items-center justify-center gap-2"
              >
                <RefreshCw className="h-4 w-4" />
                <span>Start New Shift</span>
              </button>
            </div>
          </div>
        )}

        {/* Floating Simulation Sandbox */}
        <div className="absolute top-20 left-4 z-10 bg-white/95 border border-gray-300 shadow-lg rounded-xl p-3 max-w-[220px] pointer-events-auto space-y-2">
          <div className="text-[10px] font-black text-gray-500 uppercase tracking-wider">Simulation Sandbox</div>
          <p className="text-xs font-medium text-black">Fill driver manifest to head to drop point.</p>
          <div className="flex gap-1">
            <button
              onClick={handleAddPassengerManually}
              disabled={isQueueFull}
              className={`flex-1 text-[10px] font-bold py-1.5 px-2 rounded-md transition-all ${
                isQueueFull 
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-black hover:bg-brand-orange text-white'
              }`}
            >
              +1 Visitor
            </button>
            <button
              onClick={handleResetSimulation}
              className="bg-gray-100 hover:bg-gray-200 text-black text-[10px] font-bold py-1.5 px-2 rounded-md"
            >
              Reset All
            </button>
          </div>
        </div>
      </div>

      {/* SECTION 2: THE DRIVER BOTTOM SHEET */}
      <section 
        id="driver-bottom-sheet"
        className={`relative z-10 bg-white border-t border-gray-300 shadow-2xl transition-all duration-500 ease-in-out flex flex-col ${
          isSheetExpanded ? 'h-[65%] sm:h-[60%]' : 'h-[76px]'
        }`}
      >
        {/* Pull tab handle */}
        <button 
          onClick={() => setIsSheetExpanded(!isSheetExpanded)}
          className="w-full flex flex-col items-center py-2 cursor-pointer focus:outline-none hover:bg-gray-50 border-b border-gray-100"
          aria-label="Toggle Bottom Sheet Height"
        >
          <div className="w-12 h-1.5 bg-gray-300 rounded-full mb-1"></div>
        </button>

        {/* Sheet Content Wrapper */}
        <div className="flex-1 flex flex-col justify-between overflow-hidden">
          
          {/* Header Row */}
          <div className="px-6 py-3 flex items-center justify-between border-b border-gray-200 bg-gray-50">
            <div className="flex items-center space-x-3">
              <div className="bg-black text-white p-2 rounded-lg">
                <User className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-extrabold text-black leading-tight">Vikram Singh</h2>
                <p className="text-xs font-black text-brand-orange uppercase tracking-wider">UK-07-TA-1234</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Service Class</span>
              <span className="text-xs font-black text-black uppercase">Jeep Tourist Shuttle</span>
            </div>
          </div>

          {/* Scrollable Middle Container */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            
            {/* SECTION 3: SMART QUEUE HUB */}
            <div className="border-2 border-black rounded-xl p-4 bg-white shadow-sm space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-black text-gray-500 uppercase tracking-wider">Smart Queue</span>
                <span className="text-xs font-black text-black bg-gray-100 px-2 py-0.5 rounded">
                  {currentPassengerCount}/{totalCapacity} Visitors
                </span>
              </div>
              
              {/* Thick Linear Progress Bar */}
              <div className="w-full bg-gray-100 h-4 border border-black rounded-full overflow-hidden">
                <div 
                  className="bg-brand-green h-full border-r border-black transition-all duration-500" 
                  style={{ width: `${(currentPassengerCount / totalCapacity) * 100}%` }}
                ></div>
              </div>

              {/* Departure typography */}
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 pt-1">
                <div>
                  <h3 className="text-lg font-black text-black tracking-tight">Target Departure: 10:45 AM</h3>
                  <p className="text-xs font-bold text-gray-500">
                    {isQueueFull 
                      ? 'Queue filled! Ready for transit.' 
                      : `Waiting for ${totalCapacity - currentPassengerCount} more visitors...`}
                  </p>
                </div>
                
                {/* Active Indicator alert */}
                {!isQueueFull && (
                  <div className="flex items-center gap-1.5 text-xs text-brand-orange font-bold self-start sm:self-center">
                    <AlertCircle className="h-4 w-4 animate-bounce" />
                    <span>Awaiting Booking</span>
                  </div>
                )}
              </div>

              {/* Massive Full Width Primary Button */}
              <button
                id="head-to-bus-stand-btn"
                disabled={!isQueueFull || isDriving}
                onClick={handleStartDriving}
                className={`w-full py-4 rounded-xl border-2 font-black uppercase text-sm tracking-widest flex items-center justify-center gap-2 transition-all shadow-md active:scale-98 ${
                  isDriving
                    ? 'bg-blue-600 border-black text-white cursor-wait'
                    : isQueueFull
                      ? 'bg-[#FF4D00] border-black text-white hover:bg-brand-orange-hover cursor-pointer'
                      : 'bg-gray-100 border-gray-300 text-gray-400 cursor-not-allowed'
                }`}
              >
                {isDriving ? (
                  <>
                    <span>Driving to Stand...</span>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                  </>
                ) : (
                  <>
                    <span>Head to Drop Point</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>

            {/* SECTION 4: DYNAMIC SLIDES: MANIFEST, PRICING, OR SCHEDULE */}
            
            {activeSheetView === 'manifest' && (
              <div className="space-y-3 animate-fadeIn">
                <h3 className="text-xs font-black text-gray-500 uppercase tracking-wider">
                  Tourist Manifest
                </h3>
                
                <div className="divide-y divide-gray-200 border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                  {passengers.map((passenger) => (
                    <div 
                      key={passenger.seat} 
                      className="p-4 bg-white flex items-center justify-between hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center space-x-4">
                        {/* Seat indicator */}
                        <div className="h-10 w-10 border-2 border-black bg-white rounded-lg flex items-center justify-center font-black text-sm text-black">
                          {passenger.seat}
                        </div>
                        
                        {/* Guest details */}
                        <div>
                          <h4 className="text-sm font-black text-black">{passenger.name}</h4>
                          <div className="flex space-x-2 text-[10px] font-bold text-gray-500 mt-0.5">
                            <span>ID: {passenger.bookingId}</span>
                            <span>•</span>
                            <span>Time: {passenger.time}</span>
                          </div>
                        </div>
                      </div>

                      {/* Status Button Action */}
                      <div>
                        {passenger.status === 'Verified' ? (
                          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-green/10 text-brand-green text-xs font-black rounded-lg border border-brand-green/20">
                            <CheckCircle className="h-3.5 w-3.5" />
                            <span>Verified</span>
                          </span>
                        ) : (
                          <button
                            onClick={() => handleVerify(passenger.seat)}
                            className="px-4 py-1.5 bg-black hover:bg-brand-orange text-white text-xs font-black uppercase tracking-wider rounded-lg border-2 border-black transition-all active:scale-95 shadow-sm"
                          >
                            Verify
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSheetView === 'pricing' && (
              <div className="space-y-3 animate-fadeIn">
                <div className="flex justify-between items-center">
                  <h3 className="text-xs font-black text-gray-500 uppercase tracking-wider">
                    Pricing Breakdown
                  </h3>
                  <button 
                    onClick={() => setActiveSheetView('manifest')}
                    className="text-xs font-bold text-brand-orange hover:underline"
                  >
                    Back to Manifest
                  </button>
                </div>
                
                <div className="border border-black rounded-xl p-4 bg-white shadow-sm space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                      <span className="text-[10px] font-bold text-gray-500 uppercase block">Base Seat Fare</span>
                      <span className="text-base font-black text-black">₹250</span>
                    </div>
                    <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                      <span className="text-[10px] font-bold text-gray-500 uppercase block">Off-Road Surcharge</span>
                      <span className="text-base font-black text-black">₹50</span>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-3 flex justify-between items-center text-sm font-black text-black">
                    <span>Total Fare Per Passenger:</span>
                    <span className="text-brand-orange">₹300</span>
                  </div>

                  <div className="border-t border-gray-200 pt-3 space-y-2 text-xs text-gray-600 font-bold">
                    <div className="flex justify-between">
                      <span>Total Booked Seats ({currentPassengerCount}):</span>
                      <span className="text-black font-black">₹{currentPassengerCount * 300}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>STOP Platform Service Fee (10%):</span>
                      <span className="text-black font-black">-₹{(currentPassengerCount * 300 * 0.1).toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between text-brand-green font-black pt-2 border-t border-dashed border-gray-200 text-sm">
                      <span>Est. Net Earnings:</span>
                      <span>₹{(currentPassengerCount * 300 * 0.9).toFixed(0)}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeSheetView === 'schedule' && (
              <div className="space-y-3 animate-fadeIn">
                <div className="flex justify-between items-center">
                  <h3 className="text-xs font-black text-gray-500 uppercase tracking-wider">
                    Jeep Dispatch Schedule
                  </h3>
                  <button 
                    onClick={() => setActiveSheetView('manifest')}
                    className="text-xs font-bold text-brand-orange hover:underline"
                  >
                    Back to Manifest
                  </button>
                </div>
                
                <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm divide-y divide-gray-200">
                  {/* Current Slot */}
                  <div className="p-4 bg-brand-orange/5 border-l-4 border-brand-orange flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black text-black">10:45 AM Departure</span>
                        <span className="bg-brand-orange text-white text-[9px] font-black px-1.5 py-0.5 rounded uppercase">Current Run</span>
                      </div>
                      <div className="text-[11px] font-semibold text-gray-600 mt-1">
                        Bus Stop Pickup: <strong className="text-black">10:50 AM</strong>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-black text-black block">{currentPassengerCount} / 6 booked</span>
                      <span className="text-[9px] font-semibold text-gray-500 uppercase tracking-wider">
                        {currentPassengerCount >= 6 ? 'Full Load' : `${6 - currentPassengerCount} seats left`}
                      </span>
                    </div>
                  </div>

                  {/* Slot 2 */}
                  <div className="p-4 bg-white flex items-center justify-between">
                    <div>
                      <span className="text-xs font-black text-black">11:30 AM Departure</span>
                      <div className="text-[11px] font-semibold text-gray-600 mt-1">
                        Bus Stop Pickup: <strong className="text-black">11:35 AM</strong>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-black text-black block">4 / 6 booked</span>
                      <span className="text-[9px] font-semibold text-gray-500 uppercase tracking-wider">2 seats left</span>
                    </div>
                  </div>

                  {/* Slot 3 */}
                  <div className="p-4 bg-white flex items-center justify-between">
                    <div>
                      <span className="text-xs font-black text-black">12:15 PM Departure</span>
                      <div className="text-[11px] font-semibold text-gray-600 mt-1">
                        Bus Stop Pickup: <strong className="text-black">12:20 PM</strong>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-black text-black block">2 / 6 booked</span>
                      <span className="text-[9px] font-semibold text-gray-500 uppercase tracking-wider">4 seats left</span>
                    </div>
                  </div>

                  {/* Slot 4 */}
                  <div className="p-4 bg-white flex items-center justify-between opacity-60">
                    <div>
                      <span className="text-xs font-black text-black">01:00 PM Departure</span>
                      <div className="text-[11px] font-semibold text-gray-600 mt-1">
                        Bus Stop Pickup: <strong className="text-black">01:05 PM</strong>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-black text-black block">0 / 6 booked</span>
                      <span className="text-[9px] font-semibold text-gray-500 uppercase tracking-wider">Empty</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* SECTION 5: QUICK CONTROLS */}
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex items-center gap-3">
            
            {/* Pricing Control */}
            <button 
              onClick={handleTogglePricing}
              className={`flex-1 border rounded-xl p-3 flex items-center justify-center gap-2 text-xs font-black transition-all active:scale-95 shadow-xs ${
                activeSheetView === 'pricing'
                  ? 'bg-black text-white border-black'
                  : 'bg-white text-black border-gray-300 hover:border-black'
              }`}
            >
              <DollarSign className="h-4 w-4" />
              <span>Pricing</span>
            </button>

            {/* Schedule Control */}
            <button 
              onClick={handleToggleSchedule}
              className={`flex-1 border rounded-xl p-3 flex items-center justify-center gap-2 text-xs font-black transition-all active:scale-95 shadow-xs ${
                activeSheetView === 'schedule'
                  ? 'bg-black text-white border-black'
                  : 'bg-white text-black border-gray-300 hover:border-black'
              }`}
            >
              <Calendar className="h-4 w-4" />
              <span>Schedule</span>
            </button>

            {/* Emergency Support Button */}
            <button 
              onClick={handleTriggerEmergency}
              className="flex-1 bg-[#EF4444] hover:bg-[#DC2626] border border-black text-white rounded-xl p-3 flex items-center justify-center gap-2 text-xs font-black shadow-xs transition-all active:scale-95"
            >
              <ShieldAlert className="h-4 w-4 text-white" />
              <span>Emergency</span>
            </button>

          </div>

        </div>

      </section>

    </div>
  );
}
