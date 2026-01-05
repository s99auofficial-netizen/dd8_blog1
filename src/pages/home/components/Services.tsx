
import { Link } from 'react-router-dom';

export default function Services() {
  const services = [
    {
      icon: 'ri-game-line',
      title: 'Slot Games',
      description: 'Explore 5000+ premium slot games at DD8AU online casino Australia with exciting themes, progressive jackpots, and high RTP rates',
      games: '5000+ Games',
      image: 'https://readdy.ai/api/search-image?query=vibrant%20colorful%20slot%20machine%20reels%20spinning%20with%20bright%20cyan%20turquoise%20lights%20golden%20coins%20and%20lucky%20symbols%20on%20clean%20white%20and%20dark%20elegant%20background%20showcasing%20exciting%20modern%20casino%20gaming%20atmosphere%20with%20premium%20quality&width=600&height=400&seq=dd8au-slots-cyan-001&orientation=landscape',
      link: '/slot-games'
    },
    {
      icon: 'ri-live-line',
      title: 'Live Casino',
      description: 'Experience authentic live casino action with 100+ tables featuring professional dealers, real-time gameplay, and HD streaming quality',
      games: '100+ Tables',
      image: 'https://readdy.ai/api/search-image?query=professional%20live%20casino%20dealer%20at%20elegant%20gaming%20table%20with%20poker%20chips%20roulette%20wheel%20and%20cards%20in%20luxurious%20modern%20casino%20setting%20with%20cyan%20turquoise%20accent%20lighting%20and%20premium%20white%20elements%20showcasing%20high-end%20live%20gaming%20experience&width=600&height=400&seq=dd8au-live-cyan-002&orientation=landscape',
      link: '/live-casino'
    },
    {
      icon: 'ri-football-line',
      title: 'Sportsbook',
      description: 'Bet on 50+ sports including football, basketball, tennis, and cricket with competitive odds and live betting options at DD8AU',
      games: '50+ Sports',
      image: 'https://readdy.ai/api/search-image?query=dynamic%20sports%20betting%20display%20showing%20football%20soccer%20ball%20basketball%20and%20various%20sports%20equipment%20with%20digital%20odds%20screens%20and%20vibrant%20cyan%20turquoise%20accent%20lights%20on%20modern%20clean%20white%20and%20dark%20background%20representing%20comprehensive%20sportsbook%20platform&width=600&height=400&seq=dd8au-sports-cyan-003&orientation=landscape',
      link: '/sportsbook'
    },
    {
      icon: 'ri-trophy-line',
      title: 'Lottery & Poker',
      description: 'Try your luck with daily lottery draws and competitive poker tournaments offering substantial prizes and exciting gameplay',
      games: 'Daily Draws',
      image: 'https://readdy.ai/api/search-image?query=lottery%20balls%20with%20numbers%20and%20poker%20cards%20with%20chips%20on%20elegant%20clean%20surface%20with%20golden%20glow%20and%20cyan%20turquoise%20accent%20lighting%20showcasing%20premium%20lottery%20and%20poker%20gaming%20experience%20with%20sophisticated%20modern%20atmosphere&width=600&height=400&seq=dd8au-lottery-cyan-004&orientation=landscape',
      link: '/lottery-and-poker'
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Gaming <span className="text-cyan-400">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            <strong>DD8AU</strong> offers a comprehensive range of <strong>online casino Australia</strong> gaming options including <strong>slot games</strong>, <strong>live casino</strong>, <strong>sportsbook</strong>, lottery, and poker
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <article key={index} className="group relative bg-gradient-to-br from-gray-50 to-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
              <div className="relative h-64 w-full overflow-hidden">
                <img 
                  src={service.image}
                  alt={`${service.title} at DD8AU Online Casino Australia - ${service.description}`}
                  title={`DD8AU ${service.title} - Premium Gaming Experience`}
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-12 h-12 flex items-center justify-center bg-cyan-400 rounded-lg">
                      <i className={`${service.icon} text-2xl text-slate-900`}></i>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                      <span className="text-cyan-400 text-sm font-semibold">{service.games}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-8">
                <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
                <Link 
                  to={service.link}
                  className="inline-flex items-center space-x-2 text-cyan-400 font-semibold hover:text-cyan-500 transition-colors cursor-pointer"
                  aria-label={`Explore ${service.title} at DD8AU`}
                >
                  <span>Explore Now</span>
                  <i className="ri-arrow-right-line"></i>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
