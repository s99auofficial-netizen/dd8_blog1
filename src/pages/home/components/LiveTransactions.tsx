import { useState, useEffect } from 'react';

export default function LiveTransactions() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const deposits = [
    { id: '61******349', amount: 'AUD 50.00', game: 'MEGA888H52' },
    { id: '61******273', amount: 'AUD 50.00', game: 'AFBSLOT' },
    { id: '61******273', amount: 'AUD 35.00', game: 'EVO888H5B' },
    { id: '61******790', amount: 'AUD 20.00', game: 'MEGA888H52' },
    { id: '61******640', amount: 'AUD 20.00', game: 'BOOONGO' }
  ];

  const withdrawals = [
    { id: '61******288', amount: 'AUD 10.00', game: 'MEGA888H52' },
    { id: '61******406', amount: 'AUD 302.33', game: 'AFBSLOT' },
    { id: '61******318', amount: 'AUD 10.00', game: 'EVO888H5B' },
    { id: '61******660', amount: 'AUD 10.00', game: 'MEGA888H52' },
    { id: '61******650', amount: 'AUD 1,000.00', game: 'BOOONGO' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % deposits.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [deposits.length]);

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-3 bg-red-50 border border-red-200 rounded-full px-6 py-2.5 mb-4">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            <span className="text-red-600 text-sm font-bold uppercase tracking-wide">Live Transactions</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Real-Time <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-cyan-500">Activity</span>
          </h2>
          <p className="text-lg text-gray-600">
            See live deposits and withdrawals happening right now on DD8AU
          </p>
        </div>

        {/* Transactions Table */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-slate-900 to-cyan-950 text-white">
                  <th colSpan={2} className="px-6 py-4 text-left">
                    <div className="flex items-center space-x-3">
                      <i className="ri-arrow-up-circle-fill text-cyan-400 text-xl"></i>
                      <span className="font-bold text-sm uppercase tracking-wide">Deposit</span>
                    </div>
                  </th>
                  <th colSpan={3} className="px-6 py-4 text-left border-l border-cyan-800/30">
                    <div className="flex items-center space-x-3">
                      <i className="ri-arrow-down-circle-fill text-red-400 text-xl"></i>
                      <span className="font-bold text-sm uppercase tracking-wide">Withdraw</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {deposits.map((deposit, index) => (
                  <tr 
                    key={index}
                    className={`border-b border-gray-100 transition-all duration-300 ${
                      index === currentIndex ? 'bg-cyan-400/5' : 'hover:bg-gray-50'
                    }`}
                  >
                    <td className="px-6 py-4 text-sm text-gray-700 font-medium">{deposit.id}</td>
                    <td className="px-6 py-4 text-sm font-bold text-cyan-500">{deposit.amount}</td>
                    <td className="px-6 py-4 text-sm text-gray-700 font-medium border-l border-gray-100">{withdrawals[index].id}</td>
                    <td className="px-6 py-4 text-sm font-bold text-red-500">{withdrawals[index].amount}</td>
                    <td className="px-6 py-4 text-xs text-gray-500 font-medium">{withdrawals[index].game}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="bg-gradient-to-br from-cyan-400/10 to-cyan-500/5 rounded-xl p-6 border border-cyan-400/20">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-cyan-400 rounded-lg flex items-center justify-center">
                <i className="ri-secure-payment-line text-2xl text-slate-900"></i>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">100%</div>
                <div className="text-sm text-gray-600">Secure Transactions</div>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-cyan-400/10 to-cyan-500/5 rounded-xl p-6 border border-cyan-400/20">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-cyan-400 rounded-lg flex items-center justify-center">
                <i className="ri-time-line text-2xl text-slate-900"></i>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">&lt;5 Min</div>
                <div className="text-sm text-gray-600">Average Withdrawal</div>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-cyan-400/10 to-cyan-500/5 rounded-xl p-6 border border-cyan-400/20">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-cyan-400 rounded-lg flex items-center justify-center">
                <i className="ri-user-star-line text-2xl text-slate-900"></i>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">50K+</div>
                <div className="text-sm text-gray-600">Active Players</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
