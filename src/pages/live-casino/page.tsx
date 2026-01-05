import { useState, useEffect } from 'react';
import Navbar from '../home/components/Navbar';
import Footer from '../home/components/Footer';

export default function LiveCasinoPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const liveGames = [
    {
      name: 'Live Blackjack',
      tables: '25+ Tables',
      minBet: 'AUD 1',
      maxBet: 'AUD 10,000',
      image: 'https://readdy.ai/api/search-image?query=professional%20live%20blackjack%20table%20with%20elegant%20green%20felt%20cards%20chips%20and%20dealer%20hands%20in%20luxurious%20casino%20setting%20with%20warm%20golden%20lighting%20and%20simple%20clean%20background&width=400&height=300&seq=live-blackjack-001&orientation=landscape'
    },
    {
      name: 'Live Roulette',
      tables: '30+ Tables',
      minBet: 'AUD 0.50',
      maxBet: 'AUD 50,000',
      image: 'https://readdy.ai/api/search-image?query=elegant%20live%20roulette%20wheel%20spinning%20with%20red%20and%20black%20numbers%20golden%20ball%20and%20betting%20chips%20on%20luxurious%20casino%20table%20with%20sophisticated%20lighting%20and%20simple%20background&width=400&height=300&seq=live-roulette-002&orientation=landscape'
    },
    {
      name: 'Live Baccarat',
      tables: '20+ Tables',
      minBet: 'AUD 1',
      maxBet: 'AUD 100,000',
      image: 'https://readdy.ai/api/search-image?query=premium%20live%20baccarat%20table%20with%20elegant%20cards%20player%20and%20banker%20positions%20golden%20chips%20in%20sophisticated%20casino%20environment%20with%20warm%20lighting%20and%20simple%20clean%20background&width=400&height=300&seq=live-baccarat-003&orientation=landscape'
    },
    {
      name: 'Live Dream Catcher',
      tables: '5+ Tables',
      minBet: 'AUD 0.10',
      maxBet: 'AUD 5,000',
      image: 'https://readdy.ai/api/search-image?query=colorful%20dream%20catcher%20money%20wheel%20with%20numbered%20segments%20multipliers%20and%20host%20in%20vibrant%20game%20show%20studio%20with%20bright%20lights%20and%20simple%20clean%20background&width=400&height=300&seq=live-dream-catcher-004&orientation=landscape'
    },
    {
      name: 'Live Crazy Time',
      tables: '8+ Tables',
      minBet: 'AUD 0.10',
      maxBet: 'AUD 10,000',
      image: 'https://readdy.ai/api/search-image?query=exciting%20crazy%20time%20game%20show%20wheel%20with%20colorful%20segments%20bonus%20games%20and%20energetic%20host%20in%20dynamic%20studio%20with%20vibrant%20lights%20and%20simple%20background&width=400&height=300&seq=live-crazy-time-005&orientation=landscape'
    },
    {
      name: 'Live Monopoly',
      tables: '6+ Tables',
      minBet: 'AUD 0.20',
      maxBet: 'AUD 8,000',
      image: 'https://readdy.ai/api/search-image?query=monopoly%20live%20game%20wheel%20with%20iconic%20board%20game%20elements%20properties%20houses%20hotels%20and%20mr%20monopoly%20character%20in%20colorful%20studio%20with%20simple%20clean%20background&width=400&height=300&seq=live-monopoly-006&orientation=landscape'
    }
  ];

  const features = [
    {
      icon: 'ri-hd-line',
      title: 'HD Streaming',
      description: 'Crystal clear video quality with multiple camera angles for immersive gameplay'
    },
    {
      icon: 'ri-user-star-line',
      title: 'Professional Dealers',
      description: 'Experienced and friendly dealers providing authentic casino atmosphere'
    },
    {
      icon: 'ri-chat-3-line',
      title: 'Live Chat',
      description: 'Interact with dealers and other players in real-time during games'
    },
    {
      icon: 'ri-smartphone-line',
      title: 'Mobile Compatible',
      description: 'Play live casino games seamlessly on any device, anywhere, anytime'
    },
    {
      icon: 'ri-time-line',
      title: '24/7 Available',
      description: 'Live tables open around the clock with games starting every few minutes'
    },
    {
      icon: 'ri-vip-crown-line',
      title: 'VIP Tables',
      description: 'Exclusive high-limit tables for VIP players with personalized service'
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
              Authentic <span className="text-[#00ff88]">Live Casino</span> Experience
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Play with real dealers at <strong>DD8AU live casino Australia</strong> featuring <strong>100+ live tables</strong> with <strong>HD streaming</strong>, professional dealers, and authentic casino atmosphere. Experience <strong>live blackjack</strong>, <strong>live roulette</strong>, <strong>live baccarat</strong>, and exciting game shows
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#live-games" className="px-8 py-4 bg-[#00ff88] text-black font-bold rounded-full hover:bg-[#00cc6a] transition-all whitespace-nowrap cursor-pointer">
                Join Live Tables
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
              <div className="text-4xl font-bold text-black mb-2">100+</div>
              <div className="text-sm text-black/80 font-semibold">Live Tables</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">24/7</div>
              <div className="text-sm text-black/80 font-semibold">Available</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">HD</div>
              <div className="text-sm text-black/80 font-semibold">Streaming</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">50+</div>
              <div className="text-sm text-black/80 font-semibold">Pro Dealers</div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Games Section */}
      <section id="live-games" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Popular <span className="text-[#00ff88]">Live Casino Games</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience authentic <strong>live casino games</strong> at <strong>DD8AU</strong> with professional dealers and real-time action
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {liveGames.map((game, index) => (
              <article key={index} className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
                <div className="relative h-56 w-full overflow-hidden">
                  <img 
                    src={game.image}
                    alt={`${game.name} at DD8AU Live Casino - ${game.tables} with professional dealers`}
                    title={`Play ${game.name} at DD8AU Online Casino Australia`}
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
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{game.name}</h3>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Tables:</span>
                      <span className="font-semibold text-gray-900">{game.tables}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Min Bet:</span>
                      <span className="font-semibold text-[#00ff88]">{game.minBet}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Max Bet:</span>
                      <span className="font-semibold text-[#00ff88]">{game.maxBet}</span>
                    </div>
                  </div>
                  <a 
                    href="#play-now"
                    className="block w-full text-center px-6 py-3 bg-[#00ff88] text-black font-bold rounded-lg hover:bg-[#00cc6a] transition-all whitespace-nowrap cursor-pointer"
                    aria-label={`Play ${game.name} now at DD8AU`}
                  >
                    Join Table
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
              Why Choose <span className="text-[#00ff88]">DD8AU Live Casino</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the best <strong>live casino</strong> features at <strong>DD8AU online casino Australia</strong>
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

      {/* How to Play Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              How to Play <span className="text-[#00ff88]">Live Casino</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Start playing <strong>live casino games at DD8AU</strong> in simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Register Account', desc: 'Create your DD8AU account and complete verification', icon: 'ri-user-add-line' },
              { step: '02', title: 'Deposit Funds', desc: 'Add funds using secure payment methods', icon: 'ri-bank-card-line' },
              { step: '03', title: 'Choose Table', desc: 'Select your preferred live game and table', icon: 'ri-table-line' },
              { step: '04', title: 'Place Bets', desc: 'Interact with dealers and place your bets', icon: 'ri-money-dollar-circle-line' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 flex items-center justify-center bg-[#00ff88] rounded-full mx-auto mb-6">
                  <i className={`${item.icon} text-4xl text-black`}></i>
                </div>
                <div className="text-5xl font-bold text-gray-200 mb-4">{item.step}</div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h4>
                <p className="text-gray-600">{item.desc}</p>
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
                q: 'What is live casino gaming?',
                a: 'Live casino gaming at DD8AU allows you to play with real dealers in real-time via HD video streaming. You can interact with dealers and other players while enjoying authentic casino games like blackjack, roulette, and baccarat from your home.'
              },
              {
                q: 'Are DD8AU live casino games fair?',
                a: 'Yes, all DD8AU live casino games are conducted by professional dealers in real-time with physical cards, wheels, and dice. Games are streamed live and monitored to ensure complete fairness and transparency.'
              },
              {
                q: 'What are the betting limits for live casino games?',
                a: 'DD8AU offers flexible betting limits to suit all players. Minimum bets start from AUD 0.10 for some games, while VIP tables accept bets up to AUD 100,000. Check individual game tables for specific limits.'
              },
              {
                q: 'Can I play live casino games on mobile?',
                a: 'Yes, DD8AU live casino is fully optimized for mobile devices. You can play all live games on smartphones and tablets with the same HD quality and features as desktop.'
              },
              {
                q: 'What live casino games are available at DD8AU?',
                a: 'DD8AU offers 100+ live tables including Live Blackjack, Live Roulette, Live Baccarat, Live Poker, and exciting game shows like Crazy Time, Dream Catcher, and Monopoly Live.'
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
            Join Live Tables Now
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Experience authentic <strong>live casino</strong> action at <strong>DD8AU</strong> with <strong>AUD 38.88 free bonus</strong>
          </p>
          <a 
            href="/"
            className="inline-block px-12 py-5 bg-[#00ff88] text-black text-lg font-bold rounded-full hover:bg-[#00cc6a] transition-all whitespace-nowrap cursor-pointer"
            aria-label="Join DD8AU live casino and claim bonus"
          >
            Claim Your Free Bonus
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
