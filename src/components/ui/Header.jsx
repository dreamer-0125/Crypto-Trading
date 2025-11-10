import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { NavLink } from 'react-router-dom';
import Icon from '../AppIcon';

const Header = () => {
  const { user, userProfile, signOut, isAuthenticated, loading } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  const navLinks = [
    { href: '/', label: 'Portfolio' },
    { href: '/trading-performance', label: 'Performance' },
    { href: '/market-analysis', label: 'Market Analysis' },
    { href: '/risk-management', label: 'Risk Management' },
  ];

  return (
    <header className="sticky top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <Icon name="BarChart" className="text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">TradingPro</span>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.href}
                  to={link.href}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors ${
                      isActive ? 'text-primary' : 'text-muted-foreground hover:text-primary'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="flex items-center space-x-2">
            {loading ? (
              <div className="animate-pulse flex items-center space-x-4">
                <div className="w-24 h-4 bg-muted rounded"></div>
                <div className="w-8 h-8 bg-muted rounded-full"></div>
              </div>
            ) : isAuthenticated ? (
              <div className="flex items-center space-x-2">
                <button className="p-2 rounded-full text-muted-foreground hover:bg-muted hover:text-foreground">
                  <Icon name="Bell" size={18} />
                </button>
                <div className="relative" ref={userMenuRef}>
                  <button onClick={() => setUserMenuOpen(!userMenuOpen)} className="flex items-center space-x-2 p-1 rounded-full hover:bg-muted">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20">
                      <span className="text-primary text-sm font-medium">
                        {(userProfile?.full_name || user?.email)?.[0]?.toUpperCase() || 'U'}
                      </span>
                    </div>
                  </button>
                  {userMenuOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-card border border-border rounded-md shadow-lg py-2">
                      <div className="px-4 py-2 border-b border-border">
                        <div className="text-sm font-semibold text-foreground">
                          {userProfile?.full_name || user?.email?.split('@')?.[0]}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {user?.email}
                        </div>
                      </div>
                      <div className="py-1">
                        <a href="/profile" className="flex items-center w-full px-4 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                          <Icon name="User" size={16} className="mr-2"/>
                          Profile
                        </a>
                        <a href="/settings" className="flex items-center w-full px-4 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                          <Icon name="Settings" size={16} className="mr-2"/>
                          Settings
                        </a>
                      </div>
                      <div className="border-t border-border py-1">
                        <button
                          onClick={handleSignOut}
                          className="flex items-center w-full px-4 py-2 text-sm text-error hover:bg-red-500/10"
                        >
                          <Icon name="LogOut" size={16} className="mr-2"/>
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="hidden md:flex items-center space-x-2">
                <a href="/login" className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-primary">Sign In</a>
                <a href="/signup" className="px-4 py-2 text-sm font-medium text-primary-foreground bg-primary rounded-md hover:bg-primary/90">Sign Up</a>
              </div>
            )}

            <div className="md:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-md text-muted-foreground hover:bg-muted"
              >
                {mobileMenuOpen ? <Icon name="X" size={20} /> : <Icon name="Menu" size={20} />}
              </button>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden pt-2 pb-4 space-y-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                    isActive ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            {!isAuthenticated && !loading && (
              <div className="border-t border-border pt-4 mt-4 flex items-center space-x-2">
                <a href="/login" className="w-full text-center px-4 py-2 text-sm font-medium text-muted-foreground border border-border rounded-md hover:bg-muted">Sign In</a>
                <a href="/signup" className="w-full text-center px-4 py-2 text-sm font-medium text-primary-foreground bg-primary rounded-md hover:bg-primary/90">Sign Up</a>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;