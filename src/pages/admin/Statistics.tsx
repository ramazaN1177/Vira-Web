import React from 'react';

const Statistics: React.FC = () => {
  const stats = [
    { name: 'Toplam Kullanıcı', value: '1,234', change: '+12%', changeType: 'increase' },
    { name: 'Aktif Kullanıcı', value: '987', change: '+8%', changeType: 'increase' },
    { name: 'Admin Sayısı', value: '5', change: '0%', changeType: 'neutral' },
    { name: 'Sistem Uptime', value: '99.9%', change: '+0.1%', changeType: 'increase' },
  ];

    return (
      <div className="space-y-6">
        <div className="bg-white dark:bg-dark-800 shadow rounded-lg transition-colors duration-300">
          <div className="px-4 py-5 sm:p-6">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Sistem İstatistikleri
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Sistem performansı ve kullanıcı istatistikleri.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <div key={stat.name} className="bg-gray-50 dark:bg-dark-700 rounded-lg p-6 transition-colors duration-300">
                  <div className="flex items-center">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
                        {stat.name}
                      </p>
                      <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                        {stat.value}
                      </p>
                    </div>
                    <div className="flex-shrink-0">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        stat.changeType === 'increase' 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
                          : stat.changeType === 'decrease'
                          ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300'
                          : 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
                      }`}>
                        {stat.change}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-dark-800 shadow rounded-lg transition-colors duration-300">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
              Kullanıcı Aktivitesi
            </h3>
            <div className="h-64 bg-gray-100 dark:bg-dark-700 rounded-lg flex items-center justify-center transition-colors duration-300">
              <p className="text-gray-500 dark:text-gray-400">Grafik burada görünecek</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-dark-800 shadow rounded-lg transition-colors duration-300">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
              Sistem Performansı
            </h3>
            <div className="h-64 bg-gray-100 dark:bg-dark-700 rounded-lg flex items-center justify-center transition-colors duration-300">
              <p className="text-gray-500 dark:text-gray-400">Performans grafiği burada görünecek</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;
