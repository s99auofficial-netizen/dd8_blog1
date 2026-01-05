import { useState, useEffect } from 'react';
import Navbar from '../../home/components/Navbar';
import Footer from '../../home/components/Footer';

export default function MegawaysSlotsPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const megawaysSlots = [
    {
      name: 'Bonanza Megaways',
      provider: 'Big Time Gaming',
      maxWays: '117,649',
      rtp: '96.00%',
      image: 'https://readdy.ai/api/search-image?query=bonanza%20megaways%20slot%20with%20gold%20mining%20theme%20dynamite%20explosions%20cascading%20gems%20precious%20stones%20and%20wild%20west%20mine%20shaft%20on%20rustic%20background&width=400&height=300&seq=megaways-bonanza-001&orientation=landscape'
    },
    {
      name: 'Extra Chilli Megaways',
      provider: 'Big Time Gaming',
      maxWays: '117,649',
      rtp: '96.20%',
      image: 'https://readdy.ai/api/search-image?query=extra%20chilli%20megaways%20slot%20with%20mexican%20market%20hot%20peppers%20colorful%20pinatas%20spicy%20food%20and%20vibrant%20fiesta%20celebration%20on%20festive%20background&width=400&height=300&seq=megaways-extra-chilli-002&orientation=landscape'
    },
    {
      name: 'Gonzo Megaways',
      provider: 'Red Tiger',
      maxWays: '117,649',
      rtp: '95.77%',
      image: 'https://readdy.ai/api/search-image?query=gonzo%20megaways%20slot%20with%203d%20explorer%20character%20ancient%20incan%20ruins%20golden%20idols%20cascading%20stone%20blocks%20and%20jungle%20adventure%20on%20mystical%20background&width=400&height=300&seq=megaways-gonzo-003&orientation=landscape'
    },
    {
      name: 'Buffalo King Megaways',
      provider: 'Pragmatic Play',
      maxWays: '200,704',
      rtp: '96.06%',
      image: 'https://readdy.ai/api/search-image?query=buffalo%20king%20megaways%20slot%20with%20majestic%20american%20bison%20eagles%20wolves%20native%20american%20plains%20and%20sunset%20prairie%20landscape%20on%20dramatic%20background&width=400&height=300&seq=megaways-buffalo-king-004&orientation=landscape'
    },
    {
      name: 'Rick and Morty Megaways',
      provider: 'Blueprint Gaming',
      maxWays: '117,649',
      rtp: '96.55%',
      image: 'https://readdy.ai/api/search-image?query=rick%20and%20morty%20megaways%20slot%20with%20cartoon%20scientist%20portal%20gun%20alien%20creatures%20interdimensional%20travel%20and%20sci-fi%20laboratory%20on%20cosmic%20background&width=400&height=300&seq=megaways-rick-morty-005&orientation=landscape'
    },
    {
      name: 'Piggy Riches Megaways',
      provider: 'Red Tiger',
      maxWays: '117,649',
      rtp: '96.18%',
      image: 'https://readdy.ai/api/search-image?query=piggy%20riches%20megaways%20slot%20with%20wealthy%20pig%20characters%20luxury%20mansion%20gold%20coins%20diamond%20jewelry%20and%20opulent%20lifestyle%20on%20elegant%20background&width=400&height=300&seq=megaways-piggy-riches-006&orientation=landscape'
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
              <span className="text-[#00ff88]">Megaways Slots</span> at DD8AU
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Experience revolutionary <strong>Megaways slots</strong> with up to <strong>117,649 ways to win</strong> at <strong>DD8AU online casino Australia</strong>. Play the most innovative <strong>Megaways slot games</strong> with cascading reels and unlimited win potential
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#megaways-slots" className="px-8 py-4 bg-[#00ff88] text-black font-bold rounded-full hover:bg-[#00cc6a] transition-all whitespace-nowrap cursor-pointer">
                Play Megaways Slots
              </a>
              <a href="/slot-games" className="px-8 py-4 bg-white/10 text-white font-bold rounded-full hover:bg-white/20 transition-all backdrop-blur-sm whitespace-nowrap cursor-pointer">
                All Slot Games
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
              <div className="text-4xl font-bold text-black mb-2">300+</div>
              <div className="text-sm text-black/80 font-semibold">Megaways Games</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">117,649</div>
              <div className="text-sm text-black/80 font-semibold">Max Ways to Win</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">96%+</div>
              <div className="text-sm text-black/80 font-semibold">Average RTP</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">Unlimited</div>
              <div className="text-sm text-black/80 font-semibold">Win Multipliers</div>
            </div>
          </div>
        </div>
      </section>

      {/* Megaways Slots Section */}
      <section id="megaways-slots" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Top <span className="text-[#00ff88]">Megaways Slots</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Play the best <strong>Megaways slot games</strong> at <strong>DD8AU</strong> with revolutionary mechanics and massive win potential
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {megawaysSlots.map((slot, index) => (
              <article key={index} className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
                <div className="relative h-56 w-full overflow-hidden">
                  <img 
                    src={slot.image}
                    alt={`${slot.name} slot at DD8AU - ${slot.provider} with ${slot.maxWays} ways to win`}
                    title={`Play ${slot.name} at DD8AU Online Casino Australia`}
                    className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-[#00ff88] text-black text-xs font-bold rounded-full">
                      {slot.maxWays} Ways
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{slot.name}</h3>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-gray-600">{slot.provider}</span>
                    <span className="text-sm font-semibold text-[#00ff88]">RTP: {slot.rtp}</span>
                  </div>
                  <a 
                    href="#play-now"
                    className="block w-full text-center px-6 py-3 bg-[#00ff88] text-black font-bold rounded-lg hover:bg-[#00cc6a] transition-all whitespace-nowrap cursor-pointer"
                    aria-label={`Play ${slot.name} now at DD8AU`}
                  >
                    Play Now
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How Megaways Works */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              How <span className="text-[#00ff88]">Megaways</span> Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Understanding the revolutionary <strong>Megaways mechanic</strong> that changed online slots forever
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <article className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-[#00ff88] rounded-lg flex-shrink-0">
                    <i className="ri-grid-line text-2xl text-black"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Variable Reels</h3>
                    <p className="text-gray-600">Each reel displays 2-7 symbols per spin, creating a different number of ways to win on every spin</p>
                  </div>
                </div>
              </article>

              <article className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-[#00ff88] rounded-lg flex-shrink-0">
                    <i className="ri-arrow-down-line text-2xl text-black"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Cascading Wins</h3>
                    <p className="text-gray-600">Winning symbols disappear and new ones drop down, creating multiple wins from a single spin</p>
                  </div>
                </div>
              </article>

              <article className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-[#00ff88] rounded-lg flex-shrink-0">
                    <i className="ri-line-chart-line text-2xl text-black"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Unlimited Multipliers</h3>
                    <p className="text-gray-600">Win multipliers increase with each cascade, with no upper limit during free spins bonus rounds</p>
                  </div>
                </div>
              </article>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-12 text-white">
              <h3 className="text-3xl font-bold mb-6">Maximum Ways to Win</h3>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Standard 6-Reel Megaways:</span>
                  <span className="text-2xl font-bold text-[#00ff88]">117,649</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">With Extra Reel:</span>
                  <span className="text-2xl font-bold text-[#00ff88]">200,704</span>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed">
                The <strong>Megaways engine</strong> calculates ways to win by multiplying the number of symbols on each reel. With 7 symbols on all 6 reels, you get the maximum 117,649 ways to win!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Megaways <span className="text-[#00ff88]">Features</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: 'ri-refresh-line', title: 'Random Reel Modifiers', desc: 'Each spin generates a random number of symbols per reel, creating unique gameplay every time' },
              { icon: 'ri-stack-line', title: 'Cascading Reels', desc: 'Winning symbols explode and new ones drop down, allowing multiple consecutive wins from one spin' },
              { icon: 'ri-percent-line', title: 'Increasing Multipliers', desc: 'Win multipliers grow with each cascade during free spins, reaching unlimited heights' },
              { icon: 'ri-gift-line', title: 'Free Spins Bonus', desc: 'Trigger free spins with scatter symbols and enjoy enhanced features with unlimited win potential' },
              { icon: 'ri-vip-diamond-line', title: 'Buy Feature', desc: 'Many Megaways slots offer the option to buy directly into the free spins bonus round' },
              { icon: 'ri-smartphone-line', title: 'Mobile Optimized', desc: 'All Megaways slots are fully optimized for mobile play with touch-screen controls' }
            ].map((feature, index) => (
              <article key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
                <div className="w-16 h-16 flex items-center justify-center bg-[#00ff88] rounded-xl mb-6">
                  <i className={`${feature.icon} text-3xl text-black`}></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Megaways Slots <span className="text-[#00ff88]">FAQ</span>
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                q: 'What are Megaways slots?',
                a: 'Megaways slots are innovative slot games featuring a variable reel system where each reel displays 2-7 symbols per spin. This creates a different number of ways to win on every spin, with up to 117,649 ways to win. The mechanic was invented by Big Time Gaming and is now licensed to many providers.'
              },
              {
                q: 'How many ways to win can Megaways slots have?',
                a: 'Standard 6-reel Megaways slots offer up to 117,649 ways to win when all reels show 7 symbols. Some enhanced versions with extra reels can offer up to 200,704 ways to win. The number changes with every spin based on how many symbols appear on each reel.'
              },
              {
                q: 'What is the RTP of Megaways slots?',
                a: 'Megaways slots at DD8AU typically have RTPs ranging from 95.77% to 96.55%, with most games averaging around 96%. This is competitive with standard video slots and ensures fair gameplay with good return-to-player percentages over time.'
              },
              {
                q: 'Are Megaways slots better than regular slots?',
                a: 'Megaways slots offer more dynamic gameplay with variable ways to win, cascading reels, and unlimited multipliers during free spins. They provide higher volatility and bigger win potential compared to regular slots, making them ideal for players seeking exciting, high-risk, high-reward gaming experiences.'
              },
              {
                q: 'Can I play Megaways slots on mobile?',
                a: 'Yes! All Megaways slots at DD8AU are fully optimized for mobile devices. You can play on smartphones and tablets with iOS or Android, enjoying the same features and quality as desktop gaming with intuitive touch-screen controls.'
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
            Experience the Megaways Revolution
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join <strong>DD8AU</strong> and play <strong>300+ Megaways slots</strong> with <strong>AUD 38.88 free bonus</strong>
          </p>
          <a 
            href="/"
            className="inline-block px-12 py-5 bg-[#00ff88] text-black text-lg font-bold rounded-full hover:bg-[#00cc6a] transition-all whitespace-nowrap cursor-pointer"
            aria-label="Join DD8AU and play Megaways slots"
          >
            Start Playing Now
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
