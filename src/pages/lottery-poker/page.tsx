import { useState, useEffect } from 'react';
import Navbar from '../home/components/Navbar';
import Footer from '../home/components/Footer';

export default function LotteryPokerPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const lotteryGames = [
    {
      name: 'Mega Lottery',
      jackpot: 'AUD 5,000,000',
      draw: 'Daily at 8 PM',
      image: 'https://readdy.ai/api/search-image?query=colorful%20lottery%20balls%20with%20numbers%20in%20transparent%20sphere%20with%20golden%20glow%20and%20sparkles%20on%20elegant%20dark%20background%20showcasing%20mega%20jackpot%20excitement%20with%20simple%20clean%20design&width=400&height=300&seq=lottery-mega-001&orientation=landscape'
    },
    {
      name: 'Power Ball',
      jackpot: 'AUD 2,500,000',
      draw: 'Twice Weekly',
      image: 'https://readdy.ai/api/search-image?query=red%20and%20white%20power%20ball%20lottery%20spheres%20with%20numbers%20and%20golden%20stars%20on%20sophisticated%20dark%20background%20with%20dramatic%20lighting%20and%20simple%20clean%20setting&width=400&height=300&seq=lottery-power-002&orientation=landscape'
    },
    {
      name: 'Lucky Numbers',
      jackpot: 'AUD 1,000,000',
      draw: 'Daily at 6 PM',
      image: 'https://readdy.ai/api/search-image?query=lucky%20lottery%20number%20balls%20in%20vibrant%20colors%20with%20golden%20lucky%20symbols%20and%20four-leaf%20clovers%20on%20elegant%20background%20with%20simple%20clean%20design&width=400&height=300&seq=lottery-lucky-003&orientation=landscape'
    }
  ];

  const pokerGames = [
    {
      name: 'Texas Holdem',
      tables: '50+ Tables',
      stakes: 'AUD 1 - 10,000',
      image: 'https://readdy.ai/api/search-image?query=texas%20holdem%20poker%20cards%20showing%20royal%20flush%20with%20chips%20on%20green%20felt%20table%20in%20professional%20casino%20setting%20with%20warm%20lighting%20and%20simple%20clean%20background&width=400&height=300&seq=poker-holdem-001&orientation=landscape'
    },
    {
      name: 'Omaha Poker',
      tables: '30+ Tables',
      stakes: 'AUD 2 - 5,000',
      image: 'https://readdy.ai/api/search-image?query=omaha%20poker%20hand%20with%20four%20hole%20cards%20and%20community%20cards%20on%20elegant%20green%20felt%20with%20colorful%20chips%20in%20professional%20casino%20atmosphere%20with%20simple%20background&width=400&height=300&seq=poker-omaha-002&orientation=landscape'
    },
    {
      name: 'Seven Card Stud',
      tables: '20+ Tables',
      stakes: 'AUD 1 - 3,000',
      image: 'https://readdy.ai/api/search-image?query=seven%20card%20stud%20poker%20layout%20with%20face%20up%20and%20face%20down%20cards%20on%20premium%20green%20felt%20table%20with%20poker%20chips%20in%20sophisticated%20casino%20setting%20with%20simple%20clean%20background&width=400&height=300&seq=poker-stud-003&orientation=landscape'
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
              <span className="text-[#00ff88]">Lottery</span> &amp; <span className="text-[#00ff88]">Poker</span> Games
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Try your luck with <strong>daily lottery draws</strong> and compete in <strong>poker tournaments</strong> at <strong>DD8AU online casino Australia</strong>. Win massive jackpots with <strong>lottery games</strong> and test your skills in <strong>Texas Holdem</strong>, <strong>Omaha poker</strong>, and more
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#lottery" className="px-8 py-4 bg-[#00ff88] text-black font-bold rounded-full hover:bg-[#00cc6a] transition-all whitespace-nowrap cursor-pointer">
                Play Lottery
              </a>
              <a href="#poker" className="px-8 py-4 bg-white/10 text-white font-bold rounded-full hover:bg-white/20 transition-all backdrop-blur-sm whitespace-nowrap cursor-pointer">
                Join Poker Tables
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
              <div className="text-4xl font-bold text-black mb-2">AUD 10M+</div>
              <div className="text-sm text-black/80 font-semibold">Total Jackpots</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">Daily</div>
              <div className="text-sm text-black/80 font-semibold">Lottery Draws</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">100+</div>
              <div className="text-sm text-black/80 font-semibold">Poker Tables</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">24/7</div>
              <div className="text-sm text-black/80 font-semibold">Tournaments</div>
            </div>
          </div>
        </div>
      </section>

      {/* Lottery Section */}
      <section id="lottery" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Daily <span className="text-[#00ff88]">Lottery Games</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Win life-changing jackpots with <strong>DD8AU lottery games</strong> featuring daily draws and massive prizes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {lotteryGames.map((lottery, index) => (
              <article key={index} className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
                <div className="relative h-56 w-full overflow-hidden">
                  <img 
                    src={lottery.image}
                    alt={`${lottery.name} lottery at DD8AU - ${lottery.jackpot} jackpot`}
                    title={`Play ${lottery.name} at DD8AU Online Casino Australia`}
                    className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-[#00ff88] text-black text-xs font-bold rounded-full">
                      JACKPOT
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{lottery.name}</h3>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Jackpot:</span>
                      <span className="text-lg font-bold text-[#00ff88]">{lottery.jackpot}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Draw Time:</span>
                      <span className="text-sm font-semibold text-gray-900">{lottery.draw}</span>
                    </div>
                  </div>
                  <a 
                    href="#buy-tickets"
                    className="block w-full text-center px-6 py-3 bg-[#00ff88] text-black font-bold rounded-lg hover:bg-[#00cc6a] transition-all whitespace-nowrap cursor-pointer"
                    aria-label={`Buy ${lottery.name} tickets at DD8AU`}
                  >
                    Buy Tickets
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* How Lottery Works */}
          <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-12 shadow-lg border border-gray-100">
            <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">How to Play Lottery</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { step: '01', title: 'Choose Game', desc: 'Select your preferred lottery game', icon: 'ri-ticket-line' },
                { step: '02', title: 'Pick Numbers', desc: 'Choose your lucky numbers or use quick pick', icon: 'ri-number-1' },
                { step: '03', title: 'Buy Tickets', desc: 'Purchase tickets for upcoming draws', icon: 'ri-shopping-cart-line' },
                { step: '04', title: 'Win Prizes', desc: 'Check results and claim your winnings', icon: 'ri-trophy-line' }
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 flex items-center justify-center bg-[#00ff88] rounded-full mx-auto mb-4">
                    <i className={`${item.icon} text-3xl text-black`}></i>
                  </div>
                  <div className="text-4xl font-bold text-gray-200 mb-3">{item.step}</div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h4>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Poker Section */}
      <section id="poker" className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Competitive <span className="text-[#00ff88]">Poker Games</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Test your skills at <strong>DD8AU poker tables</strong> with various game types and stake levels
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {pokerGames.map((poker, index) => (
              <article key={index} className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
                <div className="relative h-56 w-full overflow-hidden">
                  <img 
                    src={poker.image}
                    alt={`${poker.name} at DD8AU - ${poker.tables} available`}
                    title={`Play ${poker.name} at DD8AU Online Casino Australia`}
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
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{poker.name}</h3>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Tables:</span>
                      <span className="text-sm font-semibold text-gray-900">{poker.tables}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Stakes:</span>
                      <span className="text-sm font-semibold text-[#00ff88]">{poker.stakes}</span>
                    </div>
                  </div>
                  <a 
                    href="#join-table"
                    className="block w-full text-center px-6 py-3 bg-[#00ff88] text-black font-bold rounded-lg hover:bg-[#00cc6a] transition-all whitespace-nowrap cursor-pointer"
                    aria-label={`Join ${poker.name} table at DD8AU`}
                  >
                    Join Table
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Poker Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: 'ri-trophy-line',
                title: 'Daily Tournaments',
                description: 'Compete in daily poker tournaments with guaranteed prize pools and exciting formats'
              },
              {
                icon: 'ri-group-line',
                title: 'Multi-Table Play',
                description: 'Play multiple tables simultaneously to maximize your winning opportunities'
              },
              {
                icon: 'ri-vip-crown-line',
                title: 'VIP Rewards',
                description: 'Earn loyalty points and exclusive rewards as you play poker at DD8AU'
              }
            ].map((feature, index) => (
              <article key={index} className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:border-[#00ff88] transition-all">
                <div className="w-16 h-16 flex items-center justify-center bg-[#00ff88] rounded-xl mb-6">
                  <i className={`${feature.icon} text-3xl text-black`}></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Frequently Asked <span className="text-[#00ff88]">Questions</span>
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                q: 'How do I play lottery at DD8AU?',
                a: 'To play lottery at DD8AU, select your preferred game, choose your lucky numbers (or use quick pick), purchase tickets, and wait for the draw. Results are announced at scheduled times, and winnings are automatically credited to your account.'
              },
              {
                q: 'What are the lottery draw times?',
                a: 'DD8AU offers daily lottery draws at various times. Mega Lottery draws at 8 PM daily, Lucky Numbers at 6 PM daily, and Power Ball twice weekly. Check individual games for specific draw schedules.'
              },
              {
                q: 'What poker variants are available?',
                a: 'DD8AU offers multiple poker variants including Texas Holdem, Omaha Poker, Seven Card Stud, Five Card Draw, and more. Each variant has multiple tables with different stake levels to suit all players.'
              },
              {
                q: 'Can I play poker tournaments?',
                a: 'Yes, DD8AU hosts daily poker tournaments with guaranteed prize pools. Tournaments include Sit &amp; Go, Multi-Table Tournaments (MTT), and special event tournaments with larger prizes.'
              },
              {
                q: 'How are lottery winnings paid out?',
                a: 'Lottery winnings are automatically credited to your DD8AU account immediately after the draw results are verified. You can withdraw your winnings using any available payment method or use them to play other games.'
              }
            ].map((faq, index) => (
              <article key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-8 shadow-lg border border-gray-100">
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
            Start Playing Today
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join <strong>DD8AU</strong> and get <strong>AUD 38.88 free</strong> to play <strong>lottery</strong> and <strong>poker games</strong>
          </p>
          <a 
            href="/"
            className="inline-block px-12 py-5 bg-[#00ff88] text-black text-lg font-bold rounded-full hover:bg-[#00cc6a] transition-all whitespace-nowrap cursor-pointer"
            aria-label="Join DD8AU and claim free bonus"
          >
            Claim Your Free Bonus
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
