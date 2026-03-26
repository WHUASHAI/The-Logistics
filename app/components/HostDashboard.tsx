'use client';

import React from 'react';
import { CapacityVisualizer } from './CapacityVisualizer';
import { MOCK_SPACES, MOCK_BOOKINGS } from '@/lib/data';
import { Users, DollarSign, Store, Clock, PackageCheck, TrendingUp } from 'lucide-react';

export const HostDashboard: React.FC = () => {
  // Mock host totals
  const totalEarnings = MOCK_SPACES.reduce((acc, space) => acc + (space.price_per_day * 15), 0); // 15 days avg
  const activeBookings = MOCK_BOOKINGS.filter(b => b.status === 'active').length;
  const pendingBookings = MOCK_BOOKINGS.filter(b => b.status === 'pending').length;

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8 bg-base-100">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-base-content tracking-tight">Host Dashboard</h1>
          <p className="text-base-content/50 font-medium">Welcome back, Space Owner. Here&apos;s your operations overview.</p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-primary btn-sm rounded-lg shadow-lg shadow-primary/20">+ Add New Space</button>
          <button className="btn btn-ghost btn-sm btn-square"><Clock size={20} /></button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="stats shadow-xl border border-base-200">
          <div className="stat">
            <div className="stat-figure text-primary">
              <DollarSign size={24} />
            </div>
            <div className="stat-title font-bold text-base-content/60 uppercase text-[10px] tracking-widest">Total Earnings</div>
            <div className="stat-value text-primary text-2xl">₱{totalEarnings.toLocaleString()}</div>
            <div className="stat-desc flex items-center gap-1 font-bold text-success">
              <TrendingUp size={12} /> +12% from last month
            </div>
          </div>
        </div>
        
        <div className="stats shadow-xl border border-base-200">
          <div className="stat">
            <div className="stat-figure text-secondary">
              <PackageCheck size={24} />
            </div>
            <div className="stat-title font-bold text-base-content/60 uppercase text-[10px] tracking-widest">Active Bookings</div>
            <div className="stat-value text-secondary text-2xl">{activeBookings}</div>
            <div className="stat-desc font-medium">3 items arriving today</div>
          </div>
        </div>

        <div className="stats shadow-xl border border-base-200">
          <div className="stat">
            <div className="stat-figure text-accent">
              <Clock size={24} />
            </div>
            <div className="stat-title font-bold text-base-content/60 uppercase text-[10px] tracking-widest">Pending Requests</div>
            <div className="stat-value text-accent text-2xl">{pendingBookings}</div>
            <div className="stat-desc font-medium text-warning animate-pulse">Needs immediate response</div>
          </div>
        </div>

        <div className="stats shadow-xl border border-base-200">
          <div className="stat">
            <div className="stat-figure text-info">
              <Store size={24} />
            </div>
            <div className="stat-title font-bold text-base-content/60 uppercase text-[10px] tracking-widest">Managed Spaces</div>
            <div className="stat-value text-info text-2xl">{MOCK_SPACES.length}</div>
            <div className="stat-desc font-medium">95% overall uptime</div>
          </div>
        </div>
      </div>

      {/* Capacity & Tables Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column: Space Inventory & Capacity */}
        <div className="lg:col-span-1 space-y-6">
          <h3 className="text-xl font-black flex items-center gap-2">
            <Store size={20} className="text-primary" /> Space Capacity
          </h3>
          <div className="space-y-4">
            {MOCK_SPACES.map(space => (
              <div key={space.id} className="card bg-base-100 border border-base-200 hover:border-primary/30 transition-colors cursor-pointer group">
                <div className="card-body p-4">
                  <h4 className="font-bold text-sm truncate group-hover:text-primary transition-colors">{space.title}</h4>
                  <CapacityVisualizer 
                    totalCapacity={space.capacity_sqm} 
                    usedCapacity={Math.floor(space.capacity_sqm * (parseInt(space.id.replace('s', '')) / 5))} // Deterministic for demo
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column: Recent Bookings Table */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xl font-black flex items-center gap-2">
            <Users size={20} className="text-secondary" /> Recent Bookings
          </h3>
          <div className="overflow-x-auto bg-base-100 border border-base-200 rounded-2xl shadow-xl">
            <table className="table w-full">
              <thead>
                <tr className="bg-base-200/50">
                  <th className="font-black text-base-content/60 uppercase text-[10px] tracking-widest">Space</th>
                  <th className="font-black text-base-content/60 uppercase text-[10px] tracking-widest">Merchant</th>
                  <th className="font-black text-base-content/60 uppercase text-[10px] tracking-widest">Dates</th>
                  <th className="font-black text-base-content/60 uppercase text-[10px] tracking-widest text-center">Status</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_BOOKINGS.map(booking => {
                  const space = MOCK_SPACES.find(s => s.id === booking.space_id);
                  return (
                    <tr key={booking.id} className="hover:bg-base-200/30 transition-colors">
                      <td className="font-bold text-sm">{space?.title}</td>
                      <td>
                        <div className="flex items-center gap-2">
                          <div className="avatar placeholder">
                            <div className="bg-neutral-focus text-neutral-content rounded-full w-8">
                              <span className="text-xs">MA</span>
                            </div>
                          </div>
                          <span className="font-medium text-xs">Merchant Alpha</span>
                        </div>
                      </td>
                      <td className="text-xs text-base-content/60 tabular-nums">
                        {booking.start_date} <br/>
                        <span className="opacity-40">to</span> <br/>
                        {booking.end_date}
                      </td>
                      <td className="text-center">
                        <span className={`badge badge-sm font-bold rounded-md ${
                          booking.status === 'active' ? 'badge-success' : 'badge-warning'
                        }`}>
                          {booking.status.toUpperCase()}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
