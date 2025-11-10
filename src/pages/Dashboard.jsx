import React from 'react';
import { supabase } from '../lib/supabaseClient';
import { useNavigate } from 'react-router-dom';
import Watchlist from './dashboard/components/Watchlist';
import PortfolioSummary from './dashboard/components/PortfolioSummary';
import MarketOverview from './dashboard/components/MarketOverview';
import Header from '../components/ui/Header';

export default function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="lg:col-span-2">
              <PortfolioSummary />
            </div>
            <div>
              <MarketOverview />
            </div>
          </div>
          <div>
            <Watchlist />
          </div>
        </div>
      </main>
    </div>
  );
}