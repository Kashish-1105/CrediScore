import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, BarChart3, TrendingUp, UserCircle, Bell, Search, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

const BaseLayout = () => {
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/analysis', label: 'Analysis', icon: BarChart3 },
    { path: '/trends', label: 'Trends', icon: TrendingUp },
    { path: '/profile', label: 'Profile', icon: UserCircle },
  ];

  return (
    <div className="flex h-screen bg-[var(--bg)] text-[var(--text)] overflow-hidden transition-colors duration-300">
      {/* Sidebar */}
      <aside className="w-64 bg-[var(--surface)] border-r border-[var(--border-subtle)] flex flex-col z-20">
        <div className="p-6">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            CrediScore
          </h1>
        </div>
        
        <nav className="flex-1 px-4 space-y-2 mt-4">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive 
                    ? 'bg-[var(--primary)] text-white shadow-md shadow-blue-500/20' 
                    : 'text-[var(--text-muted)] hover:bg-[color-mix(in_srgb,var(--surface)_80%,var(--primary))] hover:text-[var(--text)]'
                }`
              }
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
            </NavLink>
          ))}
        </nav>
        
        <div className="p-4 border-t border-[var(--border-subtle)]">
          <div className="flex items-center space-x-3 text-sm text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer transition-colors px-4 py-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[var(--accent)] to-[var(--primary)] flex items-center justify-center text-white font-bold shadow-sm">
              U
            </div>
            <span className="font-medium">User Account</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        {/* Top Navbar */}
        <header className="h-16 glass-header border-b border-[var(--border-subtle)] flex items-center justify-between px-8 z-10 sticky top-0 transition-colors duration-300">
          <div className="w-96">
            <div className="relative flex items-center w-full h-10 rounded-lg focus-within:shadow-md bg-[var(--bg)] border border-[var(--border-subtle)] overflow-hidden transition-shadow">
              <div className="grid place-items-center h-full w-12 text-[var(--text-muted)]">
                <Search size={18} />
              </div>
              <input
                className="peer h-full w-full outline-none text-sm text-[var(--text)] bg-transparent pr-2 focus:ring-0"
                type="text"
                id="search"
                placeholder="Search metrics, skills, or projects..." />
            </div>
          </div>
          
          <div className="flex items-center space-x-4 text-[var(--text-muted)]">
            <button 
              onClick={toggleTheme}
              className="relative p-2 hover:bg-[var(--bg)] rounded-full transition-colors cursor-pointer text-[var(--text)]"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-[var(--primary)]" />}
            </button>
            <div className="relative p-2 hover:bg-[var(--bg)] rounded-full transition-colors cursor-pointer text-[var(--text)]">
              <Bell size={20} />
              <div className="absolute top-2 right-2 w-2 h-2 bg-[var(--accent)] rounded-full border border-[var(--surface)]"></div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-[var(--bg)] p-8 transition-colors duration-300">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default BaseLayout;
