import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ChevronDown, ChevronUp, Mail, Shield, Truck, Award, X, RotateCcw, Package } from 'lucide-react';

const HomePage = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [email, setEmail] = useState('');
  const [showSlider, setShowSlider] = useState(true);

  const products = [
    {
      id: 1,
      name: "Vitamin C Serum",
      price: 89,
      originalPrice: 129,
      image: "https://images.pexels.com/photos/3618627/pexels-photo-3618627.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 4.8,
      reviews: 234
    },
    {
      id: 2,
      name: "Hydrating Face Cream",
      price: 65,
      originalPrice: 85,
      image: "https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 4.9,
      reviews: 189
    },
    {
      id: 3,
      name: "Anti-Aging Eye Cream",
      price: 75,
      originalPrice: 95,
      image: "https://images.pexels.com/photos/3785147/pexels-photo-3785147.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 4.7,
      reviews: 156
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200",
      text: "Great bike, super comfortable seat. Has a lot of power and does great up hill.",
      rating: 5
    },
    {
      name: "Emma Davis",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200",
      text: "I test rode this bike at Oman and its more comfortable than my Lectric XP 2.",
      rating: 5
    },
    {
      name: "Maria Garcia",
      image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200",
      text: "Got this for christmas and has pretty good grip on harsh and slick trails, also isnt really affected by water",
      rating: 5
    }
  ];

  const faqs = [
    {
      question: "How far can the eBike go on a single charge?",
      answer: "The Buzz eBike offers a range of up to 60 miles on a single charge, depending on rider weight, terrain, and assist level. It's great for daily commutes, errands, or weekend rides."
    },
    {
      question: "How long does it take to fully charge the battery?",
      answer: "It typically takes around 3 to 4 hours to fully charge the battery using a standard outlet. The charger is included with the bike."
    },
    {
      question: "What kind of motor does it have, and how powerful is it?",
      answer: "The Buzz eBike comes with a 350-watt mid-drive motor, which provides smooth, efficient pedal assist. It's perfect for hills and longer rides with less strain."
    },
    {
      question: "Is the eBike street-legal and do I need a license?",
      answer: "Yes, the Buzz eBike is Class 1, making it street-legal in most areas without a license, insurance, or registration. It assists up to 20 mph and doesn't have a throttle."
    }
  ];

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter signup:', email);
    setEmail('');
  };

  return (
    <div className="space-y-8">
      {/* Promotional Slider */}
      {showSlider && (
        <section className="relative bg-gradient-to-r from-orange-500 to-red-600 overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://www.buzzbicycles.com/media/wysiwyg/Buzz-Drone-Giveaway-HPdesktop-june2025_1.jpg"
              alt="Drone Giveaway"
              className="w-full h-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-black bg-opacity-30"></div>
          </div>
          
          <button
            onClick={() => setShowSlider(false)}
            className="absolute top-4 right-4 z-20 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-colors"
          >
            <X size={20} />
          </button>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <h2 className="text-4xl lg:text-6xl font-bold text-white mb-4 drop-shadow-lg">
              Enter for your chance to charge up your summer!
            </h2>
            <h3 className="text-2xl lg:text-3xl font-semibold mb-8 drop-shadow-lg" style={{ color: '#FFA400' }}>
              Drone Giveaway
            </h3>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/drone-ebike" className="text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors shadow-lg" style={{ backgroundColor: '#FFA400' }} onMouseEnter={(e) => e.target.style.backgroundColor = '#E6930A'} onMouseLeave={(e) => e.target.style.backgroundColor = '#FFA400'}>
                Enter Now
              </Link>
              <Link to="/drone-ebike" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-black px-8 py-4 rounded-lg font-bold text-lg transition-colors">
                Learn More
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Trust Badges Section */}
      <section className="bg-white py-8 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {/* 90-Day Returns */}
            <div className="flex flex-col items-center text-center space-y-3 p-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <RotateCcw className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 text-sm lg:text-base">90-Day Returns</h3>
            </div>

            {/* 10-Year Frame Warranty */}
            <div className="flex flex-col items-center text-center space-y-3 p-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 text-sm lg:text-base">10-Year Frame Warranty</h3>
            </div>

            {/* Free Fast Shipping */}
            <div className="flex flex-col items-center text-center space-y-3 p-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <Truck className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 text-sm lg:text-base">Free Fast Shipping</h3>
            </div>

            {/* UL2849 Certified */}
            <div className="flex flex-col items-center text-center space-y-3 p-4">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <Award className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="font-semibold text-gray-900 text-sm lg:text-base">UL2849 Certified*</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Product Highlights */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-4xl font-bold text-gray-900">Best Sellers</h2>
            <p className="text-xl text-gray-600">
              Discover our most loved products trusted by thousands of customers.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map(product => (
              <Link key={product.id} to={`/product/${product.id}`} className="group">
                <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow">
                  <div className="relative overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Sale
                    </div>
                  </div>
                  <div className="p-6 space-y-3">
                    <h3 className="text-xl font-semibold text-gray-900">{product.name}</h3>
                    <div className="flex items-center space-x-2">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                        ))}
                      </div>
                      <span className="text-gray-600 text-sm">({product.reviews})</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-gray-900">${product.price}</span>
                      <span className="text-lg text-gray-500 line-through">${product.originalPrice}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-4xl font-bold text-gray-900">What Our Customers Say</h2>
          <p className="text-xl text-gray-600">
            Real results from real people who love our products.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex text-yellow-400 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-600 mb-4">"{testimonial.text}"</p>
              <div className="flex items-center space-x-3">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <span className="font-semibold text-gray-900">{testimonial.name}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-4xl font-bold text-gray-900">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Find answers to common questions about our products and services.
            </p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm">
                <button
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span className="font-semibold text-gray-900">{faq.question}</span>
                  {openFaq === index ? (
                    <ChevronUp className="text-gray-500" size={20} />
                  ) : (
                    <ChevronDown className="text-gray-500" size={20} />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-gradient-to-r from-blue-600 to-emerald-600 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Mail className="w-16 h-16 text-white mx-auto mb-6" />
          <h2 className="text-4xl font-bold text-white mb-4">Stay in the Loop</h2>
          <p className="text-xl text-blue-100 mb-8">
            Subscribe to our newsletter for exclusive offers, Ebike tips, and product updates.
          </p>
          <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
              required
            />
            <button
              type="submit"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default HomePage;