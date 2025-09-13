import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Home: React.FC = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-lg">
        <div className="px-6 py-12 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">
            Vira Web'e Hoş Geldiniz
          </h1>
          <p className="text-xl text-blue-100 mb-8">
            Modern ve güvenli web uygulaması deneyimi
          </p>
          {!isAuthenticated ? (
            <Link
              to="/login"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300"
            >
              Giriş Yap
            </Link>
          ) : (
            <div className="text-white">
              <p className="text-lg mb-4">
                Hoş geldiniz, {user?.name}!
              </p>
              <Link
                to={user?.role === 'admin' ? '/admin/dashboard' : '/user/dashboard'}
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300"
              >
                Dashboard'a Git
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-dark-800 p-6 rounded-lg shadow-lg border border-dark-700">
          <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Güvenli</h3>
          <p className="text-gray-300">
            En yüksek güvenlik standartları ile korunan verileriniz
          </p>
        </div>

        <div className="bg-dark-800 p-6 rounded-lg shadow-lg border border-dark-700">
          <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Hızlı</h3>
          <p className="text-gray-300">
            Modern teknolojiler ile optimize edilmiş performans
          </p>
        </div>

        <div className="bg-dark-800 p-6 rounded-lg shadow-lg border border-dark-700">
          <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Kullanıcı Dostu</h3>
          <p className="text-gray-300">
            Sezgisel arayüz ile kolay kullanım deneyimi
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-dark-800 p-6 rounded-lg shadow-lg border border-dark-700">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Platform İstatistikleri</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-400 mb-2">1000+</div>
            <div className="text-gray-300">Aktif Kullanıcı</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-400 mb-2">99.9%</div>
            <div className="text-gray-300">Uptime</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-400 mb-2">24/7</div>
            <div className="text-gray-300">Destek</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-400 mb-2">5★</div>
            <div className="text-gray-300">Müşteri Memnuniyeti</div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      {!isAuthenticated && (
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">
            Hemen Başlayın
          </h2>
          <p className="text-gray-300 mb-6">
            Vira Web platformuna katılın ve modern web deneyiminin keyfini çıkarın
          </p>
          <Link
            to="/login"
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
          >
            Ücretsiz Başla
          </Link>
        </div>
      )}
    </div>
  );
};

export default Home;