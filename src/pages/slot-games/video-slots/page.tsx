import { useState, useEffect } from 'react';
import Navbar from '../../home/components/Navbar';
import Footer from '../../home/components/Footer';

export default function VideoSlotsPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const videoSlots = [
    {
      name: 'Gonzo Quest',
      provider: 'NetEnt',
      rtp: '95.97%',
      features: 'Avalanche, Free Falls',
      image: 'https://readdy.ai/api/search-image?query=gonzo%20quest%20video%20slot%20game%20with%203d%20animated%20explorer%20character%20ancient%20aztec%20temple%20golden%20masks%20cascading%20reels%20and%20jungle%20adventure%20theme%20on%20cinematic%20background&width=400&height=300&seq=video-gonzo-quest-001&orientation=landscape'
    },
    {
      name: 'Book of Dead',
      provider: 'Play n GO',
      rtp: '96.21%',
      features: 'Free Spins, Expanding Symbols',
      image: 'https://readdy.ai/api/search-image?query=book%20of%20dead%20video%20slot%20with%20ancient%20egyptian%20explorer%20golden%20book%20of%20ra%20pharaoh%20treasures%20and%20mystical%20hieroglyphics%20on%20dramatic%20temple%20background&width=400&height=300&seq=video-book-dead-002&orientation=landscape'
    },
    {
      name: 'Immortal Romance',
      provider: 'Microgaming',
      rtp: '96.86%',
      features: 'Wild Desire, Chamber of Spins',
      image: 'https://readdy.ai/api/search-image?query=immortal%20romance%20video%20slot%20with%20gothic%20vampire%20characters%20dark%20castle%20mysterious%20love%20story%20and%20supernatural%20elements%20on%20moody%20atmospheric%20background&width=400&height=300&seq=video-immortal-romance-003&orientation=landscape'
    },
    {
      name: 'Thunderstruck II',
      provider: 'Microgaming',
      rtp: '96.65%',
      features: 'Great Hall of Spins, Wildstorm',
      image: 'https://readdy.ai/api/search-image?query=thunderstruck%202%20video%20slot%20with%20norse%20mythology%20thor%20hammer%20lightning%20bolts%20viking%20gods%20and%20epic%20battle%20scenes%20on%20dramatic%20stormy%20background&width=400&height=300&seq=video-thunderstruck-004&orientation=landscape'
    },
    {
      name: 'Dead or Alive 2',
      provider: 'NetEnt',
      rtp: '96.80%',
      features: 'Sticky Wilds, Free Spins',
      image: 'https://readdy.ai/api/search-image?query=dead%20or%20alive%202%20western%20cowboy%20video%20slot%20with%20wild%20west%20outlaws%20sheriff%20badges%20revolvers%20and%20desert%20canyon%20landscape%20on%20authentic%20frontier%20background&width=400&height=300&seq=video-dead-alive-005&orientation=landscape'
    },
    {
      name: 'Reactoonz',
      provider: 'Play n GO',
      rtp: '96.51%',
      features: 'Cascading, Quantum Features',
      image: 'https://readdy.ai/api/search-image?query=reactoonz%20video%20slot%20with%20colorful%20cute%20alien%20creatures%20glowing%20energy%20orbs%20cascading%20grid%20gameplay%20and%20vibrant%20space%20theme%20on%20cosmic%20background&width=400&height=300&seq=video-reactoonz-006&orientation=landscape'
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
              Modern <span className="text-[#00ff88]">Video Slots</span> at DD8AU
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Play <strong>3000+ video slots</strong> with stunning graphics, engaging storylines, and exciting bonus features at <strong>DD8AU online casino Australia</strong>. Experience the latest <strong>5-reel video slot games</strong> from top providers
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#video-slots" className="px-8 py-4 bg-[#00ff88] text-black font-bold rounded-full hover:bg-[#00cc6a] transition-all whitespace-nowrap cursor-pointer">
                Play Video Slots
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
              <div className="text-4xl font-bold text-black mb-2">3000+</div>
              <div className="text-sm text-black/80 font-semibold">Video Slots</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">96.5%</div>
              <div className="text-sm text-black/80 font-semibold">Average RTP</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">5-Reel</div>
              <div className="text-sm text-black/80 font-semibold">Modern Format</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">HD</div>
              <div className="text-sm text-black/80 font-semibold">Graphics</div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Slots Section */}
      <section id="video-slots" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Top <span className="text-[#00ff88]">Video Slots</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the most popular <strong>video slot games</strong> at <strong>DD8AU</strong> with immersive themes and bonus features
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videoSlots.map((slot, index) => (
              <article key={index} className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
                <div className="relative h-56 w-full overflow-hidden">
                  <img 
                    src={slot.image}
                    alt={`${slot.name} video slot at DD8AU - ${slot.provider} with ${slot.rtp} RTP`}
                    title={`Play ${slot.name} video slot at DD8AU Online Casino Australia`}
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

      {/* Features Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Video Slots <span className="text-[#00ff88]">Features</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: 'ri-movie-2-line', title: 'Cinematic Graphics', desc: 'Stunning HD visuals with 3D animations and immersive sound effects for movie-quality gaming' },
              { icon: 'ri-gift-line', title: 'Bonus Features', desc: 'Free spins, multipliers, pick-and-win games, and interactive bonus rounds for bigger wins' },
              { icon: 'ri-book-open-line', title: 'Engaging Stories', desc: 'Rich narratives and themed adventures from ancient Egypt to outer space exploration' },
              { icon: 'ri-stack-line', title: 'Multiple Paylines', desc: 'Up to 243 ways to win with expanding reels and cascading symbols for more winning chances' },
              { icon: 'ri-trophy-line', title: 'Wild Symbols', desc: 'Expanding wilds, sticky wilds, and walking wilds that substitute for other symbols' },
              { icon: 'ri-rocket-line', title: 'Progressive Features', desc: 'Level-up systems and unlockable content that rewards continued play with enhanced features' }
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
              Video Slots <span className="text-[#00ff88]">FAQ</span>
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                q: 'What are video slots?',
                a: 'Video slots are modern 5-reel slot machines featuring advanced graphics, animations, and multiple bonus features. Unlike classic slots, video slots offer immersive storylines, cinematic visuals, and interactive gameplay with free spins, multipliers, and special symbols.'
              },
              {
                q: 'How many paylines do video slots have?',
                a: 'Video slots at DD8AU typically have 20 to 243 paylines, with some games offering up to 1024 ways to win. More paylines mean more opportunities to create winning combinations on each spin, increasing your chances of hitting big wins.'
              },
              {
                q: 'What bonus features are in video slots?',
                a: 'Video slots include various bonus features such as free spins, multipliers, wild symbols, scatter symbols, pick-and-win games, cascading reels, expanding symbols, and interactive bonus rounds. These features enhance gameplay and increase winning potential.'
              },
              {
                q: 'Are video slots better than classic slots?',
                a: 'Video slots offer more entertainment value with advanced graphics, storylines, and bonus features, while classic slots provide simpler, faster gameplay. Video slots are ideal for players who enjoy immersive experiences, while classic slots suit those preferring traditional gaming.'
              },
              {
                q: 'Can I win real money on video slots?',
                a: 'Yes! Video slots at DD8AU offer real money prizes with RTPs averaging 96.5%. With bonus features like free spins and multipliers, video slots can deliver substantial payouts, including wins up to 10,000x your bet on some games.'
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
            Experience Next-Gen Video Slots
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join <strong>DD8AU</strong> and play <strong>3000+ video slots</strong> with <strong>AUD 38.88 free bonus</strong>
          </p>
          <a 
            href="/"
            className="inline-block px-12 py-5 bg-[#00ff88] text-black text-lg font-bold rounded-full hover:bg-[#00cc6a] transition-all whitespace-nowrap cursor-pointer"
            aria-label="Join DD8AU and play video slots"
          >
            Claim Your Free Bonus
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
