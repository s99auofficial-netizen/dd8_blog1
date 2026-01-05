export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-900">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://readdy.ai/api/search-image?query=futuristic%20digital%20casino%20gaming%20environment%20with%20neon%20cyan%20green%20lights%20glowing%20slot%20machines%20roulette%20wheels%20playing%20cards%20floating%20in%20dark%20space%20with%20abstract%20geometric%20patterns%20and%20modern%20technology%20aesthetic%20creating%20premium%20online%20casino%20atmosphere&width=1920&height=1080&seq=hero-bg-main-001&orientation=landscape"
          alt="DD8AU Online Casino Australia - Premium Gaming Platform"
          title="DD8AU Online Casino - Slot Games, Live Casino, Sportsbook"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/50"></div>
      </div>

      {/* Content */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 py-32 text-center">
        <div className="space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-cyan-400/10 border border-cyan-400/30 rounded-full px-6 py-2.5 backdrop-blur-sm">
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
            <span className="text-cyan-300 text-sm font-semibold">Australia's Top-Trusted Online Casino</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
            Experience The Ultimate
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-cyan-300 to-white">
              Gaming Adventure
            </span>
          </h1>

          {/* Tagline */}
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Join <strong className="text-white">DD8AU</strong> for an immersive <strong className="text-white">online casino Australia</strong> gaming experience with <strong className="text-cyan-300">7000+ games</strong>, <strong className="text-white">live casino</strong> action, <strong className="text-white">sportsbook</strong> betting, and lightning-fast withdrawals
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
            <a 
              href="https://t.ly/vfx0T"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-cyan-400 to-cyan-500 text-slate-900 rounded-full font-bold text-lg hover:shadow-2xl hover:shadow-cyan-400/50 transform hover:scale-105 transition-all duration-300 whitespace-nowrap cursor-pointer inline-block text-center"
              aria-label="Join DD8AU and Get AUD 38.88 Free Welcome Bonus"
            >
              Join Now - Get AUD 38.88 Free
            </a>
            <a 
              href="https://t.ly/vfx0T"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-10 py-4 bg-white/10 backdrop-blur-sm text-white border-2 border-cyan-400/50 rounded-full font-bold text-lg hover:bg-white/20 hover:border-cyan-400 transition-all duration-300 whitespace-nowrap cursor-pointer inline-block text-center"
              aria-label="Explore 7000+ Casino Games at DD8AU"
            >
              Explore Games
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 max-w-4xl mx-auto">
            <div className="bg-white/5 backdrop-blur-sm border border-cyan-400/20 rounded-lg p-6 hover:border-cyan-400/40 transition-all">
              <div className="text-3xl md:text-4xl font-bold text-cyan-400">7000+</div>
              <div className="text-sm text-gray-300 mt-2">Games Available</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-cyan-400/20 rounded-lg p-6 hover:border-cyan-400/40 transition-all">
              <div className="text-3xl md:text-4xl font-bold text-cyan-400">24/7</div>
              <div className="text-sm text-gray-300 mt-2">Live Support</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-cyan-400/20 rounded-lg p-6 hover:border-cyan-400/40 transition-all">
              <div className="text-3xl md:text-4xl font-bold text-cyan-400">Fast</div>
              <div className="text-sm text-gray-300 mt-2">Withdrawals</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-cyan-400/20 rounded-lg p-6 hover:border-cyan-400/40 transition-all">
              <div className="text-3xl md:text-4xl font-bold text-cyan-400">100%</div>
              <div className="text-sm text-gray-300 mt-2">Secure Gaming</div>
            </div>
          </div>
        </div>
      </header>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <a href="#features" className="flex flex-col items-center space-y-2 animate-bounce" aria-label="Scroll to explore DD8AU features">
          <span className="text-white/60 text-sm">Scroll to explore</span>
          <i className="ri-arrow-down-line text-2xl text-cyan-400"></i>
        </a>
      </div>
    </section>
  );
}
