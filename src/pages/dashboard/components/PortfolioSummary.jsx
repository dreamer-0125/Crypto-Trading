import React from 'react';
import Icon from '../../../components/AppIcon';

const PortfolioSummary = () => {
  const portfolio = {
    balance: 123456.78,
    change: 1250.45,
    changePercent: 1.02,
    topPerformer: { name: 'Ethereum', change: 5.6 },
    worstPerformer: { name: 'Solana', change: -3.8 },
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h3 className="text-xl font-semibold text-foreground mb-4">Portfolio Summary</h3>
      <div className="space-y-4">
        <div>
          <div className="text-sm text-muted-foreground">Total Balance</div>
          <div className="flex items-baseline space-x-2">
            <div className="text-3xl font-bold text-foreground">${portfolio.balance.toLocaleString()}</div>
            <div className={`flex items-center text-sm font-medium ${portfolio.changePercent >= 0 ? 'text-success' : 'text-error'}`}>
              <Icon name={portfolio.changePercent >= 0 ? 'TrendingUp' : 'TrendingDown'} size={16} className="mr-1" />
              <span>{portfolio.changePercent.toFixed(2)}%</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-muted-foreground">Top Performer</div>
            <div className="flex items-center text-success font-medium">
              <span>{portfolio.topPerformer.name}</span>
              <span className="ml-2">+{portfolio.topPerformer.change}%</span>
            </div>
          </div>
          <div>
            <div className="text-muted-foreground">Worst Performer</div>
            <div className="flex items-center text-error font-medium">
              <span>{portfolio.worstPerformer.name}</span>
              <span className="ml-2">{portfolio.worstPerformer.change}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioSummary;