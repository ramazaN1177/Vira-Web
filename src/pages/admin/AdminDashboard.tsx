import React from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="bg-dark-800 overflow-hidden shadow rounded-lg border border-dark-700">
        <div className="px-4 py-5 sm:p-6">
          <h1 className="text-2xl font-bold text-white mb-4">
            Admin Paneli
          </h1>
          <p className="text-gray-300">
            Hoş geldiniz! Bu admin paneline erişiminiz var.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Admin Cards */}
        <div className="bg-dark-800 overflow-hidden shadow rounded-lg border border-dark-700">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-blue-600 rounded-md flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                  </svg>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-300 truncate">
                    Toplam Kullanıcı
                  </dt>
                  <dd className="text-lg font-medium text-white">
                    1,234
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-dark-700 px-5 py-3">
            <div className="text-sm">
              <Link to="/admin/users" className="font-medium text-blue-400 hover:text-blue-300">
                Kullanıcıları Görüntüle
              </Link>
            </div>
          </div>
        </div>

        <div className="bg-dark-800 overflow-hidden shadow rounded-lg border border-dark-700">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-green-600 rounded-md flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-300 truncate">
                    Aktif Oturumlar
                  </dt>
                  <dd className="text-lg font-medium text-white">
                    89
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-dark-700 px-5 py-3">
            <div className="text-sm">
              <Link to="/admin/statistics" className="font-medium text-green-400 hover:text-green-300">
                İstatistikleri Görüntüle
              </Link>
            </div>
          </div>
        </div>

        <div className="bg-dark-800 overflow-hidden shadow rounded-lg border border-dark-700">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-purple-600 rounded-md flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-300 truncate">
                    Sistem Durumu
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
              <Link to="/admin/settings" className="font-medium text-purple-400 hover:text-purple-300">
                Ayarları Yönet
              </Link>
            </div>
          </div>
        </div>
      </div>

    
      
    </div>
  );
};

export default AdminDashboard;