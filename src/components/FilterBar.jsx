import React from 'react';
import { Search, Filter, SlidersHorizontal, ChevronDown } from 'lucide-react';

const FilterButton = ({ label, active = false }) => (
  <button className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
    active 
      ? 'bg-brand-50 text-brand-600 border border-brand-100' 
      : 'bg-white text-slate-600 border border-slate-100 hover:bg-slate-50'
  }`}>
    {label}
    <ChevronDown size={14} className={active ? 'text-brand-400' : 'text-slate-400'} />
  </button>
);

const FilterBar = () => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" 
            placeholder="Find a ticket..." 
            className="bg-slate-50 border border-transparent rounded-xl py-2 pl-9 pr-4 text-sm focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-50 outline-none transition-all w-64"
          />
        </div>
        <div className="h-6 w-[1px] bg-slate-100 mx-1"></div>
        <FilterButton label="Status" active />
        <FilterButton label="Priority" />
        <FilterButton label="Category" />
      </div>

      <div className="flex items-center gap-2">
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all border border-transparent">
          <SlidersHorizontal size={16} />
          View Settings
        </button>
        <button className="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2 rounded-xl text-sm font-semibold shadow-lg shadow-brand-100 transition-all active:scale-95">
          New Ticket
        </button>
      </div>
    </div>
  );
};

export default FilterBar;
