
import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, User, Search, LogOut, Shield, ArrowRight } from 'lucide-react';
import { ViewState, SiteConfig } from '../types';

interface NavbarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  isAdmin: boolean;
  toggleAdmin: () => void;
  currentUser: { name: string, role?: string } | null;
  onLogin: () => void;
  onLogout: () => void;
  siteConfig: SiteConfig;
  onSearch: (query: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ 
  currentView, 
  setView, 
  isAdmin, 
  toggleAdmin,
  currentUser,
  onLogin,
  onLogout,
  siteConfig,
  onSearch
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  const navItems = [
    { label: 'Home', view: ViewState.HOME },
    { label: 'About', view: ViewState.ABOUT },
    { label: 'Magazine', view: ViewState.MAGAZINE },
    { label: 'Articles', view: ViewState.ARTICLES },
    { label: 'Videos', view: ViewState.VIDEOS },
    { label: 'Events', view: ViewState.EVENTS },
  ];

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
        searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (searchQuery.trim()) {
          onSearch(searchQuery);
          setIsSearchOpen(false);
          setSearchQuery('');
      }
  };

  const isDashboardActive = currentView === ViewState.ADMIN;

  return (
    <>
      {/* Announcement Bar */}
      {siteConfig.showAnnouncement && (
        <div className="bg-forest text-beige text-xs font-bold text-center py-2 px-4 border-b border-white/10 relative z-50">
          <div className="max-w-7xl mx-auto flex justify-between items-center md:justify-center gap-2">
            <span>{siteConfig.announcementText}</span>
            {siteConfig.announcementLink && (
              <button onClick={() => setView(ViewState.SUBSCRIPTION)} className="underline hover:text-accent flex items-center">
                Learn More <ArrowRight size={12} className="ml-1"/>
              </button>
            )}
          </div>
        </div>
      )}

      <nav className="bg-forest text-beige sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 relative">
            
            {/* Logo */}
            <div className={`flex-shrink-0 cursor-pointer ${isSearchOpen ? 'hidden md:block opacity-50' : ''}`} onClick={() => setView(ViewState.HOME)}>
              {siteConfig.logoUrl ? (
                <img src={siteConfig.logoUrl} alt={siteConfig.siteName} className="h-10 w-auto object-contain" />
              ) : (
                <div className="flex flex-col">
                  <span className="font-serif text-2xl font-bold tracking-wide">{siteConfig.siteName}</span>
                  <span className="text-xs font-light text-gray-300 tracking-widest uppercase">Sierra Leone</span>
                </div>
              )}
            </div>

            {/* Desktop Menu */}
            {!isSearchOpen && (
                <div className="hidden md:block">
                <div className="ml-10 flex items-baseline space-x-6">
                    {navItems.map((item) => (
                    <button
                        key={item.label}
                        onClick={() => setView(item.view)}
                        className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                        currentView === item.view
                            ? 'bg-accent text-white'
                            : 'hover:bg-accent hover:text-white'
                        }`}
                    >
                        {item.label}
                    </button>
                    ))}
                    {isAdmin && (
                    <button
                    onClick={() => setView(ViewState.ADMIN)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${isDashboardActive ? 'text-yellow-400 border border-yellow-400 bg-forest' : 'text-yellow-400 border border-transparent hover:bg-yellow-400 hover:text-forest'}`}
                    >
                    Dashboard
                    </button>
                    )}
                </div>
                </div>
            )}

            {/* Search Overlay (Absolute) */}
            {isSearchOpen && (
                <div className="absolute inset-0 flex items-center w-full bg-forest z-20 animate-fade-in">
                    <form onSubmit={handleSearchSubmit} className="w-full flex items-center gap-3">
                        <Search size={20} className="text-accent" />
                        <input 
                            ref={searchInputRef}
                            type="text" 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search stories, videos, events..." 
                            className="w-full bg-transparent border-b-2 border-accent text-white placeholder-gray-400 text-lg focus:outline-none focus:border-white py-2"
                        />
                        <button type="button" onClick={() => setIsSearchOpen(false)} className="text-gray-400 hover:text-white">
                            <X size={24} />
                        </button>
                    </form>
                </div>
            )}

            {/* Right Icons */}
            {!isSearchOpen && (
                <div className="hidden md:flex items-center space-x-4">
                {/* Admin Toggle - Only for Admins */}
                {isAdmin && (
                  <button 
                    onClick={toggleAdmin} 
                    className={`p-2 rounded-full transition-colors ${isDashboardActive ? "text-yellow-400 bg-forest/50" : "hover:bg-accent text-beige"}`} 
                    title="Admin Dashboard"
                  >
                    <Shield size={20} />
                  </button>
                )}

                {/* Search */}
                <button onClick={() => setIsSearchOpen(true)} className="p-2 hover:bg-accent rounded-full transition-colors">
                    <Search size={20} />
                </button>

                {/* User Login/Logout */}
                {currentUser ? (
                    <div className="flex items-center space-x-3 border-l border-accent/30 pl-4 ml-2">
                    <div className="flex flex-col text-right">
                        <span className="text-xs font-bold">{currentUser.name}</span>
                        <span className="text-[10px] uppercase text-accent">
                          {currentUser.role === 'writer' ? 'Subscriber' : currentUser.role?.replace('_', ' ')}
                        </span>
                    </div>
                    <button onClick={onLogout} className="p-2 hover:bg-red-500/20 hover:text-red-400 rounded-full transition-colors" title="Logout">
                        <LogOut size={18} />
                    </button>
                    </div>
                ) : (
                    <button onClick={onLogin} className="flex items-center space-x-2 text-sm font-bold hover:text-white transition-colors">
                    <User size={18} />
                    <span>Login</span>
                    </button>
                )}

                {!currentUser && (
                    <button 
                    onClick={() => setView(ViewState.SUBSCRIPTION)}
                    className="bg-beige text-forest px-4 py-2 rounded-full font-bold text-sm hover:bg-white transition-transform transform hover:scale-105"
                    >
                    Subscribe
                    </button>
                )}
                </div>
            )}

            {/* Mobile menu button */}
            <div className="-mr-2 flex md:hidden">
                {!isSearchOpen && (
                    <>
                        <button onClick={() => setIsSearchOpen(true)} className="p-2 text-beige hover:bg-accent rounded-md mr-1">
                            <Search size={24} />
                        </button>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-beige hover:bg-accent focus:outline-none"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </>
                )}
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && !isSearchOpen && (
          <div className="md:hidden bg-forest border-t border-accent">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => {
                    setView(item.view);
                    setIsOpen(false);
                  }}
                  className="block w-full text-left px-3 py-2 rounded-md text-base font-medium hover:bg-accent text-beige"
                >
                  {item.label}
                </button>
              ))}
              {isAdmin && (
                <button
                  onClick={() => {
                    setView(ViewState.ADMIN);
                    setIsOpen(false);
                  }}
                  className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-yellow-400"
                >
                  Admin Dashboard
                </button>
              )}

                <button
                  onClick={() => {
                    setView(ViewState.SUBSCRIPTION);
                    setIsOpen(false);
                  }}
                  className="block w-full text-left px-3 py-2 rounded-md text-base font-bold bg-beige text-forest mt-4"
                >
                  Subscribe Now
                </button>
                
                <div className="border-t border-accent/20 my-2 pt-2">
                  {currentUser ? (
                    <button onClick={() => { onLogout(); setIsOpen(false); }} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-300 hover:bg-red-900/20">
                      Logout ({currentUser.name})
                    </button>
                  ) : (
                    <button onClick={() => { onLogin(); setIsOpen(false); }} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium hover:bg-accent">
                      Login
                    </button>
                  )}
                </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
