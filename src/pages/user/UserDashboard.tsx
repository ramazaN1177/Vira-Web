import React from 'react';
import { useAuth } from '../../contexts/AuthContext';

const UserDashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div className="bg-dark-800 overflow-hidden shadow rounded-lg border border-dark-700">
        <div className="px-4 py-5 sm:p-6">
          <h1 className="text-2xl font-bold text-white mb-4">
            Kullanıcı Paneli
          </h1>
          <p className="text-gray-300">
            Hoş geldiniz, {user?.name}! Bu kullanıcı paneline erişiminiz var.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* User Cards */}
        <div className="bg-dark-800 overflow-hidden shadow rounded-lg border border-dark-700">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-blue-600 rounded-md flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-300 truncate">
                    Profil Bilgileri
                  </dt>
                  <dd className="text-lg font-medium text-white">
                    Güncel
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-dark-700 px-5 py-3">
            <div className="text-sm">
              <a href="/user/profile" className="font-medium text-blue-400 hover:text-blue-300">
                Profili Görüntüle
              </a>
            </div>
          </div>
        </div>

        <div className="bg-dark-800 overflow-hidden shadow rounded-lg border border-dark-700">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-green-600 rounded-md flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-300 truncate">
                    Hesap Durumu
                  </dt>
                  <dd className="text-lg font-medium text-white">
                    Aktif
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-dark-700 px-5 py-3">
            <div className="text-sm">
              <span className="font-medium text-green-400">
                Tüm özellikler kullanılabilir
              </span>
            </div>
          </div>
        </div>

        <div className="bg-dark-800 overflow-hidden shadow rounded-lg border border-dark-700">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-purple-600 rounded-md flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-300 truncate">
                    Son Giriş
                  </dt>
                  <dd className="text-lg font-medium text-white">
                    Bugün
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-dark-700 px-5 py-3">
            <div className="text-sm">
              <span className="font-medium text-purple-400">
                Güvenli bağlantı
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-dark-800 shadow rounded-lg border border-dark-700">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-white mb-4">
            Hızlı İşlemler
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <a
              href="/user/profile"
              className="relative group bg-dark-700 p-6 rounded-lg border border-dark-600 hover:border-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200"
            >
              <div>
                <span className="rounded-lg inline-flex p-3 bg-blue-600 text-white ring-4 ring-dark-800">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </span>
              </div>
              <div className="mt-8">
                <h3 className="text-lg font-medium text-white">
                  Profil
                </h3>
                <p className="mt-2 text-sm text-gray-300">
                  Profil bilgilerinizi görüntüleyin ve düzenleyin
                </p>
              </div>
            </a>

            <a
              href="#"
              className="relative group bg-dark-700 p-6 rounded-lg border border-dark-600 hover:border-green-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all duration-200"
            >
              <div>
                <span className="rounded-lg inline-flex p-3 bg-green-600 text-white ring-4 ring-dark-800">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </span>
              </div>
              <div className="mt-8">
                <h3 className="text-lg font-medium text-white">
                  Güvenlik
                </h3>
                <p className="mt-2 text-sm text-gray-300">
                  Şifre ve güvenlik ayarlarınızı yönetin
                </p>
              </div>
            </a>

            <a
              href="#"
              className="relative group bg-dark-700 p-6 rounded-lg border border-dark-600 hover:border-purple-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-all duration-200"
            >
              <div>
                <span className="rounded-lg inline-flex p-3 bg-purple-600 text-white ring-4 ring-dark-800">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </span>
              </div>
              <div className="mt-8">
                <h3 className="text-lg font-medium text-white">
                  Ayarlar
                </h3>
                <p className="mt-2 text-sm text-gray-300">
                  Uygulama tercihlerinizi yapılandırın
                </p>
              </div>
            </a>

            <a
              href="#"
              className="relative group bg-dark-700 p-6 rounded-lg border border-dark-600 hover:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 transition-all duration-200"
            >
              <div>
                <span className="rounded-lg inline-flex p-3 bg-yellow-600 text-white ring-4 ring-dark-800">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
              </div>
              <div className="mt-8">
                <h3 className="text-lg font-medium text-white">
                  Yardım
                </h3>
                <p className="mt-2 text-sm text-gray-300">
                  Destek ve yardım kaynaklarına erişin
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;