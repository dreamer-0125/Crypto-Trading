import React, { useState } from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';

const mockWatchlist = [
  {
    id: 'bitcoin',
    symbol: 'BTC',
    name: 'Bitcoin',
    price: 67890.12,
    change: 2.5,
    volume: 45000000000,
    marketCap: 1300000000000,
    chartData: Array.from({ length: 20 }, () => Math.random() * 1000 + 67000)
  },
  {
    id: 'ethereum',
    symbol: 'ETH',
    name: 'Ethereum',
    price: 3450.56,
    change: -1.2,
    volume: 22000000000,
    marketCap: 415000000000,
    chartData: Array.from({ length: 20 }, () => Math.random() * 200 + 3400)
  },
  {
    id: 'cardano',
    symbol: 'ADA',
    name: 'Cardano',
    price: 0.45,
    change: 5.1,
    volume: 800000000,
    marketCap: 16000000000,
    chartData: Array.from({ length: 20 }, () => Math.random() * 0.1 + 0.4)
  },
  {
    id: 'solana',
    symbol: 'SOL',
    name: 'Solana',
    price: 150.33,
    change: -3.8,
    volume: 3500000000,
    marketCap: 70000000000,
    chartData: Array.from({ length: 20 }, () => Math.random() * 10 + 145)
  },
  {
    id: 'dogecoin',
    symbol: 'DOGE',
    name: 'Dogecoin',
    price: 0.15,
    change: 12.3,
    volume: 2000000000,
    marketCap: 21000000000,
    chartData: Array.from({ length: 20 }, () => Math.random() * 0.05 + 0.12)
  },
];

const Watchlist = () => {
  const [watchlist, setWatchlist] = useState(mockWatchlist);

  const handleRemove = (id) => {
    setWatchlist(watchlist.filter(item => item.id !== id));
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-foreground">My Watchlist</h3>
        <div className="flex items-center space-x-2">
          <button className="p-2 rounded-lg bg-muted/20 text-muted-foreground hover:text-foreground transition-colors duration-200" title="Add to Watchlist">
            <Icon name="Plus" size={16} />
          </button>
          <button className="p-2 rounded-lg bg-muted/20 text-muted-foreground hover:text-foreground transition-colors duration-200" title="Edit Watchlist">
            <Icon name="Edit" size={16} />
          </button>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-muted-foreground uppercase border-b border-border">
            <tr>
              <th scope="col" className="py-3 px-4">Asset</th>
              <th scope="col" className="py-3 px-4">Price</th>
              <th scope="col" className="py-3 px-4">24h Change</th>
              <th scope="col" className="py-3 px-4">24h Volume</th>
              <th scope="col" className="py-3 px-4">Market Cap</th>
              <th scope="col" className="py-3 px-4 text-center">Last 24h Chart</th>
              <th scope="col" className="py-3 px-4"></th>
            </tr>
          </thead>
          <tbody>
            {watchlist.map((item) => (
              <tr key={item.id} className="border-b border-border hover:bg-muted/30">
                <td className="py-4 px-4">
                  <div className="flex items-center space-x-3">
                    {/* Replace with actual icon */}
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="font-bold text-primary text-sm">{item.symbol.charAt(0)}</span>
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">{item.name}</div>
                      <div className="text-xs text-muted-foreground">{item.symbol}</div>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4 font-mono text-foreground">${item.price.toLocaleString()}</td>
                <td className={`py-4 px-4 font-medium ${item.change >= 0 ? 'text-success' : 'text-error'}`}>
                  {item.change >= 0 ? '+' : ''}{item.change.toFixed(2)}%
                </td>
                <td className="py-4 px-4 font-mono text-muted-foreground">${(item.volume / 1e9).toFixed(2)}B</td>
                <td className="py-4 px-4 font-mono text-muted-foreground">${(item.marketCap / 1e9).toFixed(2)}B</td>
                <td className="py-4 px-4 h-16 w-40">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={item.chartData.map((price, index) => ({ name: index, value: price }))}>
                      <Line 
                        type="monotone" 
                        dataKey="value" 
                        stroke={item.change >= 0 ? '#10B981' : '#EF4444'} 
                        strokeWidth={2} 
                        dot={false} 
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </td>
                <td className="py-4 px-4 text-right">
                  <button 
                    onClick={() => handleRemove(item.id)} 
                    className="p-2 rounded-full text-muted-foreground hover:bg-muted/50 hover:text-error transition-colors duration-200"
                    title="Remove from Watchlist"
                  >
                    <Icon name="Trash2" size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Watchlist;