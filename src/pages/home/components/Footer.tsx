import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#00ff88] via-[#00cc6a] to-[#00aa55] py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <article className="space-y-6">
            <img 
              src="https://dd8au.com/media/3d4ae0d5733767ec97bbb.png" 
              alt="DD8AU Online Casino Australia Logo" 
              title="DD8AU - Australia's Premier Online Casino"
              className="h-12 w-auto"
            />
            <p className="text-black/80 text-sm leading-relaxed">
              <strong>DD8AU</strong> is Australia\'s premier <strong>online casino</strong> offering <strong>slot games</strong>, <strong>live casino</strong>, <strong>sportsbook</strong>, lottery, and poker. Experience secure gaming with instant withdrawals and 24/7 support.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com/dd8au" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-black/10 hover:bg-black/20 rounded-lg flex items-center justify-center transition-all cursor-pointer" aria-label="Follow DD8AU on Facebook">
                <i className="ri-facebook-fill text-xl text-black"></i>
              </a>
              <a href="https://twitter.com/dd8au" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-black/10 hover:bg-black/20 rounded-lg flex items-center justify-center transition-all cursor-pointer" aria-label="Follow DD8AU on Twitter">
                <i className="ri-twitter-x-line text-xl text-black"></i>
              </a>
              <a href="https://instagram.com/dd8au" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-black/10 hover:bg-black/20 rounded-lg flex items-center justify-center transition-all cursor-pointer" aria-label="Follow DD8AU on Instagram">
                <i className="ri-instagram-line text-xl text-black"></i>
              </a>
              <a href="https://telegram.me/dd8au" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-black/10 hover:bg-black/20 rounded-lg flex items-center justify-center transition-all cursor-pointer" aria-label="Join DD8AU on Telegram">
                <i className="ri-telegram-line text-xl text-black"></i>
              </a>
            </div>
          </article>

          {/* Quick Links */}
          <nav className="space-y-4" aria-label="Quick Links">
            <h4 className="text-black font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/slot-games" className="text-black/80 hover:text-black transition-colors text-sm cursor-pointer">Slot Games</Link></li>
              <li><Link to="/live-casino" className="text-black/80 hover:text-black transition-colors text-sm cursor-pointer">Live Casino</Link></li>
              <li><Link to="/sportsbook" className="text-black/80 hover:text-black transition-colors text-sm cursor-pointer">Sportsbook</Link></li>
              <li><Link to="/lottery-poker" className="text-black/80 hover:text-black transition-colors text-sm cursor-pointer">Lottery &amp; Poker</Link></li>
              <li><Link to="/contact" className="text-black/80 hover:text-black transition-colors text-sm cursor-pointer">Contact Us</Link></li>
            </ul>
          </nav>

          {/* Support */}
          <nav className="space-y-4" aria-label="Support">
            <h4 className="text-black font-bold text-lg mb-6">Support</h4>
            <ul className="space-y-3">
              <li><a href="https://t.ly/vfx0T" target="_blank" rel="noopener noreferrer" className="text-black/80 hover:text-black transition-colors text-sm cursor-pointer">Help Center</a></li>
              <li><a href="https://t.ly/vfx0T" target="_blank" rel="noopener noreferrer" className="text-black/80 hover:text-black transition-colors text-sm cursor-pointer">Responsible Gaming</a></li>
              <li><a href="https://t.ly/vfx0T" target="_blank" rel="noopener noreferrer" className="text-black/80 hover:text-black transition-colors text-sm cursor-pointer">Payment Methods</a></li>
            </ul>
          </nav>

          {/* Legal */}
          <nav className="space-y-4" aria-label="Legal">
            <h4 className="text-black font-bold text-lg mb-6">Legal</h4>
            <ul className="space-y-3">
              <li><a href="https://t.ly/vfx0T" target="_blank" rel="noopener noreferrer" className="text-black/80 hover:text-black transition-colors text-sm cursor-pointer">Privacy Policy</a></li>
              <li><a href="https://t.ly/vfx0T" target="_blank" rel="noopener noreferrer" className="text-black/80 hover:text-black transition-colors text-sm cursor-pointer">Cookie Policy</a></li>
              <li><a href="https://t.ly/vfx0T" target="_blank" rel="noopener noreferrer" className="text-black/80 hover:text-black transition-colors text-sm cursor-pointer">Licensing</a></li>
              <li><a href="https://t.ly/vfx0T" target="_blank" rel="noopener noreferrer" className="text-black/80 hover:text-black transition-colors text-sm cursor-pointer">Fair Play</a></li>
            </ul>
          </nav>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-black/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-black/80 text-sm text-center md:text-left">
              © 2024 <strong>DD8AU</strong>. All rights reserved. | <a href="https://readdy.ai/?ref=logo" target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors cursor-pointer">Powered by Readdy</a>
            </p>
            <p className="text-black/80 text-sm text-center md:text-right">
              18+ Only. Gamble Responsibly. Licensed <strong>Online Casino Australia</strong>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
