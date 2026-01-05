export default function Features() {
  const features = [
    {
      icon: 'ri-shield-check-line',
      title: 'Secure & Licensed',
      description: 'DD8AU operates with full licensing and uses advanced SSL encryption to ensure 100% secure gaming for all Australian players'
    },
    {
      icon: 'ri-flashlight-line',
      title: 'Instant Deposits',
      description: 'Experience lightning-fast deposits and quick withdrawals at DD8AU online casino Australia with multiple payment methods available'
    },
    {
      icon: 'ri-customer-service-2-line',
      title: '24/7 Support',
      description: 'Our dedicated customer support team is available around the clock to assist you with any queries about slot games, live casino, or sportsbook'
    },
    {
      icon: 'ri-gift-line',
      title: 'Daily Bonuses',
      description: 'Enjoy daily free credits up to AUD 10, welcome bonuses, and exclusive promotions for DD8AU members in Australia'
    },
    {
      icon: 'ri-smartphone-line',
      title: 'Mobile Gaming',
      description: 'Play 7000+ casino games on any device with DD8AU\'s fully optimized mobile platform for seamless gaming on the go'
    },
    {
      icon: 'ri-vip-crown-line',
      title: 'VIP Rewards',
      description: 'Join our exclusive VIP program and unlock premium benefits, higher withdrawal limits, and personalized service at DD8AU'
    }
  ];

  return (
    <section id="features" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose <span className="text-cyan-400">DD8AU</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the best <strong>online casino Australia</strong> has to offer with <strong>DD8AU</strong>'s premium features, secure platform, and exceptional gaming experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <article key={index} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-cyan-400/30 group">
              <div className="w-16 h-16 flex items-center justify-center bg-gradient-to-br from-cyan-400/10 to-cyan-500/10 rounded-lg mb-6 group-hover:scale-110 transition-transform duration-300">
                <i className={`${feature.icon} text-3xl text-cyan-400`}></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
