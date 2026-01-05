import { useState, useEffect } from 'react';
import Navbar from '../../home/components/Navbar';
import Footer from '../../home/components/Footer';

export default function ClassicSlotsPage() {
  const [scrolled, setScrolled] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [showPlayModal, setShowPlayModal] = useState(false);
  const [selectedGame, setSelectedGame] = useState<any>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const classicSlots = [
    {
      name: 'Triple Diamond',
      provider: 'IGT',
      rtp: '95.06%',
      paylines: '9',
      minBet: '0.10',
      maxBet: '45.00',
      image: 'https://readdy.ai/api/search-image?query=triple%20diamond%20classic%20slot%20machine%20with%20red%20white%20and%20blue%20diamonds%20bar%20symbols%20and%20traditional%20fruit%20machine%20design%20on%20simple%20clean%20casino%20background&width=400&height=300&seq=classic-triple-diamond-001&orientation=landscape'
    },
    {
      name: 'Double Diamond',
      provider: 'IGT',
      rtp: '94.93%',
      paylines: '1',
      minBet: '0.10',
      maxBet: '10.00',
      image: 'https://readdy.ai/api/search-image?query=double%20diamond%20retro%20slot%20machine%20with%20sparkling%20diamond%20symbols%20cherries%20and%20classic%20bar%20icons%20on%20vintage%20casino%20background&width=400&height=300&seq=classic-double-diamond-002&orientation=landscape'
    },
    {
      name: 'Blazing 7s',
      provider: 'Bally',
      rtp: '95.17%',
      paylines: '5',
      minBet: '0.25',
      maxBet: '25.00',
      image: 'https://readdy.ai/api/search-image?query=blazing%20sevens%20classic%20slot%20with%20flaming%20lucky%20number%20seven%20symbols%20red%20hot%20fire%20effects%20and%20traditional%20fruit%20machine%20style%20on%20simple%20background&width=400&height=300&seq=classic-blazing-7s-003&orientation=landscape'
    },
    {
      name: 'Lucky 7',
      provider: 'Betsoft',
      rtp: '94.90%',
      paylines: '3',
      minBet: '0.10',
      maxBet: '15.00',
      image: 'https://readdy.ai/api/search-image?query=lucky%20seven%20classic%20slot%20machine%20with%20golden%20lucky%20number%20symbols%20horseshoes%20and%20four%20leaf%20clovers%20on%20traditional%20casino%20background&width=400&height=300&seq=classic-lucky-7-004&orientation=landscape'
    },
    {
      name: 'Fruit Fiesta',
      provider: 'Microgaming',
      rtp: '92.00%',
      paylines: '3',
      minBet: '0.10',
      maxBet: '15.00',
      image: 'https://readdy.ai/api/search-image?query=fruit%20fiesta%20classic%20slot%20with%20colorful%20watermelons%20oranges%20lemons%20cherries%20and%20traditional%20fruit%20symbols%20on%20vintage%20slot%20machine%20background&width=400&height=300&seq=classic-fruit-fiesta-005&orientation=landscape'
    },
    {
      name: 'Break Da Bank',
      provider: 'Microgaming',
      rtp: '95.75%',
      paylines: '5',
      minBet: '0.25',
      maxBet: '25.00',
      image: 'https://readdy.ai/api/search-image?query=break%20da%20bank%20classic%20slot%20with%20gold%20bars%20money%20bags%20dollar%20signs%20and%20bank%20vault%20theme%20on%20traditional%20casino%20background&width=400&height=300&seq=classic-break-bank-006&orientation=landscape'
    }
  ];

  const providers = ['all', 'IGT', 'Microgaming', 'Bally', 'Betsoft'];

  const filteredSlots = classicSlots.filter(slot => {
    const matchesFilter = selectedFilter === 'all' || slot.provider === selectedFilter;
    const matchesSearch = slot.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handlePlayNow = (slot: any) => {
    setSelectedGame(slot);
    setShowPlayModal(true);
  };

  const faqData = [
    {
      q: 'What are classic slot machines?',
      a: 'Classic slots are traditional 3-reel slot machines that feature simple gameplay with nostalgic symbols like fruits, bars, bells, and lucky sevens. They typically have 1-9 paylines and offer straightforward winning combinations without complex bonus features.'
    },
    {
      q: 'How do classic slots differ from video slots?',
      a: 'Classic slots have 3 reels and simpler gameplay, while video slots have 5+ reels with advanced graphics, multiple bonus features, and storylines. Classic slots focus on traditional symbols and straightforward wins, making them ideal for players who prefer simplicity.'
    },
    {
      q: 'What is the RTP of classic slots at DD8AU?',
      a: 'Classic slots at DD8AU have an average RTP of 95%, with some games offering up to 95.75%. This means for every AUD 100 wagered, the game returns AUD 95 to players over time, providing fair and competitive odds.'
    },
    {
      q: 'Can I play classic slots on mobile?',
      a: 'Yes! All classic slots at DD8AU are fully optimized for mobile devices. You can play on smartphones and tablets with iOS or Android, enjoying the same quality and features as desktop gaming with touch-screen controls.'
    },
    {
      q: 'What are the betting limits for classic slots?',
      a: 'Classic slots at DD8AU offer flexible betting options starting from as low as AUD 0.10 per spin up to AUD 100 per spin. This range accommodates both casual players and high rollers, making classic slots accessible to all budgets.'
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
              Classic <span className="text-[#00ff88]">Slot Machines</span> at DD8AU
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Experience the nostalgia of <strong>traditional 3-reel slot machines</strong> at <strong>DD8AU online casino Australia</strong>. Play <strong>classic slots</strong> with simple gameplay, fruit symbols, and authentic casino atmosphere
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#classic-slots" className="px-8 py-4 bg-[#00ff88] text-black font-bold rounded-full hover:bg-[#00cc6a] transition-all whitespace-nowrap cursor-pointer">
                Play Classic Slots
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
              <div className="text-4xl font-bold text-black mb-2">500+</div>
              <div className="text-sm text-black/80 font-semibold">Classic Slots</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">95%</div>
              <div className="text-sm text-black/80 font-semibold">Average RTP</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">3-Reel</div>
              <div className="text-sm text-black/80 font-semibold">Traditional Format</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">Simple</div>
              <div className="text-sm text-black/80 font-semibold">Easy Gameplay</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter and Search Section */}
      <section className="py-8 bg-gray-50 sticky top-0 z-40 shadow-md">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Bar */}
            <div className="relative w-full md:w-96">
              <input
                type="text"
                placeholder="Search classic slots..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-5 py-3 pl-12 bg-white border-2 border-gray-200 rounded-full text-sm focus:outline-none focus:border-[#00ff88] transition-all"
              />
              <i className="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg"></i>
            </div>

            {/* Provider Filter */}
            <div className="flex gap-2 flex-wrap">
              {providers.map((provider) => (
                <button
                  key={provider}
                  onClick={() => setSelectedFilter(provider)}
                  className={`px-5 py-2 rounded-full text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    selectedFilter === provider
                      ? 'bg-[#00ff88] text-black'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {provider === 'all' ? 'All Providers' : provider}
                </button>
              ))}
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-4 text-center text-sm text-gray-600">
            Showing <strong>{filteredSlots.length}</strong> classic slot{filteredSlots.length !== 1 ? 's' : ''}
          </div>
        </div>
      </section>

      {/* Classic Slots Section */}
      <section id="classic-slots" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Popular <span className="text-[#00ff88]">Classic Slots</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Play the best <strong>classic slot machines</strong> at <strong>DD8AU</strong> with traditional symbols and nostalgic gameplay
            </p>
          </div>

          {filteredSlots.length === 0 ? (
            <div className="text-center py-20">
              <i className="ri-search-line text-6xl text-gray-300 mb-4"></i>
              <p className="text-xl text-gray-500">No classic slots found matching your criteria</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedFilter('all');
                }}
                className="mt-6 px-6 py-3 bg-[#00ff88] text-black font-bold rounded-full hover:bg-[#00cc6a] transition-all whitespace-nowrap cursor-pointer"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredSlots.map((slot, index) => (
                <article key={index} className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
                  <div className="relative h-56 w-full overflow-hidden">
                    <img 
                      src={slot.image}
                      alt={`${slot.name} classic slot machine at DD8AU - ${slot.provider} with ${slot.rtp} RTP`}
                      title={`Play ${slot.name} classic slot at DD8AU Online Casino Australia`}
                      className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 bg-[#00ff88] text-black text-xs font-bold rounded-full">
                        {slot.paylines} Lines
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{slot.name}</h3>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm text-gray-600">{slot.provider}</span>
                      <span className="text-sm font-semibold text-[#00ff88]">RTP: {slot.rtp}</span>
                    </div>
                    <div className="flex items-center justify-between mb-4 text-xs text-gray-500">
                      <span>Min: AUD {slot.minBet}</span>
                      <span>Max: AUD {slot.maxBet}</span>
                    </div>
                    <button 
                      onClick={() => handlePlayNow(slot)}
                      className="block w-full text-center px-6 py-3 bg-[#00ff88] text-black font-bold rounded-lg hover:bg-[#00cc6a] transition-all whitespace-nowrap cursor-pointer"
                      aria-label={`Play ${slot.name} now at DD8AU`}
                    >
                      Play Now
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Play <span className="text-[#00ff88]">Classic Slots</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: 'ri-gamepad-line', title: 'Simple Gameplay', desc: 'Easy to understand with straightforward rules - perfect for beginners and nostalgic players' },
              { icon: 'ri-time-line', title: 'Quick Spins', desc: 'Fast-paced action with rapid spin results for instant gratification and excitement' },
              { icon: 'ri-money-dollar-circle-line', title: 'Lower Bets', desc: 'Affordable betting options starting from AUD 0.10 per spin for budget-friendly gaming' },
              { icon: 'ri-trophy-line', title: 'High Payouts', desc: 'Traditional slots offer generous payouts with multipliers up to 1000x your bet' },
              { icon: 'ri-smartphone-line', title: 'Mobile Friendly', desc: 'Play classic slots on any device with optimized mobile gaming experience' },
              { icon: 'ri-heart-line', title: 'Nostalgic Feel', desc: 'Authentic casino atmosphere with classic symbols like fruits, bars, and lucky sevens' }
            ].map((feature, index) => (
              <article key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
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
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Classic Slots <span className="text-[#00ff88]">FAQ</span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqData.map((faq, index) => (
              <article key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-xl overflow-hidden shadow-lg border border-gray-100">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full text-left p-6 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-all"
                >
                  <h4 className="text-lg font-bold text-gray-900 pr-4">{faq.q}</h4>
                  <i className={`ri-arrow-${expandedFaq === index ? 'up' : 'down'}-s-line text-2xl text-[#00ff88] flex-shrink-0`}></i>
                </button>
                {expandedFaq === index && (
                  <div className="px-6 pb-6">
                    <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Start Playing Classic Slots Today
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join <strong>DD8AU</strong> and enjoy <strong>500+ classic slot machines</strong> with <strong>AUD 38.88 free bonus</strong>
          </p>
          <a 
            href="/"
            className="inline-block px-12 py-5 bg-[#00ff88] text-black text-lg font-bold rounded-full hover:bg-[#00cc6a] transition-all whitespace-nowrap cursor-pointer"
            aria-label="Join DD8AU and play classic slots"
          >
            Claim Your Free Bonus
          </a>
        </div>
      </section>

      {/* Play Modal */}
      {showPlayModal && selectedGame && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={() => setShowPlayModal(false)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full p-8 relative" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setShowPlayModal(false)}
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 transition-all cursor-pointer"
            >
              <i className="ri-close-line text-2xl text-gray-700"></i>
            </button>
            
            <div className="text-center">
              <div className="w-20 h-20 flex items-center justify-center bg-[#00ff88] rounded-full mx-auto mb-6">
                <i className="ri-gamepad-line text-4xl text-black"></i>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">{selectedGame.name}</h3>
              <p className="text-gray-600 mb-6">
                Ready to play <strong>{selectedGame.name}</strong> by {selectedGame.provider}?
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-8 text-left bg-gray-50 rounded-xl p-6">
                <div>
                  <div className="text-sm text-gray-500 mb-1">RTP</div>
                  <div className="text-lg font-bold text-gray-900">{selectedGame.rtp}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-1">Paylines</div>
                  <div className="text-lg font-bold text-gray-900">{selectedGame.paylines}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-1">Min Bet</div>
                  <div className="text-lg font-bold text-gray-900">AUD {selectedGame.minBet}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-1">Max Bet</div>
                  <div className="text-lg font-bold text-gray-900">AUD {selectedGame.maxBet}</div>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setShowPlayModal(false)}
                  className="flex-1 px-6 py-4 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-all whitespace-nowrap cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setShowPlayModal(false);
                    alert(`Launching ${selectedGame.name}... Please sign in to play!`);
                  }}
                  className="flex-1 px-6 py-4 bg-[#00ff88] text-black font-bold rounded-xl hover:bg-[#00cc6a] transition-all whitespace-nowrap cursor-pointer"
                >
                  Play Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
