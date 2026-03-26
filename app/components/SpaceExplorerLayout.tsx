'use client';

import React, { useState } from 'react';
import { SpaceCard } from './SpaceCard';
import { MOCK_SPACES, MOCK_CONTAINERS } from '@/lib/data';
import { Search, Package, Store, MapPin, Navigation } from 'lucide-react';
import dynamic from 'next/dynamic';

// Import map dynamically to avoid SSR issues with Leaflet
const LogisticsMap = dynamic(() => import('./LogisticsMap').then(mod => mod.LogisticsMap), { 
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-[#1a1c1e] flex flex-col items-center justify-center gap-4">
      <div className="loading loading-spinner loading-lg text-primary"></div>
      <span className="text-xs font-black uppercase tracking-[0.3em] text-white/30">Initializing Global Tracking...</span>
    </div>
  )
});

export const SpaceExplorerLayout: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'warehouses' | 'containers'>('warehouses');
  const [highlightId, setHighlightId] = useState<string | null>(null);

  const filteredSpaces = MOCK_SPACES.filter(s => 
    s.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredContainers = MOCK_CONTAINERS.filter(c => 
    c.serialNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.owner.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-80px)] overflow-hidden bg-base-100">
      {/* Sidebar: Command Panel */}
      <aside className="w-full lg:w-[450px] flex flex-col border-r border-base-200 h-full bg-base-100 shadow-2xl z-20">
        
        {/* Navigation Tabs */}
        <div className="flex p-4 gap-2 bg-base-200/50">
          <button 
            onClick={() => setActiveTab('warehouses')}
            className={`btn btn-sm flex-1 gap-2 rounded-xl transition-all ${activeTab === 'warehouses' ? 'btn-primary shadow-lg shadow-primary/20' : 'btn-ghost'}`}
          >
            <Store size={14} /> Warehouses
          </button>
          <button 
            onClick={() => setActiveTab('containers')}
            className={`btn btn-sm flex-1 gap-2 rounded-xl transition-all ${activeTab === 'containers' ? 'btn-secondary shadow-lg shadow-secondary/20' : 'btn-ghost'}`}
          >
            <Package size={14} /> Containers
          </button>
        </div>

        {/* Global Search */}
        <div className="p-4 border-b border-base-200 space-y-4">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40 group-focus-within:text-primary transition-colors" size={18} />
            <input 
              type="text" 
              placeholder={activeTab === 'warehouses' ? "Search Warehouses..." : "Track Maersk Serial (MSKU...)"} 
              className="input input-bordered w-full pl-10 focus:input-primary transition-all rounded-xl font-bold text-sm h-12 bg-base-100 shadow-inner"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Scrollable Results */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
          <div className="flex justify-between items-center px-1">
            <h3 className="font-black text-[10px] uppercase tracking-widest opacity-40">
              {activeTab === 'warehouses' ? `${filteredSpaces.length} Active Nodes` : `${filteredContainers.length} Live Shipments`}
            </h3>
            <span className="badge badge-outline badge-xs font-bold opacity-30 tracking-tighter">PH-NORTH-REGION</span>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {activeTab === 'warehouses' ? (
              filteredSpaces.map(space => (
                <div 
                  key={space.id} 
                  onClick={() => setHighlightId(space.id)}
                  className={`cursor-pointer transition-all duration-300 ${highlightId === space.id ? 'ring-2 ring-primary ring-offset-2 rounded-2xl' : ''}`}
                >
                  <SpaceCard space={space} />
                </div>
              ))
            ) : (
              filteredContainers.map(container => (
                <div 
                  key={container.id}
                  onClick={() => setHighlightId(container.id)}
                  className={`card card-compact bg-base-100 border border-base-200 hover:border-secondary transition-all cursor-pointer shadow-sm hover:shadow-md group ${highlightId === container.id ? 'ring-2 ring-secondary ring-offset-2' : ''}`}
                >
                  <div className="card-body p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex flex-col">
                        <span className="text-[10px] font-black text-secondary uppercase tracking-widest">{container.owner} Fleet</span>
                        <h4 className="font-black text-lg tracking-tighter group-hover:text-secondary transition-colors">{container.serialNumber}</h4>
                      </div>
                      <div className={`badge badge-sm font-bold ${container.status === 'docked' ? 'badge-info' : 'badge-warning'}`}>
                        {container.status.toUpperCase()}
                      </div>
                    </div>
                    <div className="flex flex-col gap-1 text-[11px] font-bold opacity-60">
                      <div className="flex items-center gap-2"><MapPin size={12} /> Last Location: PH Port</div>
                      <div className="flex items-center gap-2"><Package size={12} /> Contents: {container.contents}</div>
                    </div>
                    <div className="mt-3 flex justify-between items-center">
                      <span className="text-[9px] font-black opacity-30">REF: {container.id.toUpperCase()}</span>
                      <button className="btn btn-xs btn-secondary rounded-lg font-black">24/7 Logs</button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </aside>

      {/* Main Content: Logistics Map */}
      <section className="flex-1 relative bg-base-200 overflow-hidden">
        <LogisticsMap highlightId={highlightId} />
        
        {/* Map Context Info */}
        <div className="absolute bottom-8 right-8 z-[1000] hidden md:block">
          <div className="bg-base-100/90 backdrop-blur-md p-6 rounded-3xl shadow-2xl border border-base-200 max-w-xs">
            <h4 className="font-black text-[10px] uppercase tracking-[0.2em] mb-4 opacity-50 flex items-center gap-2">
               <Navigation size={12} /> Operational Context
            </h4>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
                  <Store size={20} />
                </div>
                <div>
                  <div className="text-xs font-black">Secure Warehousing</div>
                  <div className="text-[10px] opacity-50">Manila & Cebu Hubs Active</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center text-white shadow-lg shadow-secondary/20">
                  <Package size={20} />
                </div>
                <div>
                  <div className="text-xs font-black">Maersk Container Fleet</div>
                  <div className="text-[10px] opacity-50">Live Tracking: Port of Manila</div>
                </div>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-base-200">
               <div className="flex items-center justify-between text-[10px] font-black">
                  <span className="opacity-40">SYSTEM LATENCY</span>
                  <span className="text-success tracking-widest">12ms (OPTIMAL)</span>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
