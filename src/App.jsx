import React from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import StatCard from './components/StatCard';
import { Ticket, Clock, Users, CheckCircle2 } from 'lucide-react';
import TicketTable from './components/TicketTable';
import FilterBar from './components/FilterBar';

function App() {
  return (
    <div className="flex min-h-screen bg-[#f8fafc]">
      <Sidebar />
      <main className="flex-1 overflow-hidden">
        <Navbar />
        {/* Scrollable Content Area */}
        <div className="h-[calc(100vh-80px)] overflow-y-auto p-8 space-y-8">
          <div className="max-w-[1600px] mx-auto space-y-8">
            {/* Header Section */}
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Support Metrics</h2>
              <p className="text-slate-500">Real-time overview of your helpdesk capacity and performance.</p>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard 
                label="Total Tickets" 
                value="1,284" 
                trend="12.5%" 
                trendType="positive" 
                icon={Ticket} 
                color="bg-brand-50 text-brand-600"
              />
              <StatCard 
                label="Open Capacity" 
                value="42%" 
                trend="2.4%" 
                trendType="negative" 
                icon={Users} 
                color="bg-purple-50 text-purple-600"
              />
              <StatCard 
                label="Avg. Response" 
                value="1h 24m" 
                trend="8.1%" 
                trendType="positive" 
                icon={Clock} 
                color="bg-amber-50 text-amber-600"
              />
              <StatCard 
                label="Tickets Solved" 
                value="942" 
                trend="15.3%" 
                trendType="positive" 
                icon={CheckCircle2} 
                color="bg-emerald-50 text-emerald-600"
              />
            </div>

            {/* Filter Bar */}
            <FilterBar />

            {/* Ticket Table */}
            <TicketTable />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
