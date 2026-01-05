import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function ContactPage() {
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus('loading');
    
    // 模拟提交
    setTimeout(() => {
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setTimeout(() => setSubmitStatus('idle'), 3000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
      }`}>
        <div className="w-full px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Link to="/">
                <img 
                  src="https://dd8au.com/media/3d4ae0d5733767ec97bbb.png" 
                  alt="DD8AU Logo" 
                  className="h-12 w-auto cursor-pointer"
                />
              </Link>
            </div>

            <div className="hidden lg:flex items-center space-x-8">
              <Link to="/" className="text-white hover:text-[#00ff88] transition-colors duration-300 text-sm font-medium whitespace-nowrap cursor-pointer">
                Home
              </Link>
              <Link to="/slot-games" className="text-white hover:text-[#00ff88] transition-colors duration-300 text-sm font-medium whitespace-nowrap cursor-pointer">
                Games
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
              <Link to="/contact" className="text-[#00ff88] transition-colors duration-300 text-sm font-medium whitespace-nowrap cursor-pointer">
                Contact
              </Link>
            </div>

            <div className="hidden lg:flex items-center space-x-4">
              <a 
                href="https://t.ly/vfx0T" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-6 py-2.5 text-white border-2 border-[#00ff88] rounded-full hover:bg-[#00ff88]/10 transition-all duration-300 text-sm font-semibold whitespace-nowrap cursor-pointer"
              >
                Login
              </a>
              <a 
                href="https://t.ly/vfx0T" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-6 py-2.5 bg-gradient-to-r from-[#00ff88] to-[#00cc6a] text-black rounded-full hover:shadow-lg hover:shadow-[#00ff88]/50 transition-all duration-300 text-sm font-semibold whitespace-nowrap cursor-pointer"
              >
                Sign Up
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative pt-32 pb-20 px-6">
        <div className="absolute inset-0 bg-gradient-to-b from-[#00ff88]/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Get in <span className="text-[#00ff88]">Touch</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Have questions or need assistance? Our dedicated support team is here to help you 24/7. Reach out to us through any of the channels below.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Contact Form */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <h2 className="text-3xl font-bold text-white mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Full Name <span className="text-[#00ff88]">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#00ff88] transition-colors text-sm"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address <span className="text-[#00ff88]">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#00ff88] transition-colors text-sm"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#00ff88] transition-colors text-sm"
                    placeholder="+61 XXX XXX XXX"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                    Subject <span className="text-[#00ff88]">*</span>
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-[#00ff88] transition-colors text-sm cursor-pointer"
                  >
                    <option value="" className="bg-gray-900">Select a subject</option>
                    <option value="general" className="bg-gray-900">General Inquiry</option>
                    <option value="account" className="bg-gray-900">Account Support</option>
                    <option value="payment" className="bg-gray-900">Payment Issues</option>
                    <option value="technical" className="bg-gray-900">Technical Support</option>
                    <option value="partnership" className="bg-gray-900">Partnership Opportunities</option>
                    <option value="feedback" className="bg-gray-900">Feedback & Suggestions</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Message <span className="text-[#00ff88]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    maxLength={500}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#00ff88] transition-colors resize-none text-sm"
                    placeholder="Tell us how we can help you..."
                  ></textarea>
                  <p className="text-xs text-gray-500 mt-2">{formData.message.length}/500 characters</p>
                </div>

                <button
                  type="submit"
                  disabled={submitStatus === 'loading'}
                  className="w-full px-8 py-4 bg-gradient-to-r from-[#00ff88] to-[#00cc6a] text-black rounded-lg hover:shadow-lg hover:shadow-[#00ff88]/50 transition-all duration-300 font-semibold text-sm whitespace-nowrap cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitStatus === 'loading' ? 'Sending...' : submitStatus === 'success' ? 'Message Sent!' : 'Send Message'}
                </button>

                {submitStatus === 'success' && (
                  <div className="p-4 bg-[#00ff88]/10 border border-[#00ff88] rounded-lg">
                    <p className="text-[#00ff88] text-sm text-center">
                      Thank you! We\'ll get back to you within 24 hours.
                    </p>
                  </div>
                )}
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              {/* Contact Cards */}
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[#00ff88]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <i className="ri-customer-service-2-line text-2xl text-[#00ff88]"></i>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-1">24/7 Live Support</h4>
                      <p className="text-gray-400 text-sm">
                        Chat with our support team anytime, anywhere. We\'re always here to help.
                      </p>
                      <button className="mt-3 text-[#00ff88] hover:text-[#00cc6a] transition-colors text-sm font-medium cursor-pointer">
                        Start Live Chat →
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[#00ff88]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <i className="ri-mail-line text-2xl text-[#00ff88]"></i>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-1">Email Support</h4>
                      <p className="text-gray-400 text-sm mb-2">
                        Send us an email and we\'ll respond within 24 hours.
                      </p>
                      <a href="mailto:support@dd8au.com" className="text-[#00ff88] hover:text-[#00cc6a] transition-colors text-sm font-medium">
                        support@dd8au.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[#00ff88]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <i className="ri-phone-line text-2xl text-[#00ff88]"></i>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-1">Phone Support</h4>
                      <p className="text-gray-400 text-sm mb-2">
                        Call us for immediate assistance with urgent matters.
                      </p>
                      <a href="tel:+61280000000" className="text-[#00ff88] hover:text-[#00cc6a] transition-colors text-sm font-medium">
                        +61 2 8000 0000
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[#00ff88]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <i className="ri-map-pin-line text-2xl text-[#00ff88]"></i>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-1">Office Location</h4>
                      <p className="text-gray-400 text-sm">
                        Level 15, 123 Gaming Street<br />
                        Sydney NSW 2000, Australia
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <h3 className="text-2xl font-bold text-white mb-6">Follow Us</h3>
                <p className="text-gray-400 text-sm mb-6">
                  Stay connected with us on social media for the latest updates, promotions, and gaming news.
                </p>
                <div className="flex space-x-4">
                  <a href="#" className="w-12 h-12 bg-white/5 hover:bg-[#00ff88]/10 border border-white/10 hover:border-[#00ff88] rounded-lg flex items-center justify-center transition-all duration-300 cursor-pointer">
                    <i className="ri-facebook-fill text-xl text-white hover:text-[#00ff88]"></i>
                  </a>
                  <a href="#" className="w-12 h-12 bg-white/5 hover:bg-[#00ff88]/10 border border-white/10 hover:border-[#00ff88] rounded-lg flex items-center justify-center transition-all duration-300 cursor-pointer">
                    <i className="ri-twitter-x-line text-xl text-white hover:text-[#00ff88]"></i>
                  </a>
                  <a href="#" className="w-12 h-12 bg-white/5 hover:bg-[#00ff88]/10 border border-white/10 hover:border-[#00ff88] rounded-lg flex items-center justify-center transition-all duration-300 cursor-pointer">
                    <i className="ri-instagram-line text-xl text-white hover:text-[#00ff88]"></i>
                  </a>
                  <a href="#" className="w-12 h-12 bg-white/5 hover:bg-[#00ff88]/10 border border-white/10 hover:border-[#00ff88] rounded-lg flex items-center justify-center transition-all duration-300 cursor-pointer">
                    <i className="ri-telegram-line text-xl text-white hover:text-[#00ff88]"></i>
                  </a>
                  <a href="#" className="w-12 h-12 bg-white/5 hover:bg-[#00ff88]/10 border border-white/10 hover:border-[#00ff88] rounded-lg flex items-center justify-center transition-all duration-300 cursor-pointer">
                    <i className="ri-youtube-line text-xl text-white hover:text-[#00ff88]"></i>
                  </a>
                </div>
              </div>

              {/* Business Hours */}
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <h3 className="text-2xl font-bold text-white mb-6">Business Hours</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">Live Chat Support</span>
                    <span className="text-[#00ff88] text-sm font-semibold">24/7</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">Email Support</span>
                    <span className="text-[#00ff88] text-sm font-semibold">24/7</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">Phone Support</span>
                    <span className="text-white text-sm font-semibold">9AM - 11PM AEST</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="py-20 px-6 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Frequently Asked <span className="text-[#00ff88]">Questions</span>
            </h2>
            <p className="text-xl text-gray-300">
              Quick answers to common questions about DD8AU
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                question: 'How do I create an account?',
                answer: 'Click the "Sign Up" button in the top right corner, fill in your details, verify your email, and you\'re ready to start playing!'
              },
              {
                question: 'What payment methods do you accept?',
                answer: 'We accept credit/debit cards, bank transfers, e-wallets, and cryptocurrency payments for your convenience.'
              },
              {
                question: 'How long do withdrawals take?',
                answer: 'Most withdrawals are processed within 24 hours. E-wallet withdrawals are typically instant, while bank transfers may take 3-5 business days.'
              },
              {
                question: 'Is my personal information secure?',
                answer: 'Yes! We use industry-standard SSL encryption and comply with all Australian gaming regulations to protect your data.'
              },
              {
                question: 'Do you offer responsible gaming tools?',
                answer: 'Absolutely. We provide deposit limits, self-exclusion options, reality checks, and links to professional support services.'
              },
              {
                question: 'Can I play on mobile devices?',
                answer: 'Yes! Our platform is fully optimized for mobile devices. Play on any smartphone or tablet with a modern web browser.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-[#00ff88]/50 transition-all duration-300">
                <h3 className="text-lg font-semibold text-white mb-3">{faq.question}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-[#00ff88] via-[#00cc6a] to-[#00aa55] py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <img 
                src="https://dd8au.com/media/3d4ae0d5733767ec97bbb.png" 
                alt="DD8AU Logo" 
                className="h-12 w-auto mb-4"
              />
              <p className="text-black/80 text-sm">
                Australia\'s premier online gaming destination. Play responsibly.
              </p>
            </div>

            <div>
              <h4 className="text-black font-semibold mb-4 text-sm">Quick Links</h4>
              <ul className="space-y-2">
                <li><Link to="/" className="text-black/80 hover:text-black transition-colors text-sm cursor-pointer">Home</Link></li>
                <li><Link to="/slot-games" className="text-black/80 hover:text-black transition-colors text-sm cursor-pointer">Games</Link></li>
                <li><Link to="/live-casino" className="text-black/80 hover:text-black transition-colors text-sm cursor-pointer">Live Casino</Link></li>
                <li><Link to="/sportsbook" className="text-black/80 hover:text-black transition-colors text-sm cursor-pointer">Sportsbook</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-black font-semibold mb-4 text-sm">Support</h4>
              <ul className="space-y-2">
                <li><Link to="/contact" className="text-black/80 hover:text-black transition-colors text-sm cursor-pointer">Contact Us</Link></li>
                <li><a href="#" className="text-black/80 hover:text-black transition-colors text-sm cursor-pointer">Help Center</a></li>
                <li><a href="#" className="text-black/80 hover:text-black transition-colors text-sm cursor-pointer">Responsible Gaming</a></li>
                <li><a href="#" className="text-black/80 hover:text-black transition-colors text-sm cursor-pointer">Terms & Conditions</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-black font-semibold mb-4 text-sm">Legal</h4>
              <ul className="space-y-2">
                <li><a href="https://t.ly/vfx0T" target="_blank" rel="noopener noreferrer" className="text-black/80 hover:text-black transition-colors text-sm cursor-pointer">Privacy Policy</a></li>
                <li><a href="https://t.ly/vfx0T" target="_blank" rel="noopener noreferrer" className="text-black/80 hover:text-black transition-colors text-sm cursor-pointer">Cookie Policy</a></li>
                <li><a href="https://t.ly/vfx0T" target="_blank" rel="noopener noreferrer" className="text-black/80 hover:text-black transition-colors text-sm cursor-pointer">Licensing</a></li>
                <li><a href="https://t.ly/vfx0T" target="_blank" rel="noopener noreferrer" className="text-black/80 hover:text-black transition-colors text-sm cursor-pointer">Fair Play</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-black/20 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-black/80 text-sm mb-4 md:mb-0">
              © 2024 DD8AU. All rights reserved. | <a href="https://readdy.ai/?ref=logo" target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors cursor-pointer">Powered by Readdy</a>
            </p>
            <div className="flex items-center space-x-4">
              <span className="text-black/80 text-sm">18+ Only. Gamble Responsibly.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
