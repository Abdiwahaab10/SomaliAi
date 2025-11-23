import React, { useState, useEffect } from 'react';
import { NAV_ITEMS } from './constants';
import { View, User } from './types';
import { Landing } from './pages/Landing';
import { Generator } from './pages/Generator';
import { Gallery } from './pages/Gallery';
import { Admin } from './pages/Admin';
import { Contact } from './pages/Contact';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { Logo, ToastProvider, useToast } from './components/ui';
import { LogOut, Settings, Moon, Sun } from 'lucide-react';

const AppContent: React.FC = () => {
  const { addToast } = useToast();
  const [currentView, setCurrentView] = useState<View>(View.LANDING);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  // Initialize theme
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // Handle Login Logic
  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    setCurrentView(View.GENERATOR);
    addToast(`Welcome, ${loggedInUser.name}!`, 'success');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView(View.LANDING);
    addToast('Logged out successfully', 'info');
  };

  // Determine layout type
  const isAuthPage = currentView === View.LOGIN || currentView === View.SIGNUP;
  const isLanding = currentView === View.LANDING;
  const isAppPage = !isLanding && !isAuthPage;
  
  // Define protected pages explicitly (Contact is public)
  const isProtectedPage = !isLanding && !isAuthPage && currentView !== View.CONTACT;

  // Protect App Pages
  useEffect(() => {
    if (isProtectedPage && !user) {
      addToast('Please log in to access this page', 'info');
      setCurrentView(View.LOGIN);
    }
  }, [currentView, user, isProtectedPage, addToast]);


  // Render view content based on state
  const renderView = () => {
    switch (currentView) {
      case View.LANDING: return <Landing onNavigate={setCurrentView} user={user} />;
      case View.LOGIN: return <Login onNavigate={setCurrentView} onLogin={handleLogin} />;
      case View.SIGNUP: return <Signup onNavigate={setCurrentView} onLogin={handleLogin} />;
      
      // Protected Routes (handled by useEffect redirect, but here for rendering)
      case View.GENERATOR: return user ? <Generator /> : null;
      case View.GALLERY: return user ? <Gallery /> : null;
      case View.ADMIN: return user ? <Admin /> : null;
      case View.CONTACT: return <Contact />; // Contact accessible to all
      default: return <Landing onNavigate={setCurrentView} user={user} />;
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#0B0F19] text-gray-900 dark:text-gray-100 flex font-sans transition-colors duration-300">
      
      {/* Sidebar Navigation (Desktop/Tablet) - Only show when logged in and on app pages */}
      {isAppPage && user && (
        <aside className="hidden md:flex w-20 lg:w-64 bg-gray-50 dark:bg-[#0F131F] border-r border-gray-200 dark:border-gray-800 flex-col flex-shrink-0 transition-all z-50">
          {/* Logo */}
          <div className="h-20 flex items-center justify-center lg:justify-start lg:px-6 border-b border-gray-200 dark:border-gray-800">
            <Logo onClick={() => setCurrentView(View.LANDING)} textClassName="hidden lg:block text-xl" iconClassName="w-8 h-8" />
          </div>

          {/* Navigation */}
          <nav className="flex-1 py-6 space-y-2 px-2 lg:px-4">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.view;
              return (
                <button
                  key={item.label}
                  onClick={() => setCurrentView(item.view)}
                  className={`w-full flex items-center justify-center lg:justify-start px-2 lg:px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden ${
                    isActive 
                      ? 'bg-primary-100 dark:bg-primary-600/10 text-primary-700 dark:text-primary-400' 
                      : 'text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className={`w-6 h-6 z-10 ${isActive ? 'text-primary-600 dark:text-primary-500' : 'text-gray-500 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white'}`} />
                  <span className={`ml-3 font-medium hidden lg:block z-10`}>{item.label}</span>
                  {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-600 dark:bg-primary-500 hidden lg:block shadow-[0_0_8px_rgba(99,102,241,0.8)] z-10"></div>}
                </button>
              );
            })}
          </nav>

          {/* User Profile Footer */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-800">
            <div className="flex items-center justify-center lg:justify-start space-x-3 p-2 rounded-lg bg-white dark:bg-gray-900/50 shadow-sm border border-gray-100 dark:border-gray-800">
              <img src={user.avatar} alt="User" className="w-8 h-8 rounded-full border border-gray-200 dark:border-gray-700" />
              <div className="hidden lg:block overflow-hidden">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{user.name}</p>
                <p className="text-xs text-primary-600 dark:text-primary-400">{user.credits} credits left</p>
              </div>
            </div>
            <div className="mt-2 flex justify-center lg:justify-between px-1">
               <button 
                onClick={toggleTheme} 
                className="p-2 text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg" 
                title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
               >
                 {isDarkMode ? <Sun className="w-4 h-4"/> : <Moon className="w-4 h-4"/>}
               </button>
               <button className="p-2 text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg" title="Settings"><Settings className="w-4 h-4"/></button>
               <button onClick={handleLogout} className="p-2 text-gray-500 hover:text-red-500 transition-colors hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg" title="Logout"><LogOut className="w-4 h-4"/></button>
            </div>
          </div>
        </aside>
      )}

      {/* Mobile Bottom Navigation - Only show logged in */}
      {isAppPage && user && (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-[#0F131F]/95 backdrop-blur-lg border-t border-gray-200 dark:border-gray-800 flex justify-around items-center h-16 z-50 px-2 safe-area-pb">
          {NAV_ITEMS.slice(0, 4).map((item) => { 
            const Icon = item.icon;
            const isActive = currentView === item.view;
            return (
              <button
                key={item.label}
                onClick={() => setCurrentView(item.view)}
                className={`flex flex-col items-center justify-center w-full h-full space-y-1 active:scale-95 transition-transform ${
                  isActive ? 'text-primary-600 dark:text-primary-500' : 'text-gray-500 dark:text-gray-400'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-2' : 'stroke-1.5'}`} />
                <span className="text-[10px] font-medium">{item.label}</span>
              </button>
            );
          })}
          <button onClick={toggleTheme} className="flex flex-col items-center justify-center w-full h-full space-y-1 text-gray-500 dark:text-gray-400 active:scale-95 transition-transform">
             {isDarkMode ? <Sun className="w-5 h-5 stroke-1.5"/> : <Moon className="w-5 h-5 stroke-1.5"/>}
             <span className="text-[10px] font-medium">Theme</span>
          </button>
        </nav>
      )}

      {/* Main Content Area */}
      <main className={`flex-1 overflow-x-hidden overflow-y-auto relative ${isAppPage ? 'pb-20 md:pb-0' : 'p-0'}`}>
        
        {/* Header for Mobile/Internal Pages */}
        {isAppPage && (
          <header className="h-14 md:h-16 bg-white/80 dark:bg-[#0B0F19]/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 sticky top-0 z-40 flex items-center justify-between px-4 lg:px-8 transition-colors duration-300">
             <div className="flex items-center cursor-pointer" onClick={() => setCurrentView(View.LANDING)}>
                {/* Mobile Logo */}
                <div className="md:hidden mr-3">
                  <Logo iconClassName="w-6 h-6" textClassName="text-lg" />
                </div>
                <h2 className="hidden md:block text-lg font-medium text-gray-900 dark:text-white font-display">
                  {NAV_ITEMS.find(n => n.view === currentView)?.label || 'Dashboard'}
                </h2>
             </div>
             <div className="flex items-center gap-4">
                {user ? (
                  <button className="flex items-center px-3 py-1 text-xs font-medium text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-400/10 border border-amber-200 dark:border-amber-400/20 rounded-full animate-pulse-slow">
                    PRO
                  </button>
                ) : (
                  <div className="flex items-center gap-3">
                    <button onClick={() => setCurrentView(View.LOGIN)} className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Log in</button>
                    <button onClick={() => setCurrentView(View.SIGNUP)} className="text-sm font-medium bg-primary-600 hover:bg-primary-700 text-white px-4 py-1.5 rounded-full transition-colors shadow-lg shadow-primary-500/20">Sign up</button>
                  </div>
                )}
             </div>
          </header>
        )}

        {/* View Container with Fade Transition */}
        <div key={currentView} className="animate-fade-in h-full">
           {renderView()}
        </div>

      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ToastProvider>
      <AppContent />
    </ToastProvider>
  );
};

export default App;