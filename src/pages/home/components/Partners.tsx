export default function Partners() {
  const partners = [
    { name: 'SBOOMERANG', logo: 'https://dd8au.com/media/662139f1a8096d4ebb8b5.png', badge: 'NEW' },
    { name: 'S99AU', logo: 'https://dd8au.com/media/12014c60a8096badad852.png' },
    { name: 'REC99AU', logo: 'https://dd8au.com/media/0fb609c1a8096d06f38c4.png' },
    { name: 'FC8AU', logo: 'https://dd8au.com/media/97caad6ec90967eb8437b.png' },
    { name: 'SPLINKOS', logo: 'https://dd8au.com/media/4baac9a1a8096afafa838.png' },
    { name: 'M99', logo: 'https://dd8au.com/media/d1d07fc2ce196b4b0c0b5.png' },
    { name: 'PP99', logo: 'https://dd8au.com/media/edbc58e2ce1964938bcd7.png' },
    { name: 'BS22', logo: 'https://dd8au.com/media/a60752f2ce19621cbf6f4.png' }
  ];

  return (
    <section id="sportsbook" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Trusted <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-cyan-500">Partners</span>
          </h2>
          <p className="text-lg text-gray-600">
            Collaborating with industry-leading platforms to bring you the best gaming experience
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6">
          {partners.map((partner, index) => (
            <div 
              key={index}
              className="group relative bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-cyan-400/30 flex items-center justify-center cursor-pointer"
            >
              {partner.badge && (
                <div className="absolute top-3 right-3">
                  <span className="inline-block px-3 py-1 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-full text-xs font-bold uppercase">
                    {partner.badge}
                  </span>
                </div>
              )}
              <img 
                src={partner.logo}
                alt={partner.name}
                className="w-full h-auto max-h-16 object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-400/10 to-cyan-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-shield-check-line text-3xl text-cyan-400"></i>
            </div>
            <h4 className="text-lg font-bold text-gray-900 mb-2">Licensed</h4>
            <p className="text-sm text-gray-600">Fully regulated and licensed platform</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-400/10 to-cyan-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-lock-line text-3xl text-cyan-400"></i>
            </div>
            <h4 className="text-lg font-bold text-gray-900 mb-2">Secure</h4>
            <p className="text-sm text-gray-600">SSL encrypted transactions</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-400/10 to-cyan-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-verified-badge-line text-3xl text-cyan-400"></i>
            </div>
            <h4 className="text-lg font-bold text-gray-900 mb-2">Verified</h4>
            <p className="text-sm text-gray-600">Trusted by 50K+ players</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-400/10 to-cyan-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-customer-service-2-line text-3xl text-cyan-400"></i>
            </div>
            <h4 className="text-lg font-bold text-gray-900 mb-2">Support</h4>
            <p className="text-sm text-gray-600">24/7 customer assistance</p>
          </div>
        </div>
      </div>
    </section>
  );
}
