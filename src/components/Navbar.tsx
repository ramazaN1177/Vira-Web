import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  FiHome, 
  FiUsers, 
  FiBarChart, 
  FiSettings, 
  FiUser, 
  FiMenu, 
  FiX, 
  FiChevronDown,
  FiLogOut,
  FiUserCheck,
  FiTrendingUp
} from 'react-icons/fi';

const Navbar: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsUserMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleUserMenu = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
  };

  const adminNavItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: FiBarChart },
    { path: '/admin/users', label: 'Kullanıcılar', icon: FiUsers },
    { path: '/admin/statistics', label: 'İstatistikler', icon: FiTrendingUp },
    { path: '/admin/settings', label: 'Ayarlar', icon: FiSettings },
  ];

  const userNavItems = [
    { path: '/user/dashboard', label: 'Dashboard', icon: FiHome },
    { path: '/user/profile', label: 'Profil', icon: FiUser },
  ];

  const navItems = user?.role === 'admin' ? adminNavItems : userNavItems;

  return (
    <nav className="bg-dark-800 shadow-lg border-b border-dark-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <img 
                src="/viralogo.png" 
                alt="Vira Logo" 
                className="h-12 w-auto"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          {isAuthenticated && (
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`group flex items-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                      isActive(item.path)
                        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25'
                        : 'text-gray-300 hover:text-white hover:bg-dark-700 hover:shadow-md'
                    }`}
                  >
                    <IconComponent className={`w-4 h-4 transition-transform duration-300 ${
                      isActive(item.path) ? '' : 'group-hover:scale-110'
                    }`} />
                    <span className="transition-all duration-300">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          )}

          {/* Right side - User menu or Login */}
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={toggleUserMenu}
                  className="group flex items-center space-x-3 p-2 rounded-xl hover:bg-dark-700 transition-all duration-300 transform hover:scale-105"
                >
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-md group-hover:shadow-lg transition-all duration-300">
                    <span className="text-white text-sm font-medium">
                      {user?.name?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="hidden sm:block text-left">
                    <p className="text-sm font-medium text-white group-hover:text-gray-200 transition-colors">
                      {user?.name}
                    </p>
                    <p className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors">
                      {user?.role === 'admin' ? 'Admin' : 'Kullanıcı'}
                    </p>
                  </div>
                  <FiChevronDown
                    className={`w-4 h-4 text-gray-500 transition-all duration-300 group-hover:text-gray-300 ${
                      isUserMenuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {/* User dropdown menu */}
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-dark-800 rounded-xl shadow-xl border border-dark-700 py-2 z-50 animate-in slide-in-from-top-2 duration-200">
                    <div className="px-4 py-3 border-b border-dark-700">
                      <p className="text-sm font-medium text-white">{user?.name}</p>
                      <p className="text-xs text-gray-400">{user?.email}</p>
                    </div>
                    <Link
                      to={user?.role === 'admin' ? '/admin/dashboard' : '/user/dashboard'}
                      className="group flex items-center space-x-3 px-4 py-2.5 text-sm text-gray-300 hover:bg-blue-900/20 hover:text-blue-400 transition-all duration-200"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      <FiHome className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
                      <span>Dashboard</span>
                    </Link>
                    <Link
                      to={user?.role === 'admin' ? '/admin/settings' : '/user/profile'}
                      className="group flex items-center space-x-3 px-4 py-2.5 text-sm text-gray-300 hover:bg-blue-900/20 hover:text-blue-400 transition-all duration-200"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      {user?.role === 'admin' ? (
                        <FiSettings className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
                      ) : (
                        <FiUser className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
                      )}
                      <span>{user?.role === 'admin' ? 'Ayarlar' : 'Profil'}</span>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="group flex items-center space-x-3 w-full text-left px-4 py-2.5 text-sm text-red-400 hover:bg-red-900/20 hover:text-red-300 transition-all duration-200"
                    >
                      <FiLogOut className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
                      <span>Çıkış Yap</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2.5 rounded-xl font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center space-x-2"
              >
                <FiUserCheck className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                <span>Giriş Yap</span>
              </Link>
            )}

            {/* Mobile menu button */}
            {isAuthenticated && (
              <button
                onClick={toggleMobileMenu}
                className="md:hidden p-2 rounded-xl text-gray-300 hover:text-white hover:bg-dark-700 transition-all duration-300 transform hover:scale-105"
              >
                {isMobileMenuOpen ? (
                  <FiX className="w-6 h-6" />
                ) : (
                  <FiMenu className="w-6 h-6" />
                )}
              </button>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        {isAuthenticated && isMobileMenuOpen && (
          <div className="md:hidden border-t border-dark-700 py-4 animate-in slide-in-from-top-2 duration-200">
            <div className="space-y-2">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`group flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                      isActive(item.path)
                        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25'
                        : 'text-gray-300 hover:text-white hover:bg-dark-700 hover:shadow-md'
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <IconComponent className={`w-5 h-5 transition-transform duration-300 ${
                      isActive(item.path) ? '' : 'group-hover:scale-110'
                    }`} />
                    <span className="transition-all duration-300">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;