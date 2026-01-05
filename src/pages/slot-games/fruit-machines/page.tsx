import { useState, useEffect } from 'react';
import Navbar from '../../home/components/Navbar';
import Footer from '../../home/components/Footer';

export default function FruitMachinesPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fruitMachines = [
    {
      name: 'Fruit Shop',
      provider: 'NetEnt',
      rtp: '96.71%',
      features: 'Free Spins, Multipliers',
      image: 'https://readdy.ai/api/search-image?query=fruit%20shop%20slot%20machine%20with%20colorful%20fresh%20fruits%20strawberries%20oranges%20lemons%20watermelons%20cherries%20and%20vibrant%20market%20stall%20theme%20on%20bright%20cheerful%20background&width=400&height=300&seq=fruit-fruit-shop-001&orientation=landscape'
    },
    {
      name: 'Fruit Spin',
      provider: 'NetEnt',
      rtp: '96.84%',
      features: 'Lucky Wheels, Free Spins',
      image: 'https://readdy.ai/api/search-image?query=fruit%20spin%20slot%20with%20spinning%20lucky%20wheel%20tropical%20fruits%20coconuts%20pineapples%20kiwis%20and%20exotic%20fruit%20paradise%20theme%20on%20colorful%20background&width=400&height=300&seq=fruit-fruit-spin-002&orientation=landscape'
    },
    {
      name: 'Jammin Jars',
      provider: 'Push Gaming',
      rtp: '96.83%',
      features: 'Cascading, Rainbow Feature',
      image: 'https://readdy.ai/api/search-image?query=jammin%20jars%20slot%20with%20cute%20fruit%20jam%20jars%20strawberry%20raspberry%20blueberry%20preserves%20dancing%20fruits%20and%20disco%20party%20theme%20on%20funky%20background&width=400&height=300&seq=fruit-jammin-jars-003&orientation=landscape'
    },
    {
      name: 'Fruit Party',
      provider: 'Pragmatic Play',
      rtp: '96.50%',
      features: 'Multipliers, Free Spins',
      image: 'https://readdy.ai/api/search-image?query=fruit%20party%20slot%20with%20celebration%20party%20fruits%20confetti%20balloons%20festive%20atmosphere%20and%20joyful%20fruit%20characters%20on%20vibrant%20party%20background&width=400&height=300&seq=fruit-fruit-party-004&orientation=landscape'
    },
    {
      name: 'Fruit Warp',
      provider: 'Thunderkick',
      rtp: '97.00%',
      features: 'Portal Respins, Multipliers',
      image: 'https://readdy.ai/api/search-image?query=fruit%20warp%20slot%20with%20futuristic%20space%20portal%20floating%20fruits%20in%20zero%20gravity%20cosmic%20warp%20tunnel%20and%20sci-fi%20fruit%20theme%20on%20space%20background&width=400&height=300&seq=fruit-fruit-warp-005&orientation=landscape'
    },
    {
      name: 'Fruit Zen',
      provider: 'Betsoft',
      rtp: '95.96%',
      features: 'Expanding Wilds, Respins',
      image: 'https://readdy.ai/api/search-image?query=fruit%20zen%20slot%20with%20peaceful%20meditation%20garden%20tranquil%20water%20reflections%20zen%20stones%20bamboo%20and%20serene%20fruit%20symbols%20on%20calming%20background&width=400&height=300&seq=fruit-fruit-zen-006&orientation=landscape'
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
              <span className="text-[#00ff88]">Fruit Machine</span> Slots at DD8AU
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Enjoy classic <strong>fruit machine slots</strong> with modern features at <strong>DD8AU online casino Australia</strong>. Play <strong>fruit-themed slot games</strong> with cherries, lemons, watermelons, and lucky sevens
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#fruit-machines" className="px-8 py-4 bg-[#00ff88] text-black font-bold rounded-full hover:bg-[#00cc6a] transition-all whitespace-nowrap cursor-pointer">
                Play Fruit Machines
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
              <div className="text-4xl font-bold text-black mb-2">400+</div>
              <div className="text-sm text-black/80 font-semibold">Fruit Machines</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">96%+</div>
              <div className="text-sm text-black/80 font-semibold">Average RTP</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">Classic</div>
              <div className="text-sm text-black/80 font-semibold">Fruit Symbols</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">Modern</div>
              <div className="text-sm text-black/80 font-semibold">Features</div>
            </div>
          </div>
        </div>
      </section>

      {/* Fruit Machines Section */}
      <section id="fruit-machines" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Top <span className="text-[#00ff88]">Fruit Machines</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Play the best <strong>fruit machine slots</strong> at <strong>DD8AU</strong> with classic symbols and exciting features
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {fruitMachines.map((slot, index) => (
              <article key={index} className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
                <div className="relative h-56 w-full overflow-hidden">
                  <img 
                    src={slot.image}
                    alt={`${slot.name} fruit machine slot at DD8AU - ${slot.provider} with ${slot.rtp} RTP`}
                    title={`Play ${slot.name} fruit machine at DD8AU Online Casino Australia`}
                    className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-[#00ff88] text-black text-xs font-bold rounded-full">
                      {slot.features}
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

      {/* Fruit Symbols Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Classic <span className="text-[#00ff88]">Fruit Symbols</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the iconic symbols that make <strong>fruit machines</strong> timeless casino favorites
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              { emoji: '🍒', name: 'Cherries', desc: 'Classic low-paying symbol, often pays with just 2 symbols' },
              { emoji: '🍋', name: 'Lemons', desc: 'Traditional fruit symbol with medium payouts' },
              { emoji: '🍊', name: 'Oranges', desc: 'Bright citrus symbol offering decent wins' },
              { emoji: '🍇', name: 'Grapes', desc: 'Purple fruit symbol with medium-high payouts' },
              { emoji: '🍉', name: 'Watermelon', desc: 'High-paying fruit symbol in most games' },
              { emoji: '🍓', name: 'Strawberry', desc: 'Sweet symbol with attractive payouts' },
              { emoji: '7️⃣', name: 'Lucky Seven', desc: 'Highest paying symbol in classic fruit machines' },
              { emoji: '⭐', name: 'Star/BAR', desc: 'Special symbols offering bonus features' }
            ].map((symbol, index) => (
              <article key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 text-center">
                <div className="text-6xl mb-4">{symbol.emoji}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{symbol.name}</h3>
                <p className="text-sm text-gray-600">{symbol.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Modern <span className="text-[#00ff88]">Fruit Machine</span> Features
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: 'ri-refresh-line', title: 'Cascading Reels', desc: 'Winning symbols disappear and new fruits drop down for consecutive wins on a single spin' },
              { icon: 'ri-gift-line', title: 'Free Spins', desc: 'Trigger free spin rounds with scatter symbols for bonus games without using your balance' },
              { icon: 'ri-percent-line', title: 'Win Multipliers', desc: 'Multiply your wins by 2x, 3x, or even higher during special bonus features' },
              { icon: 'ri-star-line', title: 'Wild Symbols', desc: 'Wild fruits substitute for other symbols to create more winning combinations' },
              { icon: 'ri-flashlight-line', title: 'Expanding Wilds', desc: 'Wild symbols expand to cover entire reels, dramatically increasing win potential' },
              { icon: 'ri-trophy-line', title: 'Bonus Games', desc: 'Interactive pick-and-win games and wheel spins for extra prizes and entertainment' }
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
              Fruit Machines <span className="text-[#00ff88]">FAQ</span>
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                q: 'What are fruit machine slots?',
                a: 'Fruit machine slots are casino games featuring traditional fruit symbols like cherries, lemons, oranges, watermelons, and lucky sevens. Originally mechanical machines in British pubs, modern fruit machines combine classic symbols with advanced features like free spins, multipliers, and bonus games.'
              },
              {
                q: 'Why are they called fruit machines?',
                a: 'They are called fruit machines because early slot machines used fruit symbols (cherries, lemons, oranges) to represent different prizes. This originated in the early 1900s when some machines dispensed fruit-flavored gum as prizes, with the symbols representing the gum flavors.'
              },
              {
                q: 'Are fruit machines the same as classic slots?',
                a: 'Fruit machines are a type of classic slot, but not all classic slots are fruit machines. Fruit machines specifically feature fruit symbols and often include British-style features like nudges and holds. Classic slots is a broader category that includes any traditional 3-reel slot machine.'
              },
              {
                q: 'What is the RTP of fruit machines at DD8AU?',
                a: 'Fruit machines at DD8AU have RTPs ranging from 95.96% to 97.00%, with most games averaging around 96.5%. This is competitive with other slot types and ensures fair gameplay with good return-to-player percentages over time.'
              },
              {
                q: 'Can I win real money on fruit machines?',
                a: 'Yes! Fruit machines at DD8AU offer real money prizes with various betting options from AUD 0.20 to AUD 100 per spin. With features like multipliers and free spins, you can win substantial amounts, with some games offering wins up to 5,000x your bet.'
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
            Spin the Fruits Today
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join <strong>DD8AU</strong> and play <strong>400+ fruit machines</strong> with <strong>AUD 38.88 free bonus</strong>
          </p>
          <a 
            href="/"
            className="inline-block px-12 py-5 bg-[#00ff88] text-black text-lg font-bold rounded-full hover:bg-[#00cc6a] transition-all whitespace-nowrap cursor-pointer"
            aria-label="Join DD8AU and play fruit machines"
          >
            Claim Your Free Bonus
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
