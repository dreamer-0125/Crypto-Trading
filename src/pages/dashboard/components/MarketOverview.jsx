import React from 'react';
import Icon from '../../../components/AppIcon';

const MarketOverview = () => {
  const marketData = {
    marketCap: 2500000000000,
    volume: 120000000000,
    btcDominance: 48.5,
    trending: [
      { symbol: 'PEPE', change: 15.2 },
      { symbol: 'BONK', change: 10.8 },
      { symbol: 'WIF', change: 8.1 },
    ],
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h3 className="text-xl font-semibold text-foreground mb-4">Market Overview</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="flex items-center space-x-3">
          <Icon name="DollarSign" size={20} className="text-primary" />
          <div>
            <div className="text-sm text-muted-foreground">Market Cap</div>
            <div className="font-semibold text-foreground">${(marketData.marketCap / 1e12).toFixed(2)}T</div>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <Icon name="BarChart2" size={20} className="text-primary" />
          <div>
            <div className="text-sm text-muted-foreground">24h Volume</div>
            <div className="font-semibold text-foreground">${(marketData.volume / 1e9).toFixed(2)}B</div>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <Icon name="Bitcoin" size={20} className="text-primary" />
          <div>
            <div className="text-sm text-muted-foreground">BTC Dominance</div>
            <div className="font-semibold text-foreground">{marketData.btcDominance}%</div>
          </div>
        </div>
      </div>
      <div className="mt-6">
        <h4 className="text-sm font-semibold text-foreground mb-2">Trending Coins</h4>
        <div className="flex space-x-4">
          {marketData.trending.map((coin) => (
            <div key={coin.symbol} className="flex items-center space-x-2 text-sm">
              <span className="font-semibold text-foreground">{coin.symbol}</span>
              <span className={`font-medium ${coin.change >= 0 ? 'text-success' : 'text-error'}`}>
                {coin.change.toFixed(2)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MarketOverview;