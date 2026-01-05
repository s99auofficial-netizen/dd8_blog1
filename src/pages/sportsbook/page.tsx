import { useState, useEffect } from 'react';
import Navbar from '../home/components/Navbar';
import Footer from '../home/components/Footer';

export default function SportsbookPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const sports = [
    {
      name: 'Football Betting',
      leagues: 'Premier League, La Liga, Serie A, Bundesliga',
      markets: '500+',
      image: 'https://readdy.ai/api/search-image?query=dynamic%20football%20soccer%20ball%20on%20green%20grass%20field%20with%20stadium%20lights%20and%20goal%20net%20in%20background%20showcasing%20professional%20sports%20betting%20atmosphere%20with%20clean%20simple%20background&width=400&height=300&seq=sports-football-001&orientation=landscape'
    },
    {
      name: 'Basketball Betting',
      leagues: 'NBA, EuroLeague, NCAA',
      markets: '300+',
      image: 'https://readdy.ai/api/search-image?query=orange%20basketball%20on%20wooden%20court%20with%20hoop%20and%20net%20in%20professional%20arena%20with%20bright%20lights%20showcasing%20sports%20betting%20excitement%20with%20simple%20clean%20background&width=400&height=300&seq=sports-basketball-002&orientation=landscape'
    },
    {
      name: 'Tennis Betting',
      leagues: 'Grand Slam, ATP, WTA',
      markets: '200+',
      image: 'https://readdy.ai/api/search-image?query=tennis%20ball%20and%20racket%20on%20blue%20hard%20court%20with%20net%20in%20professional%20tournament%20setting%20with%20clean%20lines%20and%20simple%20background%20for%20sports%20betting&width=400&height=300&seq=sports-tennis-003&orientation=landscape'
    },
    {
      name: 'Cricket Betting',
      leagues: 'IPL, BBL, International',
      markets: '250+',
      image: 'https://readdy.ai/api/search-image?query=cricket%20ball%20and%20bat%20on%20green%20pitch%20with%20stumps%20and%20wickets%20in%20stadium%20setting%20showcasing%20professional%20cricket%20betting%20atmosphere%20with%20simple%20clean%20background&width=400&height=300&seq=sports-cricket-004&orientation=landscape'
    },
    {
      name: 'Esports Betting',
      leagues: 'CS:GO, Dota 2, LoL',
      markets: '150+',
      image: 'https://readdy.ai/api/search-image?query=esports%20gaming%20setup%20with%20glowing%20keyboard%20mouse%20and%20multiple%20monitors%20showing%20competitive%20gaming%20action%20in%20modern%20arena%20with%20neon%20lights%20and%20simple%20background&width=400&height=300&seq=sports-esports-005&orientation=landscape'
    },
    {
      name: 'Horse Racing',
      leagues: 'Melbourne Cup, Royal Ascot',
      markets: '100+',
      image: 'https://readdy.ai/api/search-image?query=thoroughbred%20horses%20racing%20on%20track%20with%20jockeys%20in%20colorful%20silks%20at%20professional%20racecourse%20with%20grandstand%20in%20background%20and%20simple%20clean%20setting&width=400&height=300&seq=sports-horse-racing-006&orientation=landscape'
    }
  ];

  const features = [
    {
      icon: 'ri-live-line',
      title: 'Live Betting',
      description: 'Bet on live matches with real-time odds updates and instant bet placement'
    },
    {
      icon: 'ri-line-chart-line',
      title: 'Competitive Odds',
      description: 'Get the best odds in the market with regular price boosts and promotions'
    },
    {
      icon: 'ri-smartphone-line',
      title: 'Mobile Betting',
      description: 'Place bets anytime, anywhere with our mobile-optimized sportsbook'
    },
    {
      icon: 'ri-money-dollar-circle-line',
      title: 'Cash Out',
      description: 'Take control of your bets with our cash out feature before events end'
    },
    {
      icon: 'ri-bar-chart-box-line',
      title: 'Live Statistics',
      description: 'Access detailed stats and analysis to make informed betting decisions'
    },
    {
      icon: 'ri-trophy-line',
      title: 'Multiple Markets',
      description: 'Choose from thousands of betting markets across 50+ sports'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar scrolled={scrolled} />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-gray-900 via-black to-gray-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iIzAwZmY4OCIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9nPjwvc3ZnPg==')] bg-repeat"></div>
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Premium <span className="text-[#00ff88]">Sports Betting</span> Platform
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Bet on <strong>50+ sports</strong> at <strong>DD8AU sportsbook Australia</strong> with <strong>competitive odds</strong>, <strong>live betting</strong>, and thousands of markets. Experience <strong>football betting</strong>, <strong>basketball</strong>, <strong>tennis</strong>, <strong>cricket</strong>, and <strong>esports betting</strong> with instant payouts
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#sports" className="px-8 py-4 bg-[#00ff88] text-black font-bold rounded-full hover:bg-[#00cc6a] transition-all whitespace-nowrap cursor-pointer">
                Start Betting
              </a>
              <a href="#features" className="px-8 py-4 bg-white/10 text-white font-bold rounded-full hover:bg-white/20 transition-all backdrop-blur-sm whitespace-nowrap cursor-pointer">
                Explore Features
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gradient-to-r from-[#00ff88] to-[#00cc6a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">50+</div>
              <div className="text-sm text-black/80 font-semibold">Sports</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">10,000+</div>
              <div className="text-sm text-black/80 font-semibold">Daily Events</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">98%</div>
              <div className="text-sm text-black/80 font-semibold">Payout Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">24/7</div>
              <div className="text-sm text-black/80 font-semibold">Live Betting</div>
            </div>
          </div>
        </div>
      </section>

      {/* Sports Section */}
      <section id="sports" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Popular <span className="text-[#00ff88]">Sports Betting</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Bet on your favorite sports at <strong>DD8AU sportsbook</strong> with competitive odds and extensive markets
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sports.map((sport, index) => (
              <article key={index} className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
                <div className="relative h-56 w-full overflow-hidden">
                  <img 
                    src={sport.image}
                    alt={`${sport.name} at DD8AU Sportsbook - ${sport.markets} betting markets`}
                    title={`Bet on ${sport.name} at DD8AU Online Casino Australia`}
                    className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-[#00ff88] text-black text-xs font-bold rounded-full">
                      LIVE
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{sport.name}</h3>
                  <p className="text-sm text-gray-600 mb-3">{sport.leagues}</p>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-gray-600">Markets:</span>
                    <span className="text-sm font-semibold text-[#00ff88]">{sport.markets}</span>
                  </div>
                  <a 
                    href="#bet-now"
                    className="block w-full text-center px-6 py-3 bg-[#00ff88] text-black font-bold rounded-lg hover:bg-[#00cc6a] transition-all whitespace-nowrap cursor-pointer"
                    aria-label={`Bet on ${sport.name} now at DD8AU`}
                  >
                    Place Bet
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-[#00ff88]">DD8AU Sportsbook</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the best <strong>sports betting</strong> features at <strong>DD8AU online casino Australia</strong>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <article key={index} className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-[#00ff88]">
                <div className="w-16 h-16 flex items-center justify-center bg-[#00ff88] rounded-xl mb-6 group-hover:scale-110 transition-transform">
                  <i className={`${feature.icon} text-3xl text-black`}></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Betting Types Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Betting <span className="text-[#00ff88]">Options</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Multiple betting types available at <strong>DD8AU sportsbook</strong>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Pre-Match Betting', desc: 'Place bets before events start with best odds', icon: 'ri-calendar-check-line' },
              { title: 'Live In-Play', desc: 'Bet during live matches with dynamic odds', icon: 'ri-live-line' },
              { title: 'Accumulator Bets', desc: 'Combine multiple selections for bigger wins', icon: 'ri-stack-line' },
              { title: 'Cash Out', desc: 'Secure profits or minimize losses early', icon: 'ri-money-dollar-circle-line' }
            ].map((type, index) => (
              <div key={index} className="text-center bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <div className="w-16 h-16 flex items-center justify-center bg-[#00ff88] rounded-full mx-auto mb-6">
                  <i className={`${type.icon} text-3xl text-black`}></i>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">{type.title}</h4>
                <p className="text-gray-600">{type.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Frequently Asked <span className="text-[#00ff88]">Questions</span>
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                q: 'What sports can I bet on at DD8AU?',
                a: 'DD8AU offers betting on 50+ sports including football, basketball, tennis, cricket, rugby, baseball, ice hockey, boxing, MMA, golf, Formula 1, horse racing, esports, and many more with thousands of daily events.'
              },
              {
                q: 'What is live betting?',
                a: 'Live betting allows you to place bets on matches and events while they are in progress. Odds update in real-time based on the action, giving you exciting opportunities to bet throughout the game.'
              },
              {
                q: 'How does the cash out feature work?',
                a: 'Cash out lets you settle your bet before the event ends. You can secure a profit if your bet is winning or minimize losses if things are not going your way. The cash out value is calculated based on current odds.'
              },
              {
                q: 'What are the minimum and maximum bet limits?',
                a: 'Minimum bets at DD8AU start from AUD 1 for most markets. Maximum bet limits vary by sport and market, ranging from AUD 10,000 to AUD 100,000 for major events. Check individual markets for specific limits.'
              },
              {
                q: 'How quickly are winning bets paid out?',
                a: 'Winning bets are credited to your account immediately after the event is settled. Withdrawals are processed within 24 hours using fast payment methods like bank transfer, e-wallets, and cryptocurrency.'
              }
            ].map((faq, index) => (
              <article key={index} className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
                <h4 className="text-xl font-bold text-gray-900 mb-4">{faq.q}</h4>
                <p className="text-gray-600 leading-relaxed">{faq.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Start Betting Today
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join <strong>DD8AU sportsbook</strong> and get <strong>AUD 38.88 free</strong> to bet on your favorite sports
          </p>
          <a 
            href="/"
            className="inline-block px-12 py-5 bg-[#00ff88] text-black text-lg font-bold rounded-full hover:bg-[#00cc6a] transition-all whitespace-nowrap cursor-pointer"
            aria-label="Join DD8AU sportsbook and claim bonus"
          >
            Claim Your Free Bonus
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
