import { Link, useLocation } from 'react-router-dom';
import { Home, MapPin, Factory, Moon, Sun, TrendingUp } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Sidebar = () => {
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();

  const navItems = [
    { path: '/', icon: Home, label: 'India Dashboard', color: 'blue' },
    { path: '/states', icon: MapPin, label: 'States', color: 'green' },
    { path: '/industries', icon: Factory, label: 'Industries', color: 'purple' }
  ];

  return (
    <div className="w-64 bg-gradient-to-b from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border-r border-gray-200 dark:border-gray-700 flex flex-col shadow-xl">
      <div className="p-6 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-500 to-blue-600 dark:from-blue-600 dark:to-blue-700">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
            <TrendingUp className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">
              Carbon Tracker
            </h1>
            <p className="text-xs text-blue-100 mt-0.5">India Emissions</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl mb-1 transition-all duration-200 group ${
                isActive
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/30'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700/50 hover:translate-x-1'
              }`}
            >
              <div className={`${isActive ? 'bg-white/20' : 'bg-gray-200 dark:bg-gray-700'} p-2 rounded-lg transition-colors`}>
                <Icon size={18} />
              </div>
              <span className="font-medium text-sm">{item.label}</span>
              {isActive && (
                <div className="ml-auto w-2 h-2 rounded-full bg-white animate-pulse"></div>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
        <button
          onClick={toggleTheme}
          className="flex items-center gap-3 px-4 py-3 rounded-xl w-full text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-700 transition-all duration-200 hover:shadow-md group"
        >
          <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-2 rounded-lg group-hover:scale-110 transition-transform">
            {isDark ? <Sun size={18} className="text-white" /> : <Moon size={18} className="text-white" />}
          </div>
          <span className="font-medium text-sm">{isDark ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
        
        <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <p className="text-xs text-blue-600 dark:text-blue-400 font-medium">
            📊 Real-time Data
          </p>
          <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
            Connected to MySQL
          </p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
