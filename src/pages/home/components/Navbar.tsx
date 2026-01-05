import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

interface NavbarProps {
  scrolled: boolean;
}

export default function Navbar({ scrolled }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const handlePromotionsClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (location.pathname === '/') {
      // 如果在首页，直接滚动到 promotions 区域
      e.preventDefault();
      const promotionsSection = document.getElementById('promotions');
      if (promotionsSection) {
        promotionsSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // 如果不在首页，跳转到首页的 promotions 区域
      e.preventDefault();
      window.location.href = '/#promotions';
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-black/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
    }`} role="navigation" aria-label="Main navigation">
      <div className="w-full px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" aria-label="DD8AU Home">
              <img 
                src="https://dd8au.com/media/3d4ae0d5733767ec97bbb.png" 
                alt="DD8AU Online Casino Australia Logo" 
                title="DD8AU - Australia's Premier Online Casino"
                className="h-12 w-auto cursor-pointer"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link to="/" className="text-white hover:text-[#00ff88] transition-colors duration-300 text-sm font-medium whitespace-nowrap cursor-pointer">
              Home
            </Link>
            <Link to="/slot-games" className="text-white hover:text-[#00ff88] transition-colors duration-300 text-sm font-medium whitespace-nowrap cursor-pointer">
              Slot Games
            </Link>
            <Link to="/live-casino" className="text-white hover:text-[#00ff88] transition-colors duration-300 text-sm font-medium whitespace-nowrap cursor-pointer">
              Live Casino
            </Link>
            <Link to="/sportsbook" className="text-white hover:text-[#00ff88] transition-colors duration-300 text-sm font-medium whitespace-nowrap cursor-pointer">
              Sportsbook
            </Link>
            <a href="/#promotions" className="text-white hover:text-[#00ff88] transition-colors duration-300 text-sm font-medium whitespace-nowrap cursor-pointer">
              Promotions
            </a>
            <Link to="/contact" className="text-white hover:text-[#00ff88] transition-colors duration-300 text-sm font-medium whitespace-nowrap cursor-pointer">
              Contact
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <a 
              href="https://t.ly/vfx0T" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-2.5 text-white border-2 border-cyan-400 rounded-full hover:bg-cyan-400/10 transition-all duration-300 text-sm font-semibold whitespace-nowrap cursor-pointer"
            >
              Login
            </a>
            <a 
              href="https://t.ly/vfx0T" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-2.5 bg-gradient-to-r from-cyan-400 to-cyan-500 text-slate-900 rounded-full hover:shadow-lg hover:shadow-cyan-400/50 transition-all duration-300 text-sm font-semibold whitespace-nowrap cursor-pointer"
            >
              Sign Up
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-white w-10 h-10 flex items-center justify-center cursor-pointer"
          >
            <i className={`ri-${mobileMenuOpen ? 'close' : 'menu'}-line text-2xl`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-cyan-400/20">
            <div className="flex flex-col space-y-4 mt-4">
              <Link to="/" className="text-white hover:text-cyan-400 transition-colors duration-300 text-sm font-medium cursor-pointer">
                Home
              </Link>
              <Link to="/slot-games" className="text-white hover:text-cyan-400 transition-colors duration-300 text-sm font-medium cursor-pointer">
                Games
              </Link>
              <Link to="/live-casino" className="text-white hover:text-cyan-400 transition-colors duration-300 text-sm font-medium cursor-pointer">
                Live Casino
              </Link>
              <Link to="/sportsbook" className="text-white hover:text-cyan-400 transition-colors duration-300 text-sm font-medium cursor-pointer">
                Sportsbook
              </Link>
              <a 
                href="/#promotions" 
                onClick={handlePromotionsClick}
                className="text-white hover:text-cyan-400 transition-colors duration-300 text-sm font-medium cursor-pointer"
              >
                Promotions
              </a>
              <Link to="/contact" className="text-white hover:text-cyan-400 transition-colors duration-300 text-sm font-medium cursor-pointer">
                Contact
              </Link>
              <div className="flex flex-col space-y-3 pt-4">
                <a 
                  href="https://t.ly/vfx0T" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 text-white border-2 border-cyan-400 rounded-full hover:bg-cyan-400/10 transition-all duration-300 text-sm font-semibold whitespace-nowrap cursor-pointer text-center"
                >
                  Login
                </a>
                <a 
                  href="https://t.ly/vfx0T" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 bg-gradient-to-r from-cyan-400 to-cyan-500 text-slate-900 rounded-full hover:shadow-lg hover:shadow-cyan-400/50 transition-all duration-300 text-sm font-semibold whitespace-nowrap cursor-pointer text-center"
                >
                  Sign Up
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
