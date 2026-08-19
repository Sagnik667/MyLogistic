import React, { useState, useEffect } from 'react';
import { io, Socket } from 'socket.io-client';
import { Sidebar } from './components/Sidebar.js';
import { Header } from './components/Header.js';
import { KpiCards } from './components/KpiCards.js';
import { LiveMap } from './components/LiveMap.js';
import { CriticalRisks } from './components/CriticalRisks.js';
import { ImpactChain } from './components/ImpactChain.js';
import { DependencyGraph } from './components/DependencyGraph.js';
import { WhatIfModal } from './components/WhatIfModal.js';
import { RecentAlerts } from './components/RecentAlerts.js';
import { EtaInsightsChart } from './components/EtaInsightsChart.js';
import { MetricsGrid } from './components/MetricsGrid.js';
import { LoginModal } from './components/LoginModal.js';
import { SearchModal } from './components/SearchModal.js';
import { HelpModal } from './components/HelpModal.js';
import { ShipmentDetailsModal } from './components/ShipmentDetailsModal.js';

// Dedicated Views
import { ShipmentsView } from './components/views/ShipmentsView.js';
import { TrackingView } from './components/views/TrackingView.js';
import { InventoryView } from './components/views/InventoryView.js';
import { OrdersView } from './components/views/OrdersView.js';
import { WarehousesView } from './components/views/WarehousesView.js';
import { TransportersView } from './components/views/TransportersView.js';
import { CustomersView } from './components/views/CustomersView.js';
import { AlertsView } from './components/views/AlertsView.js';
import { ImpactView } from './components/views/ImpactView.js';
import { SimulationView } from './components/views/SimulationView.js';
import { AnalyticsView } from './components/views/AnalyticsView.js';
import { ReportsView } from './components/views/ReportsView.js';
import { SettingsView } from './components/views/SettingsView.js';

import { Truck, AlertTriangle } from 'lucide-react';

