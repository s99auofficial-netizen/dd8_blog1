import { useState, useEffect } from 'react';
import Navbar from '../../home/components/Navbar';
import Footer from '../../home/components/Footer';

export default function ProgressiveJackpotsPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const progressiveSlots = [
    {
      name: 'Mega Moolah',
      provider: 'Microgaming',
      jackpot: 'AUD 15.2M',
      rtp: '88.12%',
      image: 'https://readdy.ai/api/search-image?query=mega%20moolah%20progressive%20jackpot%20slot%20with%20african%20safari%20lions%20elephants%20giraffes%20golden%20coins%20and%20massive%20jackpot%20counter%20on%20vibrant%20savanna%20background&width=400&height=300&seq=progressive-mega-moolah-001&orientation=landscape'
    },
    {
      name: 'Mega Fortune',
      provider: 'NetEnt',
      jackpot: 'AUD 8.5M',
      rtp: '96.00%',
      image: 'https://readdy.ai/api/search-image?query=mega%20fortune%20progressive%20slot%20with%20luxury%20yachts%20champagne%20diamonds%20expensive%20cars%20and%20wealth%20symbols%20on%20glamorous%20millionaire%20lifestyle%20background&width=400&height=300&seq=progressive-mega-fortune-002&orientation=landscape'
    },
    {
      name: 'Hall of Gods',
      provider: 'NetEnt',
      jackpot: 'AUD 5.8M',
      rtp: '95.50%',
      image: 'https://readdy.ai/api/search-image?query=hall%20of%20gods%20progressive%20jackpot%20slot%20with%20norse%20mythology%20viking%20warriors%20thor%20odin%20and%20golden%20treasures%20on%20epic%20valhalla%20background&width=400&height=300&seq=progressive-hall-gods-003&orientation=landscape'
    },
    {
      name: 'Arabian Nights',
      provider: 'NetEnt',
      jackpot: 'AUD 3.2M',
      rtp: '95.60%',
      image: 'https://readdy.ai/api/search-image?query=arabian%20nights%20progressive%20slot%20with%20magic%20carpet%20genie%20lamp%20aladdin%20palace%20golden%20treasures%20and%20mystical%20middle%20eastern%20theme%20on%20exotic%20background&width=400&height=300&seq=progressive-arabian-nights-004&orientation=landscape'
    },
    {
      name: 'Divine Fortune',
      provider: 'NetEnt',
      jackpot: 'AUD 2.1M',
      rtp: '96.59%',
      image: 'https://readdy.ai/api/search-image?query=divine%20fortune%20progressive%20slot%20with%20ancient%20greek%20mythology%20pegasus%20medusa%20golden%20coins%20and%20classical%20temple%20architecture%20on%20mythological%20background&width=400&height=300&seq=progressive-divine-fortune-005&orientation=landscape'
    },
    {
      name: 'Jackpot Giant',
      provider: 'Playtech',
      jackpot: 'AUD 4.7M',
      rtp: '94.22%',
      image: 'https://readdy.ai/api/search-image?query=jackpot%20giant%20progressive%20slot%20with%20massive%20volcano%20erupting%20giant%20footprints%20prehistoric%20landscape%20and%20enormous%20jackpot%20symbols%20on%20dramatic%20background&width=400&height=300&seq=progressive-jackpot-giant-006&orientation=landscape'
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
              <span className="text-[#00ff88]">Progressive Jackpot</span> Slots at DD8AU
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Win life-changing prizes with <strong>progressive jackpot slots</strong> at <strong>DD8AU online casino Australia</strong>. Play for <strong>multi-million dollar jackpots</strong> that grow with every spin until someone wins
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#progressive-slots" className="px-8 py-4 bg-[#00ff88] text-black font-bold rounded-full hover:bg-[#00cc6a] transition-all whitespace-nowrap cursor-pointer">
                Play for Jackpots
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
              <div className="text-4xl font-bold text-black mb-2">AUD 50M+</div>
              <div className="text-sm text-black/80 font-semibold">Total Jackpots</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">200+</div>
              <div className="text-sm text-black/80 font-semibold">Jackpot Games</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">24/7</div>
              <div className="text-sm text-black/80 font-semibold">Growing Prizes</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-black mb-2">Instant</div>
              <div className="text-sm text-black/80 font-semibold">Payouts</div>
            </div>
          </div>
        </div>
      </section>

      {/* Progressive Slots Section */}
      <section id="progressive-slots" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Biggest <span className="text-[#00ff88]">Progressive Jackpots</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Chase <strong>multi-million dollar jackpots</strong> at <strong>DD8AU</strong> with the world's most popular progressive slots
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {progressiveSlots.map((slot, index) => (
              <article key={index} className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
                <div className="relative h-56 w-full overflow-hidden">
                  <img 
                    src={slot.image}
                    alt={`${slot.name} progressive jackpot slot at DD8AU - ${slot.provider} with ${slot.jackpot} jackpot`}
                    title={`Play ${slot.name} progressive jackpot slot at DD8AU Online Casino Australia`}
                    className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-[#00ff88] text-black text-xs font-bold rounded-full animate-pulse">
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

      {/* How It Works Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              How <span className="text-[#00ff88]">Progressive Jackpots</span> Work
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                step: '1', 
                icon: 'ri-play-circle-line', 
                title: 'Place Your Bet', 
                desc: 'Start playing any progressive jackpot slot with your chosen bet amount from AUD 0.20 to AUD 100 per spin' 
              },
              { 
                step: '2', 
                icon: 'ri-arrow-up-circle-line', 
                title: 'Jackpot Grows', 
                desc: 'A small percentage of every bet contributes to the progressive jackpot pool, making it grow continuously' 
              },
              { 
                step: '3', 
                icon: 'ri-trophy-line', 
                title: 'Trigger Jackpot', 
                desc: 'Win the jackpot by landing specific symbol combinations or triggering the bonus jackpot game feature' 
              },
              { 
                step: '4', 
                icon: 'ri-money-dollar-circle-line', 
                title: 'Instant Payout', 
                desc: 'Receive your life-changing jackpot win instantly credited to your DD8AU account with fast withdrawal' 
              }
            ].map((item, index) => (
              <article key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 text-center">
                <div className="w-20 h-20 flex items-center justify-center bg-[#00ff88] rounded-full mb-6 mx-auto relative">
                  <i className={`${item.icon} text-4xl text-black`}></i>
                  <div className="absolute -top-2 -right-2 w-10 h-10 bg-black text-[#00ff88] rounded-full flex items-center justify-center font-bold text-lg">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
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
              Why Play <span className="text-[#00ff88]">Progressive Jackpots</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: 'ri-money-dollar-box-line', title: 'Life-Changing Wins', desc: 'Win millions of dollars with a single spin - progressive jackpots have created countless millionaires worldwide' },
              { icon: 'ri-line-chart-line', title: 'Ever-Growing Prizes', desc: 'Jackpots increase continuously with every bet placed across the network until someone wins the grand prize' },
              { icon: 'ri-global-line', title: 'Network Jackpots', desc: 'Connected across multiple casinos worldwide, allowing jackpots to reach astronomical amounts faster' },
              { icon: 'ri-vip-crown-line', title: 'Multiple Tiers', desc: 'Many games offer mini, minor, major, and mega jackpots, giving you multiple chances to win big' },
              { icon: 'ri-shield-check-line', title: 'Fair & Verified', desc: 'All progressive jackpots are independently audited and verified for fairness and random outcomes' },
              { icon: 'ri-flashlight-line', title: 'Instant Triggers', desc: 'Jackpots can be triggered randomly or through bonus features, adding excitement to every spin' }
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
              Progressive Jackpots <span className="text-[#00ff88]">FAQ</span>
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                q: 'What is a progressive jackpot slot?',
                a: 'A progressive jackpot slot is a game where the jackpot prize increases with every bet placed by players across a network of casinos. A small percentage of each wager contributes to the jackpot pool, which continues growing until one lucky player wins the entire amount.'
              },
              {
                q: 'How do I win a progressive jackpot?',
                a: 'Progressive jackpots can be won in different ways depending on the game. Some require landing specific symbol combinations on a payline, while others trigger randomly or through bonus games. Each game has unique jackpot trigger conditions explained in its paytable.'
              },
              {
                q: 'What is the biggest progressive jackpot at DD8AU?',
                a: 'The biggest progressive jackpot at DD8AU is currently Mega Moolah at AUD 15.2 million. This legendary slot has paid out over AUD 1 billion in jackpots since its launch and holds the world record for the largest online slot jackpot win.'
              },
              {
                q: 'Do I need to bet maximum to win the jackpot?',
                a: 'Not always. While some older progressive slots require maximum bets to qualify for the jackpot, most modern progressive slots at DD8AU allow you to win the jackpot regardless of bet size. However, higher bets may increase your chances of triggering the jackpot feature.'
              },
              {
                q: 'How are progressive jackpot wins paid out?',
                a: 'Progressive jackpot wins at DD8AU are paid out instantly and in full. Once you win, the amount is immediately credited to your account. You can then withdraw your winnings through your preferred payment method, with most withdrawals processed within 24-48 hours.'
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
            Chase Your Million Dollar Dream
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join <strong>DD8AU</strong> and play <strong>200+ progressive jackpot slots</strong> with <strong>AUD 38.88 free bonus</strong>
          </p>
          <a 
            href="/"
            className="inline-block px-12 py-5 bg-[#00ff88] text-black text-lg font-bold rounded-full hover:bg-[#00cc6a] transition-all whitespace-nowrap cursor-pointer"
            aria-label="Join DD8AU and play progressive jackpot slots"
          >
            Start Winning Today
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
