import { useState, useEffect } from 'react';
import Navbar from '../../home/components/Navbar';
import Footer from '../../home/components/Footer';

export default function BrandedSlotsPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const brandedSlots = [
    {
      name: 'Game of Thrones',
      provider: 'Microgaming',
      brand: 'HBO Series',
      rtp: '95.00%',
      image: 'https://readdy.ai/api/search-image?query=game%20of%20thrones%20slot%20machine%20with%20iron%20throne%20medieval%20castles%20dragons%20swords%20and%20epic%20fantasy%20battle%20scenes%20on%20dramatic%20westeros%20landscape%20background&width=400&height=300&seq=branded-game-thrones-001&orientation=landscape'
    },
    {
      name: 'Jurassic Park',
      provider: 'Microgaming',
      brand: 'Universal Pictures',
      rtp: '96.67%',
      image: 'https://readdy.ai/api/search-image?query=jurassic%20park%20slot%20with%20realistic%20dinosaurs%20t-rex%20velociraptors%20prehistoric%20jungle%20and%20iconic%20movie%20logo%20on%20thrilling%20adventure%20background&width=400&height=300&seq=branded-jurassic-park-002&orientation=landscape'
    },
    {
      name: 'Narcos',
      provider: 'NetEnt',
      brand: 'Netflix Series',
      rtp: '96.23%',
      image: 'https://readdy.ai/api/search-image?query=narcos%20slot%20with%20pablo%20escobar%20colombian%20cartel%20money%20stacks%20weapons%20and%201980s%20crime%20drama%20atmosphere%20on%20gritty%20urban%20background&width=400&height=300&seq=branded-narcos-003&orientation=landscape'
    },
    {
      name: 'Planet of the Apes',
      provider: 'NetEnt',
      brand: '20th Century Fox',
      rtp: '96.33%',
      image: 'https://readdy.ai/api/search-image?query=planet%20of%20the%20apes%20slot%20with%20intelligent%20apes%20post-apocalyptic%20city%20ruins%20dual%20reels%20and%20sci-fi%20movie%20scenes%20on%20dramatic%20background&width=400&height=300&seq=branded-planet-apes-004&orientation=landscape'
    },
    {
      name: 'Vikings',
      provider: 'NetEnt',
      brand: 'History Channel',
      rtp: '96.05%',
      image: 'https://readdy.ai/api/search-image?query=vikings%20slot%20with%20ragnar%20lothbrok%20norse%20warriors%20longships%20medieval%20battles%20and%20scandinavian%20mythology%20on%20epic%20historical%20background&width=400&height=300&seq=branded-vikings-005&orientation=landscape'
    },
    {
      name: 'Guns N Roses',
      provider: 'NetEnt',
      brand: 'Rock Band',
      rtp: '96.98%',
      image: 'https://readdy.ai/api/search-image?query=guns%20n%20roses%20slot%20with%20rock%20band%20members%20electric%20guitars%20concert%20stage%20amplifiers%20and%20legendary%20music%20symbols%20on%20energetic%20performance%20background&width=400&height=300&seq=branded-guns-roses-006&orientation=landscape'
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
              <span className="text-[#00ff88]">Branded Slots</span> at DD8AU
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Play <strong>official branded slot games</strong> featuring your favorite movies, TV shows, and music at <strong>DD8AU online casino Australia</strong>. Experience <strong>licensed branded slots</strong> with authentic content and exciting gameplay
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#branded-slots" className="px-8 py-4 bg-[#00ff88] text-black font-bold rounded-full hover:bg-[#00cc6a] transition-all whitespace-nowrap cursor-pointer">
                Play Branded Slots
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
              <div className="text-4xl font-bold text-black mb-2">150+</div>
              <div className="text-sm text-black/80 font-semibold">Branded Slots</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">Official</div>
              <div className="text-sm text-black/80 font-semibold">Licensed Content</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">96%+</div>
              <div className="text-sm text-black/80 font-semibold">Average RTP</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">HD</div>
              <div className="text-sm text-black/80 font-semibold">Movie Quality</div>
            </div>
          </div>
        </div>
      </section>

      {/* Branded Slots Section */}
      <section id="branded-slots" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Popular <span className="text-[#00ff88]">Branded Slots</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Play <strong>official licensed slot games</strong> at <strong>DD8AU</strong> featuring iconic brands and entertainment franchises
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {brandedSlots.map((slot, index) => (
              <article key={index} className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
                <div className="relative h-56 w-full overflow-hidden">
                  <img 
                    src={slot.image}
                    alt={`${slot.name} branded slot at DD8AU - ${slot.provider} official ${slot.brand} game`}
                    title={`Play ${slot.name} branded slot at DD8AU Online Casino Australia`}
                    className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-[#00ff88] text-black text-xs font-bold rounded-full">
                      Official
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{slot.name}</h3>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">{slot.provider}</span>
                    <span className="text-sm font-semibold text-[#00ff88]">RTP: {slot.rtp}</span>
                  </div>
                  <div className="mb-4">
                    <span className="text-xs text-gray-500">{slot.brand}</span>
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

      {/* Categories Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Branded Slots <span className="text-[#00ff88]">Categories</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: 'ri-movie-2-line', title: 'Movie Slots', desc: 'Play slots based on blockbuster films like Jurassic Park, Terminator, and The Dark Knight', count: '50+' },
              { icon: 'ri-tv-line', title: 'TV Show Slots', desc: 'Enjoy slots featuring popular series like Game of Thrones, Vikings, and Narcos', count: '40+' },
              { icon: 'ri-music-line', title: 'Music Slots', desc: 'Rock out with slots featuring legendary bands like Guns N Roses, Motorhead, and Jimi Hendrix', count: '30+' },
              { icon: 'ri-gamepad-line', title: 'Game Slots', desc: 'Experience slots based on video games like Street Fighter, Tomb Raider, and Hitman', count: '30+' }
            ].map((category, index) => (
              <article key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 text-center">
                <div className="w-20 h-20 flex items-center justify-center bg-[#00ff88] rounded-full mb-6 mx-auto">
                  <i className={`${category.icon} text-4xl text-black`}></i>
                </div>
                <div className="text-3xl font-bold text-[#00ff88] mb-2">{category.count}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{category.title}</h3>
                <p className="text-gray-600 leading-relaxed">{category.desc}</p>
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
              Why Play <span className="text-[#00ff88]">Branded Slots</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: 'ri-shield-check-line', title: 'Official Licenses', desc: 'All branded slots feature officially licensed content with authentic characters, music, and video clips' },
              { icon: 'ri-film-line', title: 'Cinematic Quality', desc: 'Experience movie-quality graphics, animations, and soundtracks directly from the original productions' },
              { icon: 'ri-heart-line', title: 'Familiar Characters', desc: 'Play with your favorite characters and relive iconic moments from beloved movies and TV shows' },
              { icon: 'ri-music-2-line', title: 'Original Soundtracks', desc: 'Enjoy authentic music and sound effects from the original movies, shows, and albums' },
              { icon: 'ri-gift-line', title: 'Unique Features', desc: 'Branded slots offer exclusive bonus features themed around the original content and storylines' },
              { icon: 'ri-trophy-line', title: 'Big Win Potential', desc: 'Many branded slots offer progressive jackpots and high-paying bonus rounds for massive wins' }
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
              Branded Slots <span className="text-[#00ff88]">FAQ</span>
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                q: 'What are branded slots?',
                a: 'Branded slots are officially licensed slot games based on popular movies, TV shows, music bands, or video games. They feature authentic content including characters, music, video clips, and storylines from the original source material, providing an immersive entertainment experience.'
              },
              {
                q: 'Are branded slots legal and official?',
                a: 'Yes! All branded slots at DD8AU are officially licensed by the copyright holders. Game developers pay licensing fees to use the intellectual property, ensuring all content is legal, authentic, and approved by the original creators or rights holders.'
              },
              {
                q: 'Do branded slots have better graphics?',
                a: 'Generally yes. Branded slots often feature higher production values with cinematic-quality graphics, animations, and soundtracks taken directly from the original movies, TV shows, or music. This makes them more visually impressive than many standard slot games.'
              },
              {
                q: 'Are branded slots more expensive to play?',
                a: 'Not necessarily. Branded slots at DD8AU offer the same betting range as regular slots, typically from AUD 0.20 to AUD 100 per spin. The licensing costs are covered by the game developers, not passed on to players through higher minimum bets.'
              },
              {
                q: 'Which branded slots are most popular at DD8AU?',
                a: 'The most popular branded slots at DD8AU include Game of Thrones, Jurassic Park, Narcos, Vikings, and Guns N Roses. These games combine beloved franchises with exciting gameplay features and high RTPs, making them favorites among players.'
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
            Play Your Favorite Brands Today
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join <strong>DD8AU</strong> and play <strong>150+ branded slots</strong> with <strong>AUD 38.88 free bonus</strong>
          </p>
          <a 
            href="/"
            className="inline-block px-12 py-5 bg-[#00ff88] text-black text-lg font-bold rounded-full hover:bg-[#00cc6a] transition-all whitespace-nowrap cursor-pointer"
            aria-label="Join DD8AU and play branded slots"
          >
            Claim Your Free Bonus
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
