'use client';

import React, { useState } from 'react';
import { SpaceExplorerLayout } from './components/SpaceExplorerLayout';
import { HostDashboard } from './components/HostDashboard';
import { Store, LayoutDashboard, Menu, LogOut, Bell, User } from 'lucide-react';

export default function Home() {
  const [activeView, setActiveView] = useState<'merchant' | 'host'>('merchant');

  return (
    <div className="min-h-screen bg-base-100 flex flex-col">
      {/* Redesigned Enterprise Navbar */}
      <header className="navbar bg-base-100 border-b border-base-200 px-6 py-4 sticky top-0 z-[100] shadow-sm min-h-[80px]">
        {/* Navbar Start: Enterprise Logo */}
        <div className="navbar-start">
          <div className="flex items-center gap-4 group cursor-pointer">
            <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center text-primary-content shadow-xl shadow-primary/30 transition-transform group-hover:scale-110 duration-300">
              <Store size={32} strokeWidth={2.5} />
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-black tracking-tighter text-base-content leading-none">
                SPACE<span className="text-primary">SHARE</span>
              </span>
              <span className="text-[11px] font-black text-base-content/40 tracking-[0.3em] uppercase mt-1">
                Micro-Warehousing
              </span>
            </div>
          </div>
        </div>
        
        {/* Navbar Center: Centered & Enlarged Navigation */}
        <div className="navbar-center hidden lg:flex">
          <div className="bg-base-200 p-1.5 rounded-2xl flex gap-2 border border-base-300 shadow-inner">
            <button 
              onClick={() => setActiveView('merchant')}
              className={`btn btn-lg border-none rounded-xl px-10 transition-all duration-300 gap-3 ${
                activeView === 'merchant' 
                ? 'btn-primary shadow-lg shadow-primary/20 scale-105' 
                : 'btn-ghost opacity-50 hover:opacity-100'
              }`}
            >
              <Store size={20} />
              <span className="text-base font-black uppercase tracking-wider">Marketplace</span>
            </button>
            <button 
              onClick={() => setActiveView('host')}
              className={`btn btn-lg border-none rounded-xl px-10 transition-all duration-300 gap-3 ${
                activeView === 'host' 
                ? 'btn-primary shadow-lg shadow-primary/20 scale-105' 
                : 'btn-ghost opacity-50 hover:opacity-100'
              }`}
            >
              <LayoutDashboard size={20} />
              <span className="text-base font-black uppercase tracking-wider">Dashboard</span>
            </button>
          </div>
        </div>
        
        {/* Navbar End: Accounts & Notifications */}
        <div className="navbar-end gap-4">
          <div className="flex items-center gap-2">
            <button className="btn btn-ghost btn-circle btn-lg relative hover:bg-primary/10 hover:text-primary transition-colors">
              <Bell size={24} />
              <span className="badge badge-sm badge-primary absolute top-3 right-3 border-2 border-base-100 animate-bounce"></span>
            </button>
            
            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="btn btn-ghost h-auto py-2 px-2 rounded-2xl hover:bg-base-200 gap-3 border border-transparent hover:border-base-300 transition-all">
                <div className="flex flex-col items-end hidden sm:flex">
                  <span className="text-sm font-black text-base-content uppercase tracking-tight">Enterprise User</span>
                  <span className="text-[10px] font-bold text-success">Verified Account</span>
                </div>
                <div className="avatar online">
                  <div className="w-12 rounded-xl ring ring-primary ring-offset-base-100 ring-offset-2 shadow-lg">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User Avatar" />
                  </div>
                </div>
              </label>
              <ul tabIndex={0} className="mt-4 z-[100] p-3 shadow-2xl menu menu-md dropdown-content bg-base-100 rounded-3xl w-64 border border-base-200 animate-in fade-in zoom-in duration-200">
                <li className="menu-title opacity-40 font-black uppercase text-[10px] tracking-widest pb-2">Account Management</li>
                <li><a className="rounded-xl py-3 font-bold flex gap-3"><User size={18} /> Profile Settings</a></li>
                <li><a className="rounded-xl py-3 font-bold flex gap-3"><Bell size={18} /> Notifications</a></li>
                <div className="divider my-1"></div>
                <li><a className="text-error font-black rounded-xl py-3 flex justify-between hover:bg-error/10">Logout <LogOut size={18} /></a></li>
              </ul>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden">
        {activeView === 'merchant' ? (
          <SpaceExplorerLayout />
        ) : (
          <HostDashboard />
        )}
      </main>

      {/* Mobile Navigation (Bottom Nav) */}
      <div className="lg:hidden btm-nav btm-nav-lg border-t border-base-200 bg-base-100/95 backdrop-blur-md shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
        <button 
          className={activeView === 'merchant' ? "active text-primary" : "opacity-50"}
          onClick={() => setActiveView('merchant')}
        >
          <Store size={24} />
          <span className="btm-nav-label text-[11px] font-black uppercase tracking-wider">Market</span>
        </button>
        <button 
          className={activeView === 'host' ? "active text-primary" : "opacity-50"}
          onClick={() => setActiveView('host')}
        >
          <LayoutDashboard size={24} />
          <span className="btm-nav-label text-[11px] font-black uppercase tracking-wider">Admin</span>
        </button>
        <button className="opacity-50">
          <Menu size={24} />
          <span className="btm-nav-label text-[11px] font-black uppercase tracking-wider">Menu</span>
        </button>
      </div>
    </div>
  );
}
