import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../home/components/Navbar';
import Footer from '../home/components/Footer';

export default function SlotGamesPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const topSlots = [
    {
      name: 'Mega Moolah',
      provider: 'Microgaming',
      rtp: '88.12%',
      jackpot: 'Progressive',
      image: 'https://readdy.ai/api/search-image?query=mega%20moolah%20slot%20game%20with%20african%20safari%20theme%20featuring%20lions%20elephants%20and%20wild%20animals%20with%20golden%20coins%20and%20progressive%20jackpot%20display%20on%20vibrant%20colorful%20reels%20with%20simple%20clean%20background&width=400&height=300&seq=slot-mega-moolah-001&orientation=landscape'
    },
    {
      name: 'Book of Ra',
      provider: 'Novomatic',
      rtp: '95.10%',
      jackpot: 'Fixed',
      image: 'https://readdy.ai/api/search-image?query=book%20of%20ra%20slot%20game%20with%20ancient%20egyptian%20theme%20featuring%20golden%20book%20pharaoh%20symbols%20hieroglyphics%20and%20mystical%20artifacts%20on%20elegant%20reels%20with%20simple%20temple%20background&width=400&height=300&seq=slot-book-ra-002&orientation=landscape'
    },
    {
      name: 'Starburst',
      provider: 'NetEnt',
      rtp: '96.09%',
      jackpot: 'Fixed',
      image: 'https://readdy.ai/api/search-image?query=starburst%20slot%20game%20with%20colorful%20sparkling%20gems%20diamonds%20rubies%20emeralds%20and%20sapphires%20on%20cosmic%20space%20background%20with%20bright%20neon%20lights%20and%20simple%20clean%20design&width=400&height=300&seq=slot-starburst-003&orientation=landscape'
    },
    {
      name: 'Gonzo Quest',
      provider: 'NetEnt',
      rtp: '95.97%',
      jackpot: 'Fixed',
      image: 'https://readdy.ai/api/search-image?query=gonzo%20quest%20slot%20game%20with%20ancient%20aztec%20mayan%20stone%20blocks%20golden%20masks%20and%20jungle%20temple%20ruins%20featuring%20explorer%20character%20on%20simple%20mystical%20background&width=400&height=300&seq=slot-gonzo-004&orientation=landscape'
    },
    {
      name: 'Wolf Gold',
      provider: 'Pragmatic Play',
      rtp: '96.01%',
      jackpot: 'Progressive',
      image: 'https://readdy.ai/api/search-image?query=wolf%20gold%20slot%20game%20with%20majestic%20wolves%20eagles%20and%20buffalo%20in%20american%20desert%20canyon%20landscape%20with%20golden%20sunset%20and%20native%20american%20symbols%20on%20simple%20natural%20background&width=400&height=300&seq=slot-wolf-gold-005&orientation=landscape'
    },
    {
      name: 'Sweet Bonanza',
      provider: 'Pragmatic Play',
      rtp: '96.51%',
      jackpot: 'Fixed',
      image: 'https://readdy.ai/api/search-image?query=sweet%20bonanza%20slot%20game%20with%20colorful%20candy%20fruits%20lollipops%20watermelons%20grapes%20and%20bananas%20in%20vibrant%20cartoon%20style%20with%20simple%20pastel%20background&width=400&height=300&seq=slot-sweet-bonanza-006&orientation=landscape'
    }
  ];

  const slotCategories = [
    {
      title: 'Classic Slots',
      description: 'Traditional 3-reel slot machines with simple gameplay and nostalgic fruit symbols',
      games: '500+',
      icon: 'ri-medal-line'
    },
    {
      title: 'Video Slots',
      description: 'Modern 5-reel slots with advanced graphics, bonus features, and engaging storylines',
      games: '3000+',
      icon: 'ri-film-line'
    },
    {
      title: 'Progressive Jackpots',
      description: 'Life-changing jackpots that grow with every bet until someone wins the grand prize',
      games: '200+',
      icon: 'ri-money-dollar-circle-line'
    },
    {
      title: 'Megaways Slots',
      description: 'Revolutionary slots with up to 117,649 ways to win on every spin',
      games: '300+',
      icon: 'ri-flashlight-line'
    },
    {
      title: 'Branded Slots',
      description: 'Popular movie, TV show, and music-themed slots with authentic content',
      games: '150+',
      icon: 'ri-star-line'
    },
    {
      title: 'Fruit Machines',
      description: 'UK-style slots with hold and nudge features for strategic gameplay',
      games: '250+',
      icon: 'ri-apple-line'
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
              Premium <span className="text-[#00ff88]">Slot Games</span> at DD8AU
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Discover over <strong>5000+ premium slot games</strong> from top providers at <strong>DD8AU online casino Australia</strong>. Experience high RTP rates, progressive jackpots, and exciting bonus features with <strong>secure gaming</strong> and <strong>instant withdrawals</strong>
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#top-slots" className="px-8 py-4 bg-[#00ff88] text-black font-bold rounded-full hover:bg-[#00cc6a] transition-all whitespace-nowrap cursor-pointer">
                Play Top Slots
              </a>
              <a href="#categories" className="px-8 py-4 bg-white/10 text-white font-bold rounded-full hover:bg-white/20 transition-all backdrop-blur-sm whitespace-nowrap cursor-pointer">
                Browse Categories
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
              <div className="text-4xl font-bold text-black mb-2">5000+</div>
              <div className="text-sm text-black/80 font-semibold">Slot Games</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">96.5%</div>
              <div className="text-sm text-black/80 font-semibold">Average RTP</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">50+</div>
              <div className="text-sm text-black/80 font-semibold">Game Providers</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">24/7</div>
              <div className="text-sm text-black/80 font-semibold">Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* Top Slots Section */}
      <section id="top-slots" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Top Rated <span className="text-[#00ff88]">Slot Games</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Play the most popular <strong>slot games</strong> at <strong>DD8AU</strong> with high RTP rates and massive jackpot opportunities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {topSlots.map((slot, index) => (
              <article key={index} className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
                <div className="relative h-56 w-full overflow-hidden">
                  <img 
                    src={slot.image}
                    alt={`${slot.name} slot game at DD8AU - ${slot.provider} with ${slot.rtp} RTP`}
                    title={`Play ${slot.name} at DD8AU Online Casino Australia`}
                    className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-[#00ff88] text-black text-xs font-bold rounded-full">
                      {slot.jackpot}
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

      {/* Slot Categories Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Slot Game <span className="text-[#00ff88]">Categories</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore different types of <strong>slot games</strong> at <strong>DD8AU</strong> and find your perfect match
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                icon: 'ri-gamepad-line', 
                title: 'Classic Slots', 
                desc: 'Traditional 3-reel slots with simple gameplay and nostalgic fruit symbols',
                games: '500+ Games',
                link: '/slot-games/classic-slots'
              },
              { 
                icon: 'ri-movie-2-line', 
                title: 'Video Slots', 
                desc: 'Modern 5-reel slots with stunning graphics, animations, and bonus features',
                games: '3000+ Games',
                link: '/slot-games/video-slots'
              },
              { 
                icon: 'ri-money-dollar-circle-line', 
                title: 'Progressive Jackpots', 
                desc: 'Life-changing jackpots that grow with every bet until someone wins',
                games: '200+ Games',
                link: '/slot-games/progressive-jackpots'
              },
              { 
                icon: 'ri-stack-line', 
                title: 'Megaways Slots', 
                desc: 'Revolutionary slots with up to 117,649 ways to win on every spin',
                games: '300+ Games',
                link: '/slot-games/megaways-slots'
              },
              { 
                icon: 'ri-star-line', 
                title: 'Branded Slots', 
                desc: 'Official slots featuring your favorite movies, TV shows, and music',
                games: '150+ Games',
                link: '/slot-games/branded-slots'
              },
              { 
                icon: 'ri-apple-line', 
                title: 'Fruit Machines', 
                desc: 'Classic fruit-themed slots with modern features and exciting gameplay',
                games: '400+ Games',
                link: '/slot-games/fruit-machines'
              }
            ].map((category, index) => (
              <article key={index} className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
                <div className="w-16 h-16 flex items-center justify-center bg-[#00ff88] rounded-xl mb-6 group-hover:scale-110 transition-transform">
                  <i className={`${category.icon} text-3xl text-black`}></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{category.title}</h3>
                <div className="text-sm font-semibold text-[#00ff88] mb-3">{category.games}</div>
                <p className="text-gray-600 leading-relaxed mb-6">{category.desc}</p>
                <Link 
                  to={category.link}
                  className="inline-flex items-center gap-2 text-[#00ff88] font-semibold hover:gap-3 transition-all cursor-pointer"
                  aria-label={`Explore ${category.title}`}
                >
                  Explore Now
                  <i className="ri-arrow-right-line text-xl"></i>
                </Link>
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
              How to Play <span className="text-[#00ff88]">Slot Games</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Start playing <strong>slot games at DD8AU</strong> in just a few simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Create Account', desc: 'Sign up at DD8AU and verify your account in minutes', icon: 'ri-user-add-line' },
              { step: '02', title: 'Make Deposit', desc: 'Fund your account with secure payment methods', icon: 'ri-bank-card-line' },
              { step: '03', title: 'Choose Game', desc: 'Browse 5000+ slots and pick your favorite', icon: 'ri-game-line' },
              { step: '04', title: 'Start Playing', desc: 'Set your bet and spin to win big prizes', icon: 'ri-play-circle-line' }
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
                q: 'What are the best slot games at DD8AU?',
                a: 'DD8AU offers top-rated slot games including Mega Moolah, Book of Ra, Starburst, Gonzo Quest, Wolf Gold, and Sweet Bonanza. These games feature high RTP rates, exciting bonus features, and progressive jackpots.'
              },
              {
                q: 'What is RTP in slot games?',
                a: 'RTP (Return to Player) is the percentage of wagered money a slot machine pays back to players over time. DD8AU slot games have an average RTP of 96.5%, which is above industry standards.'
              },
              {
                q: 'Can I play slot games for free at DD8AU?',
                a: 'Yes, DD8AU offers demo versions of most slot games, allowing you to play for free before wagering real money. This helps you understand game mechanics and features.'
              },
              {
                q: 'How do progressive jackpot slots work?',
                a: 'Progressive jackpot slots pool a portion of each bet into a growing jackpot prize. The jackpot continues to increase until a lucky player wins it, often reaching life-changing amounts.'
              },
              {
                q: 'Are DD8AU slot games fair and secure?',
                a: 'Yes, all slot games at DD8AU use certified Random Number Generators (RNG) and are regularly audited for fairness. DD8AU is licensed and regulated to ensure secure and fair gaming.'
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
            Ready to Spin and Win?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join <strong>DD8AU</strong> today and get <strong>AUD 38.88 free</strong> to play premium <strong>slot games</strong>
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