export default function App() {
  const [token, setToken] = useState<string | null>(localStorage.getItem('scvp_token'));
  const [user, setUser] = useState<any>(null);
  const [currentTab, setCurrentTab] = useState<string>('command-centre');

  const [shipments, setShipments] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [warehouses, setWarehouses] = useState<any[]>([]);
  const [unreadAlertCount, setUnreadAlertCount] = useState<number>(0);

  const [selectedShipmentId, setSelectedShipmentId] = useState<number>(1);
  const [heroDelayMinutes, setHeroDelayMinutes] = useState<number>(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modals state
  const [isWhatIfOpen, setIsWhatIfOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isHelpOpen, setIsHelpOpen] = useState<boolean>(false);
  const [inspectShipmentId, setInspectShipmentId] = useState<number | null>(null);

  // Fetch initial profile, shipments, orders, warehouses, and alerts count
  useEffect(() => {
    if (!token) return;

    fetch('/api/auth/me', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => {
        if (data.user) setUser(data.user);
        else setToken(null);
      })
      .catch(() => setToken(null));

    fetchData();
  }, [token]);

  // Connect Socket.IO for live telemetry updates
  useEffect(() => {
    const socket: Socket = io();

    socket.on('connect', () => {
      console.log('⚡ Socket connected to backend gateway');
    });

    socket.on('telemetry:update', (data: any) => {
      if (data.trackingNumber === 'SHP-1042') {
        setHeroDelayMinutes(data.delayMinutes);
      }
      setShipments(prev => prev.map(s => s.id === data.shipmentId ? { ...s, delayMinutes: data.delayMinutes, status: data.status, currentSpeed: data.currentSpeed } : s));
    });

    socket.on('alert:new', () => {
      fetchUnreadAlertsCount();
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const fetchData = () => {
    fetchShipments();
    fetchOrders();
    fetchWarehouses();
    fetchUnreadAlertsCount();
  };

  const fetchShipments = async () => {
    if (!token) return;
    try {
      const res = await fetch('/api/shipments', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.shipments) {
        setShipments(data.shipments);
        const hero = data.shipments.find((s: any) => s.trackingNumber === 'SHP-1042');
        if (hero) {
          setSelectedShipmentId(hero.id);
          setHeroDelayMinutes(hero.delayMinutes);
        }
      }
    } catch (err) {
      console.error('Failed to fetch shipments', err);
    }
  };

  const fetchOrders = async () => {
    if (!token) return;
    try {
      const res = await fetch('/api/orders', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.orders) setOrders(data.orders);
    } catch (err) {
      console.error('Failed to fetch orders', err);
    }
  };

  const fetchWarehouses = async () => {
    if (!token) return;
    try {
      const res = await fetch('/api/warehouses', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.warehouses) setWarehouses(data.warehouses);
    } catch (err) {
      console.error('Failed to fetch warehouses', err);
    }
  };

  const fetchUnreadAlertsCount = async () => {
    if (!token) return;
    try {
      const res = await fetch('/api/alerts', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.alerts) {
        const unread = data.alerts.filter((a: any) => !a.isRead).length;
        setUnreadAlertCount(unread);
      }
    } catch (err) {
      console.error('Failed to fetch alerts count', err);
    }
  };

  // Telemetry Simulator Control Action (calls backend API!)
  const handleControlAction = async (action: string, customDelayValue?: number) => {
    if (!token) return;
    const hero = shipments.find(s => s.trackingNumber === 'SHP-1042') || shipments[0];
    if (!hero) return;

    try {
      const res = await fetch('/api/simulation/control', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          shipmentId: hero.id,
          action,
          value: customDelayValue,
        }),
      });
      const data = await res.json();
      if (data.newDelay !== undefined) {
        setHeroDelayMinutes(data.newDelay);
        setToastMessage(`⚡ Live Telemetry Updated: ${data.newDelay > 0 ? `+${data.newDelay} Min Delay` : 'On Schedule'} committed to SHP-1042 live tracking across PostgreSQL & Socket.IO!`);
        setTimeout(() => setToastMessage(null), 4500);
      }
      fetchData();
    } catch (err) {
      console.error('Control action error', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('scvp_token');
    setToken(null);
    setUser(null);
  };

  if (!token) {
    return <LoginModal onLoginSuccess={(tok, usr) => { setToken(tok); setUser(usr); }} />;
  }

  const heroShipment = shipments.find(s => s.trackingNumber === 'SHP-1042') || {
    id: 1,
    trackingNumber: 'SHP-1042',
    originCity: 'Mumbai',
    destCity: 'Delhi',
    delayMinutes: heroDelayMinutes,
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      {/* Sidebar */}
      <Sidebar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        user={user}
        alertCount={unreadAlertCount}
      />

      {/* Main Content Container */}
      <div className="flex-1 ml-64 flex flex-col min-w-0">
        <Header
          onLogout={handleLogout}
          userRole={user?.role}
          unreadAlertCount={unreadAlertCount}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenHelp={() => setIsHelpOpen(true)}
          onNavigateTab={(tab) => setCurrentTab(tab)}
        />

        {/* Live Telemetry Bar */}
        <div className="bg-slate-900 text-white px-6 py-2.5 flex items-center justify-between shadow-inner">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1">
              <Truck className="w-4 h-4" /> Telemetry Simulator Control:
            </span>
            <span className="font-mono text-slate-300">SHP-1042 (Mumbai → Delhi)</span>
            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
              heroDelayMinutes >= 60 ? 'bg-red-500 text-white' : (heroDelayMinutes > 0 ? 'bg-amber-500 text-white' : 'bg-emerald-500 text-white')
            }`}>
              {heroDelayMinutes > 0 ? `+${heroDelayMinutes} Min Delay` : 'On Schedule'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleControlAction('NORMAL')}
              className="text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1 rounded border border-slate-700 transition-colors"
            >
              On Time
            </button>
            <button
              onClick={() => handleControlAction('SLOW')}
              className="text-xs font-semibold bg-amber-600 hover:bg-amber-700 text-white px-3 py-1 rounded transition-colors"
            >
              Slow (+30m)
            </button>
            <button
              onClick={() => handleControlAction('DELAY', 65)}
              className="text-xs font-bold bg-red-600 hover:bg-red-700 text-white px-3.5 py-1 rounded shadow-sm shadow-red-500/40 transition-colors flex items-center gap-1"
            >
              <AlertTriangle className="w-3.5 h-3.5" /> Trigger Delay (+65m Hero)
            </button>
            <button
              onClick={() => handleControlAction('RESUME')}
              className="text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1 rounded transition-colors"
            >
              Resume
            </button>
            <button
              onClick={() => handleControlAction('DELIVER')}
              className="text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded transition-colors"
            >
              Deliver
            </button>
          </div>
        </div>

        {/* Toast Notification Banner */}
        {toastMessage && (
          <div className="bg-blue-600 text-white px-6 py-2.5 text-xs font-bold flex items-center justify-between shadow-md animate-fadeIn">
            <span>{toastMessage}</span>
            <button onClick={() => setToastMessage(null)} className="text-white/80 hover:text-white font-bold ml-4">✕</button>
          </div>
        )}

        {/* Tab Views */}
        <main className="p-6 flex-1 overflow-y-auto">
          {currentTab === 'command-centre' && (
            <div className="space-y-6">
              {/* 1. Top KPI Summary */}
              <KpiCards
                data={{
                  totalShipments: 248,
                  activeShipments: 73,
                  atRiskShipments: heroDelayMinutes > 0 ? 12 : 11,
                  delivered: 164,
                  onTimePercentage: heroDelayMinutes > 0 ? 89 : 91,
                }}
              />

              {/* 2. Primary Hero Grid: Live Map + Hero Risk & Explainable ETA Prediction */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <LiveMap
                    shipments={shipments}
                    selectedShipmentId={selectedShipmentId}
                    onSelectShipment={(id) => setInspectShipmentId(id)}
                  />
                </div>

                <div className="lg:col-span-1">
                  <CriticalRisks
                    heroShipmentDelay={heroDelayMinutes}
                    onSelectHeroShipment={() => {
                      setSelectedShipmentId(heroShipment.id);
                      const impactEl = document.getElementById('impact-intelligence-section');
                      if (impactEl) impactEl.scrollIntoView({ behavior: 'smooth' });
                    }}
                    onOpenWhatIfModal={() => setIsWhatIfOpen(true)}
                  />
                </div>
              </div>

              {/* 3. Hero Section: Impact Intelligence Chain + Continuous Dependency Graph */}
              <div id="impact-intelligence-section" className="space-y-6">
                <ImpactChain
                  heroDelay={heroDelayMinutes}
                  onOpenWhatIfModal={() => setIsWhatIfOpen(true)}
                  onNavigateTab={(tab) => setCurrentTab(tab)}
                />
                <DependencyGraph
                  heroDelay={heroDelayMinutes}
                  onOpenWhatIfModal={() => setIsWhatIfOpen(true)}
                />
              </div>

              {/* 4. Recent Alerts Section */}
              <div className="grid grid-cols-1 gap-6">
                <RecentAlerts />
              </div>
            </div>
          )}

          {currentTab === 'shipments' && (
            <ShipmentsView
              shipments={shipments}
              onSelectShipment={(id) => setInspectShipmentId(id)}
            />
          )}

          {currentTab === 'tracking' && (
            <TrackingView
              shipments={shipments}
              selectedShipmentId={selectedShipmentId}
              onSelectShipment={(id) => setSelectedShipmentId(id)}
              onTriggerDelay={(id, delay) => handleControlAction('DELAY', delay)}
            />
          )}

          {currentTab === 'inventory' && (
            <InventoryView token={token} userRole={user?.role} />
          )}

          {currentTab === 'orders' && (
            <OrdersView token={token} />
          )}

          {currentTab === 'warehouses' && (
            <WarehousesView token={token} />
          )}

          {currentTab === 'transporters' && (
            <TransportersView token={token} />
          )}

          {currentTab === 'customers' && (
            <CustomersView token={token} />
          )}

          {currentTab === 'alerts' && (
            <AlertsView token={token} onRefreshAlerts={fetchUnreadAlertsCount} />
          )}

          {currentTab === 'impact' && (
            <ImpactView heroDelay={heroDelayMinutes} onOpenWhatIfModal={() => setIsWhatIfOpen(true)} />
          )}

          {currentTab === 'simulation' && (
            <SimulationView
              token={token}
              heroShipment={heroShipment}
              onApplyDelay={(delay) => handleControlAction('DELAY', delay)}
            />
          )}

          {currentTab === 'analytics' && (
            <AnalyticsView />
          )}

          {currentTab === 'reports' && (
            <ReportsView />
          )}

          {currentTab === 'settings' && (
            <SettingsView user={user} token={token} />
          )}
        </main>

        {/* Global Modals */}
        <WhatIfModal
          isOpen={isWhatIfOpen}
          onClose={() => setIsWhatIfOpen(false)}
          shipmentId={heroShipment.id}
          trackingNumber={heroShipment.trackingNumber}
          onApplyDelay={(delay) => handleControlAction('DELAY', delay)}
        />

        <SearchModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          shipments={shipments}
          orders={orders}
          warehouses={warehouses}
          onSelectShipment={(id) => setInspectShipmentId(id)}
          onNavigateTab={(tab) => setCurrentTab(tab)}
        />

        <HelpModal
          isOpen={isHelpOpen}
          onClose={() => setIsHelpOpen(false)}
        />

        <ShipmentDetailsModal
          shipmentId={inspectShipmentId}
          isOpen={inspectShipmentId !== null}
          onClose={() => setInspectShipmentId(null)}
          token={token}
        />
      </div>
    </div>
  );
}
