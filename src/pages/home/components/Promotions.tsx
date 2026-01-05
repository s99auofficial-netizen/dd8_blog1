import { useState } from 'react';

export default function Promotions() {
  const [activePromo, setActivePromo] = useState(0);

  const promotions = [
    {
      title: 'Welcome Bonus',
      subtitle: 'New Player Exclusive',
      amount: 'AUD 38.88',
      description: 'Sign up now and receive free credits to start your gaming journey',
      image: 'https://readdy.ai/api/search-image?query=welcome%20bonus%20celebration%20with%20elegant%20gift%20box%20and%20confetti%20featuring%20cyan%20turquoise%20neon%20accents%20on%20simple%20clean%20white%20and%20dark%20elegant%20background%20with%20modern%20sophisticated%20style&width=600&height=400&seq=dd8au-promo-welcome-cyan-001&orientation=landscape',
      badge: 'FREE',
      color: 'from-cyan-400 to-cyan-500'
    },
    {
      title: 'Daily Free Credit',
      subtitle: 'Every Single Day',
      amount: 'Up to AUD 10',
      description: 'Claim your daily free credits and enjoy more gaming opportunities',
      image: 'https://readdy.ai/api/search-image?query=daily%20reward%20calendar%20with%20golden%20coins%20and%20gift%20icons%20featuring%20cyan%20turquoise%20highlights%20on%20simple%20clean%20white%20and%20dark%20background%20with%20modern%20elegant%20design&width=600&height=400&seq=dd8au-promo-daily-cyan-002&orientation=landscape',
      badge: 'DAILY',
      color: 'from-orange-400 to-red-500'
    },
    {
      title: 'Lucky Draw',
      subtitle: 'Deposit & Win',
      amount: 'AUD 350 Max',
      description: 'Every AUD 20 deposit gets you a lucky number for weekly draws',
      image: 'https://readdy.ai/api/search-image?query=lucky%20draw%20lottery%20balls%20and%20golden%20ticket%20with%20winning%20numbers%20on%20simple%20clean%20white%20and%20dark%20elegant%20background%20with%20modern%20sophisticated%20atmosphere&width=600&height=400&seq=dd8au-promo-lucky-cyan-003&orientation=landscape',
      badge: 'WEEKLY',
      color: 'from-purple-400 to-pink-500'
    },
    {
      title: 'Referral Bonus',
      subtitle: 'Share & Earn',
      amount: 'AUD 5 Per Friend',
      description: 'Invite friends and earn commission on every share',
      image: 'https://readdy.ai/api/search-image?query=referral%20program%20with%20people%20icons%20connected%20and%20golden%20rewards%20featuring%20cyan%20turquoise%20accents%20on%20simple%20clean%20white%20and%20dark%20background%20with%20modern%20design%20style&width=600&height=400&seq=dd8au-promo-referral-cyan-004&orientation=landscape',
      badge: 'UNLIMITED',
      color: 'from-cyan-400 to-teal-500'
    }
  ];

  return (
    <section id="promotions" className="py-20 bg-gradient-to-br from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Exclusive <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-cyan-500">Promotions</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Take advantage of our generous bonuses and promotional offers designed to maximize your gaming experience
          </p>
        </div>

        {/* Promotions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {promotions.map((promo, index) => (
            <div 
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-cyan-400/30 cursor-pointer"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={promo.image}
                  alt={promo.title}
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                <div className="absolute top-4 right-4">
                  <span className={`inline-block px-4 py-2 bg-gradient-to-r ${promo.color} text-white rounded-full text-xs font-bold uppercase tracking-wide shadow-lg`}>
                    {promo.badge}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="text-white">
                    <div className="text-sm font-semibold mb-1">{promo.subtitle}</div>
                    <div className="text-3xl font-bold">{promo.amount}</div>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{promo.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{promo.description}</p>
                <a 
                  href="https://t.ly/vfx0T"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full px-6 py-3 bg-gradient-to-r from-cyan-400 to-cyan-500 text-slate-900 rounded-lg font-bold hover:shadow-lg hover:shadow-cyan-400/30 transition-all duration-300 whitespace-nowrap cursor-pointer text-center"
                >
                  Claim Now
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-16 bg-gradient-to-r from-slate-900 to-cyan-950 rounded-2xl p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')]"></div>
          </div>
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Start Winning?
            </h3>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of players enjoying the best online gaming experience in Australia
            </p>
            <a 
              href="https://t.ly/vfx0T"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-12 py-4 bg-gradient-to-r from-cyan-400 to-cyan-500 text-slate-900 rounded-full font-bold text-lg hover:shadow-2xl hover:shadow-cyan-400/50 transform hover:scale-105 transition-all duration-300 whitespace-nowrap cursor-pointer"
            >
              Sign Up & Get AUD 38.88 Free
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
