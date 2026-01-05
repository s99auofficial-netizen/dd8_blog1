import { useState } from 'react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Michael Chen',
      location: 'Sydney, Australia',
      rating: 5,
      date: '2 weeks ago',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20asian%20man%20smiling%20portrait%20headshot%20photo%20with%20clean%20simple%20light%20background%20business%20casual%20style%20confident%20friendly%20expression&width=120&height=120&seq=testimonial001&orientation=squarish',
      review: 'DD8 has been my go-to platform for over a year now. The game selection is incredible, and the withdrawal process is super fast. I received my winnings within 24 hours! Customer support is always helpful and responsive. Highly recommend to anyone looking for a reliable gaming platform.',
      verified: true
    },
    {
      id: 2,
      name: 'Sarah Williams',
      location: 'Melbourne, Australia',
      rating: 5,
      date: '1 month ago',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20caucasian%20woman%20smiling%20portrait%20headshot%20photo%20with%20clean%20simple%20light%20background%20business%20casual%20style%20confident%20friendly%20expression&width=120&height=120&seq=testimonial002&orientation=squarish',
      review: 'Best online casino experience I\'ve had! The live dealer games are top-notch, and the bonuses are generous. I love the variety of slot games available. The platform is easy to navigate, and I feel safe knowing they have proper licensing and security measures in place.',
      verified: true
    },
    {
      id: 3,
      name: 'James Thompson',
      location: 'Brisbane, Australia',
      rating: 5,
      date: '3 weeks ago',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20caucasian%20man%20smiling%20portrait%20headshot%20photo%20with%20clean%20simple%20light%20background%20business%20casual%20style%20confident%20friendly%20expression&width=120&height=120&seq=testimonial003&orientation=squarish',
      review: 'I\'ve tried many online casinos, but DD8 stands out. The sports betting section is fantastic with great odds. The mobile app works flawlessly, and I can play anywhere. Their VIP program rewards loyal players generously. Five stars all the way!',
      verified: true
    },
    {
      id: 4,
      name: 'Emily Zhang',
      location: 'Perth, Australia',
      rating: 5,
      date: '2 months ago',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20asian%20woman%20smiling%20portrait%20headshot%20photo%20with%20clean%20simple%20light%20background%20business%20casual%20style%20confident%20friendly%20expression&width=120&height=120&seq=testimonial004&orientation=squarish',
      review: 'Absolutely love DD8! The progressive jackpot slots are amazing, and I actually won big last month. The verification process was smooth, and they paid out my winnings without any hassle. The customer service team is professional and always ready to help.',
      verified: true
    },
    {
      id: 5,
      name: 'David Martinez',
      location: 'Adelaide, Australia',
      rating: 5,
      date: '1 week ago',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20hispanic%20man%20smiling%20portrait%20headshot%20photo%20with%20clean%20simple%20light%20background%20business%20casual%20style%20confident%20friendly%20expression&width=120&height=120&seq=testimonial005&orientation=squarish',
      review: 'Great platform with excellent game providers. The live casino feels like being in a real casino. Deposits are instant, and withdrawals are processed quickly. The welcome bonus was very generous, and the wagering requirements are fair. Definitely recommend!',
      verified: true
    },
    {
      id: 6,
      name: 'Lisa Anderson',
      location: 'Gold Coast, Australia',
      rating: 5,
      date: '3 months ago',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20caucasian%20woman%20smiling%20portrait%20headshot%20photo%20with%20clean%20simple%20light%20background%20business%20casual%20style%20confident%20friendly%20expression%20blonde%20hair&width=120&height=120&seq=testimonial006&orientation=squarish',
      review: 'I\'ve been playing on DD8 for several months now, and it\'s been an excellent experience. The game variety is impressive, from classic slots to modern video slots. The loyalty program is rewarding, and they frequently offer promotions. Safe, secure, and fun!',
      verified: true
    }
  ];

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % Math.ceil(testimonials.length / 3));
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + Math.ceil(testimonials.length / 3)) % Math.ceil(testimonials.length / 3));
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, index) => (
          <i
            key={index}
            className={`ri-star-fill text-lg ${
              index < rating ? 'text-amber-400' : 'text-gray-300'
            }`}
          ></i>
        ))}
      </div>
    );
  };

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-cyan-400/10 px-4 py-2 rounded-full mb-4">
            <i className="ri-chat-quote-line text-cyan-500 text-xl"></i>
            <span className="text-cyan-600 font-semibold text-sm">Customer Reviews</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our Players Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join thousands of satisfied players who trust DD8 for their gaming experience
          </p>
          
          {/* Rating Summary */}
          <div className="flex items-center justify-center gap-8 mt-8">
            <div className="text-center">
              <div className="flex items-center gap-2 justify-center mb-2">
                <span className="text-5xl font-bold text-gray-900">4.9</span>
                <div>
                  {renderStars(5)}
                  <p className="text-sm text-gray-600 mt-1">out of 5</p>
                </div>
              </div>
            </div>
            <div className="h-16 w-px bg-gray-300"></div>
            <div className="text-center">
              <p className="text-3xl font-bold text-gray-900">2,847</p>
              <p className="text-sm text-gray-600 mt-1">Total Reviews</p>
            </div>
            <div className="h-16 w-px bg-gray-300"></div>
            <div className="text-center">
              <p className="text-3xl font-bold text-gray-900">98%</p>
              <p className="text-sm text-gray-600 mt-1">Recommended</p>
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {Array.from({ length: Math.ceil(testimonials.length / 3) }).map((_, slideIndex) => (
                <div key={slideIndex} className="min-w-full">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-2">
                    {testimonials.slice(slideIndex * 3, slideIndex * 3 + 3).map((testimonial) => (
                      <div
                        key={testimonial.id}
                        className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                      >
                        {/* Header */}
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-14 h-14 rounded-full overflow-hidden flex items-center justify-center bg-gray-100">
                              <img
                                src={testimonial.avatar}
                                alt={testimonial.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                                {testimonial.verified && (
                                  <i className="ri-verified-badge-fill text-cyan-500 text-lg" title="Verified Customer"></i>
                                )}
                              </div>
                              <p className="text-sm text-gray-500">{testimonial.location}</p>
                            </div>
                          </div>
                        </div>

                        {/* Rating */}
                        <div className="flex items-center justify-between mb-4">
                          {renderStars(testimonial.rating)}
                          <span className="text-sm text-gray-500">{testimonial.date}</span>
                        </div>

                        {/* Review Text */}
                        <p className="text-gray-700 leading-relaxed text-sm">
                          {testimonial.review}
                        </p>

                        {/* Facebook Icon */}
                        <div className="mt-4 pt-4 border-t border-gray-100">
                          <div className="flex items-center gap-2 text-gray-400">
                            <i className="ri-facebook-circle-fill text-xl"></i>
                            <span className="text-xs">Posted on Facebook</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          {testimonials.length > 3 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-cyan-400 hover:text-white transition-all duration-300 cursor-pointer"
                aria-label="Previous testimonials"
              >
                <i className="ri-arrow-left-s-line text-2xl"></i>
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-cyan-400 hover:text-white transition-all duration-300 cursor-pointer"
                aria-label="Next testimonials"
              >
                <i className="ri-arrow-right-s-line text-2xl"></i>
              </button>
            </>
          )}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="https://www.facebook.com/dd8australia/reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-cyan-400 text-slate-900 px-8 py-4 rounded-full font-semibold hover:bg-cyan-500 transition-all duration-300 hover:shadow-lg whitespace-nowrap cursor-pointer"
          >
            <i className="ri-facebook-circle-fill text-xl"></i>
            <span>Read More Reviews on Facebook</span>
            <i className="ri-arrow-right-line text-xl"></i>
          </a>
        </div>
      </div>
    </section>
  );
}
