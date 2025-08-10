import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Heart, Minus, Plus, Shield, Truck, RotateCcw, ChevronDown, ChevronUp, Play, Award, Battery, Zap, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

const DroneEbikePage = () => {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [thumbnailStartIndex, setThumbnailStartIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState('Matte Black');
  const [selectedAccessory, setSelectedAccessory] = useState('');
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [openSections, setOpenSections] = useState<string[]>(['description']);
  const [showVideo, setShowVideo] = useState(false);

  const product = {
    name: "Buzz Drone E-Bike",
    subtitle: "The Future of Urban Mobility",
    price: 2499,
    originalPrice: 3299,
    rating: 4.9,
    reviews: 847,
    inStock: true,
    images: [
      "/2 copy.png",
      "/3 copy.png",
      "/4 copy.png",
      "/5 copy.png",
      "/6.png",
      "/7.png",
      "/8.png"
    ],
    colors: [
      { name: 'Matte Black', color: '#2D2D2D', price: 2499 },
      { name: 'Electric Blue', color: '#0066FF', price: 2599 },
      { name: 'Sunset Orange', color: '#FFA400', price: 2599 }
    ],
    accessories: [
      { name: 'Premium Helmet', price: 149 },
      { name: 'Security Lock', price: 89 },
      { name: 'Phone Mount', price: 39 },
      { name: 'LED Light Kit', price: 79 }
    ]
  };

  const specifications = [
    { label: 'Max Speed', value: '28 mph', icon: <Zap className="w-5 h-5" /> },
    { label: 'Range', value: '60 miles', icon: <Battery className="w-5 h-5" /> },
    { label: 'Weight', value: '52 lbs', icon: <Award className="w-5 h-5" /> },
    { label: 'Motor Power', value: '750W', icon: <Zap className="w-5 h-5" /> },
    { label: 'Battery', value: '48V 17.5Ah', icon: <Battery className="w-5 h-5" /> },
    { label: 'Frame', value: 'Aluminum Alloy', icon: <Shield className="w-5 h-5" /> }
  ];

  const features = [
    {
      title: "Advanced Drone Technology",
      description: "Integrated aerial capabilities for unique perspectives and enhanced security monitoring.",
      icon: "🚁"
    },
    {
      title: "Smart Navigation System",
      description: "GPS-enabled routing with real-time traffic updates and obstacle detection.",
      icon: "🗺️"
    },
    {
      title: "Long-Range Battery",
      description: "Up to 60 miles on a single charge with fast-charging capabilities.",
      icon: "🔋"
    },
    {
      title: "All-Terrain Ready",
      description: "Designed for city streets, mountain trails, and everything in between.",
      icon: "🏔️"
    }
  ];

  const reviews = [
    {
      name: "Alex M.",
      rating: 5,
      date: "1 week ago",
      text: "Absolutely incredible! The drone feature is a game-changer. Perfect for my daily commute and weekend adventures.",
      verified: true,
      location: "San Francisco, CA"
    },
    {
      name: "Sarah K.",
      rating: 5,
      date: "2 weeks ago",
      text: "Best investment I've made this year. The build quality is exceptional and the technology is mind-blowing.",
      verified: true,
      location: "Austin, TX"
    },
    {
      name: "Mike R.",
      rating: 5,
      date: "3 weeks ago",
      text: "The range is exactly as advertised. I've been using it for my 25-mile commute with no issues.",
      verified: true,
      location: "Portland, OR"
    }
  ];

  const toggleSection = (section: string) => {
    setOpenSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const handleBuyNow = () => {
    // Add item to cart
    addItem({
      name: product.name,
      price: 119, // Current discounted price
      quantity: quantity,
      image: product.images[0],
      variant: selectedColor
    });
    
    // Redirect to checkout page
    navigate('/checkout');
  };

  const currentPrice = product.colors.find(c => c.name === selectedColor)?.price || product.price;
  const accessoryPrice = selectedAccessory ? product.accessories.find(a => a.name === selectedAccessory)?.price || 0 : 0;
  const totalPrice = currentPrice + accessoryPrice;

  const visibleThumbnails = 4; // Number of thumbnails to show at once
  const canScrollLeft = thumbnailStartIndex > 0;
  const canScrollRight = thumbnailStartIndex + visibleThumbnails < product.images.length;

  const scrollThumbnails = (direction: 'left' | 'right') => {
    if (direction === 'left' && canScrollLeft) {
      setThumbnailStartIndex(prev => Math.max(0, prev - 1));
      // Also navigate to previous main image
      setSelectedImage(prev => Math.max(0, prev - 1));
    } else if (direction === 'right' && canScrollRight) {
      setThumbnailStartIndex(prev => Math.min(product.images.length - visibleThumbnails, prev + 1));
      // Also navigate to next main image
      setSelectedImage(prev => Math.min(product.images.length - 1, prev + 1));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Product Images */}
          <div className="space-y-6">
            {/* Main Image */}
            <div className="relative aspect-square bg-white rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Thumbnail Images */}
            <div className="relative">
              <div className="flex items-center space-x-2">
                {/* Left Arrow */}
                <button
                  onClick={() => scrollThumbnails('left')}
                  disabled={!canScrollLeft}
                  className={`p-2 rounded-full transition-colors ${
                    canScrollLeft 
                      ? 'bg-white shadow-lg hover:bg-gray-50 text-gray-700' 
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <ChevronLeft size={20} />
                </button>

                {/* Thumbnail Container */}
                <div className="flex-1 overflow-hidden">
                  <div className="flex space-x-3">
                    {product.images
                      .slice(thumbnailStartIndex, thumbnailStartIndex + visibleThumbnails)
                      .map((image, displayIndex) => {
                        const actualIndex = thumbnailStartIndex + displayIndex;
                        return (
                          <button
                            key={actualIndex}
                            onClick={() => setSelectedImage(actualIndex)}
                            className={`flex-shrink-0 aspect-square bg-white rounded-xl overflow-hidden border-3 transition-all hover:scale-105 ${
                              selectedImage === actualIndex ? 'border-orange-400' : 'border-gray-200'
                            }`}
                            style={{ width: 'calc(25% - 9px)' }}
                          >
                            <img
                              src={image}
                              alt={`${product.name} ${actualIndex + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </button>
                        );
                      })}
                  </div>
                </div>

                {/* Right Arrow */}
                <button
                  onClick={() => scrollThumbnails('right')}
                  disabled={!canScrollRight}
                  className={`p-2 rounded-full transition-colors ${
                    canScrollRight 
                      ? 'bg-white shadow-lg hover:bg-gray-50 text-gray-700' 
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              {/* Badge Image */}
              {/* Dots Indicator */}
              <div className="flex justify-center mt-4 space-x-2">
                {product.images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      selectedImage === index ? 'bg-orange-400' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Specifications Grid */}
          </div>

          {/* Product Details */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="space-y-6">
                <div>
                  <h1 className="text-4xl font-bold text-gray-900 mb-6">Buzz Drone E-Bike</h1>
                  
                  {/* Key Specifications */}
                  <div className="bg-gray-50 rounded-2xl p-6 mb-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Key Specifications</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {specifications.map((spec, index) => (
                        <div key={index} className="flex items-center space-x-3 p-3 bg-white rounded-lg">
                          <div className="text-orange-500">{spec.icon}</div>
                          <div>
                            <div className="text-sm text-gray-600">{spec.label}</div>
                            <div className="font-semibold text-gray-900">{spec.value}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 mb-4">
                    <div className="flex items-center space-x-1">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={16} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                        ))}
                      </div>
                      <span className="text-gray-600 text-sm">({product.reviews} reviews)</span>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      product.inStock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {product.inStock ? '✓ In Stock' : 'Out of Stock'}
                    </span>
                    <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                      Limited Time: 70% OFF
                    </span>
                  </div>
                  <div className="flex items-center space-x-4 mb-6">
                    <span className="text-4xl font-bold text-gray-900">$119</span>
                    <span className="text-2xl text-gray-500 line-through">$900</span>
                  </div>
                </div>

                {/* Quantity Selection */}
                <div className="flex items-center space-x-6">
                  <span className="text-lg font-semibold text-gray-900">Quantity:</span>
                  <div className="flex items-center border-2 border-gray-300 rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 hover:bg-gray-100 transition-colors"
                    >
                      <Minus size={18} />
                    </button>
                    <span className="px-6 py-3 border-x-2 border-gray-300 min-w-[80px] text-center font-semibold">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-3 hover:bg-gray-100 transition-colors"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                </div>

                {/* Add to Cart & Wishlist */}
                <div className="flex space-x-4">
                  <button
                    onClick={handleBuyNow}
                    className="flex-1 bg-orange-500 text-white py-4 px-8 rounded-xl font-bold text-lg hover:bg-orange-600 transition-colors shadow-lg hover:shadow-xl"
                    disabled={!product.inStock}
                    style={{ backgroundColor: '#FFA400' }}
                  >
                    {product.inStock ? 'Buy Now - $119' : 'Out of Stock'}
                  </button>
                  <button
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    className={`p-4 rounded-xl border-2 transition-colors ${
                      isWishlisted 
                        ? 'border-red-400 bg-red-50 text-red-500' 
                        : 'border-gray-300 hover:border-gray-400 text-gray-600'
                    }`}
                  >
                    <Heart size={24} fill={isWishlisted ? "currentColor" : "none"} />
                  </button>
                </div>

                {/* Trust Badges */}
               {/* Payment Badge */}
               <div className="flex justify-center pt-6">
                 <img 
                   src="/Badge.png" 
                   alt="Secure Payment Badge" 
                   className="max-w-full h-auto"
                 />
               </div>

                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
                  <div className="flex items-center space-x-2">
                    <Shield className="text-green-500" size={20} />
                    <span className="text-sm text-gray-600">2-Year Warranty</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Truck className="text-blue-500" size={20} />
                    <span className="text-sm text-gray-600">Free Shipping</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RotateCcw className="text-orange-500" size={20} />
                    <span className="text-sm text-gray-600">90-Day Returns</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Buy Now Button */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg z-50 lg:hidden">
          <div className="max-w-md mx-auto flex items-center space-x-4">
            {/* Quantity Selector */}
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">Qty:</span>
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 hover:bg-gray-100 transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="px-3 py-2 border-x border-gray-300 min-w-[50px] text-center font-medium text-sm">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 hover:bg-gray-100 transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>
            
            {/* Buy Now Button */}
            <button
              onClick={handleBuyNow}
              className="flex-1 bg-orange-500 text-white py-3 px-6 rounded-xl font-bold text-base hover:bg-orange-600 transition-colors shadow-lg"
              disabled={!product.inStock}
              style={{ backgroundColor: '#FFA400' }}
            >
              {product.inStock ? 'Buy Now - $119' : 'Out of Stock'}
            </button>
          </div>
        </div>

        {/* Add bottom padding to prevent content overlap */}
        <div className="h-20 lg:hidden"></div>

        {/* Video Section */}
        <div className="mt-20">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">See It In Action</h2>
            <p className="text-xl text-gray-600">Watch the Buzz Drone E-Bike in action</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="relative aspect-video bg-gray-900 rounded-2xl overflow-hidden shadow-2xl">
              <iframe
                src="https://www.youtube.com/embed/bOKcQQNntxg?rel=0&modestbranding=1&showinfo=0"
                width="100%"
                height="100%"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                title="Buzz Drone E-Bike Demo"
                className="absolute inset-0"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Revolutionary Features</h2>
            <p className="text-xl text-gray-600">Experience the future of transportation</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Image Gallery Section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <p className="text-xl text-gray-600">See the Buzz Drone E-Bike from every angle</p>
          </div>
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="w-full">
              <img
                src="/1.png"
                alt="Buzz Drone E-Bike Image 1"
                className="w-full rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
                style={{ aspectRatio: '1974/570', objectFit: 'cover' }}
              />
            </div>
            <div className="w-full">
              <img
                src="/2.png"
                alt="Buzz Drone E-Bike Image 2"
                className="w-full rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
                style={{ aspectRatio: '1974/570', objectFit: 'cover' }}
              />
            </div>
            <div className="w-full">
              <img
                src="/3.png"
                alt="Buzz Drone E-Bike Image 3"
                className="w-full rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
                style={{ aspectRatio: '1974/570', objectFit: 'cover' }}
              />
            </div>
            <div className="w-full">
              <img
                src="/4.png"
                alt="Buzz Drone E-Bike Image 4"
                className="w-full rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
                style={{ aspectRatio: '1974/570', objectFit: 'cover' }}
              />
            </div>
            <div className="w-full">
              <img
                src="/5.png"
                alt="Buzz Drone E-Bike Image 5"
                className="w-full rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
                style={{ aspectRatio: '1974/570', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>

        {/* Product Information Sections */}
        <div className="mt-20 space-y-4">
          {/* Description */}
          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm">
            <button
              onClick={() => toggleSection('description')}
              className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
            >
              <h3 className="text-2xl font-bold text-gray-900">Product Description</h3>
              {openSections.includes('description') ? (
                <ChevronUp className="text-gray-500" size={24} />
              ) : (
                <ChevronDown className="text-gray-500" size={24} />
              )}
            </button>
            {openSections.includes('description') && (
              <div className="px-8 pb-8">
                <div className="prose prose-lg max-w-none text-gray-600">
                  <p className="mb-4">
                    The Buzz Drone E-Bike represents the pinnacle of modern transportation technology. Combining the convenience of an electric bicycle with cutting-edge drone capabilities, this revolutionary vehicle offers an unparalleled riding experience.
                  </p>
                  <p className="mb-4">
                    Built with premium aluminum alloy frame and equipped with a powerful 750W motor, the Buzz Drone delivers exceptional performance whether you're commuting through city streets or exploring off-road trails. The integrated drone system provides aerial reconnaissance, security monitoring, and unique photography opportunities.
                  </p>
                  <p>
                    With a range of up to 60 miles on a single charge and a top speed of 28 mph, this e-bike is perfect for daily commuting, weekend adventures, and everything in between. The smart navigation system ensures you always find the optimal route while the advanced safety features keep you protected.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Specifications */}
          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm">
            <button
              onClick={() => toggleSection('specifications')}
              className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
            >
              <h3 className="text-2xl font-bold text-gray-900">Technical Specifications</h3>
              {openSections.includes('specifications') ? (
                <ChevronUp className="text-gray-500" size={24} />
              ) : (
                <ChevronDown className="text-gray-500" size={24} />
              )}
            </button>
            {openSections.includes('specifications') && (
              <div className="px-8 pb-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-bold text-gray-900 mb-3">Motor & Performance</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Motor: 750W Brushless Hub Motor</li>
                      <li>• Max Speed: 28 mph (45 km/h)</li>
                      <li>• Range: Up to 60 miles (96 km)</li>
                      <li>• Climbing Angle: 25°</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-3">Battery & Charging</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Battery: 48V 17.5Ah Lithium-ion</li>
                      <li>• Charging Time: 4-6 hours</li>
                      <li>• Battery Life: 1000+ cycles</li>
                      <li>• Removable Battery: Yes</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-3">Frame & Design</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Frame: Aluminum Alloy 6061</li>
                      <li>• Weight: 52 lbs (23.6 kg)</li>
                      <li>• Max Load: 300 lbs (136 kg)</li>
                      <li>• Wheel Size: 26" x 4.0"</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-3">Drone Features</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li>• 4K Camera with Gimbal</li>
                      <li>• Flight Time: 25 minutes</li>
                      <li>• Control Range: 2 miles</li>
                      <li>• Auto Return Function</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Warranty */}
          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm">
            <button
              onClick={() => toggleSection('warranty')}
              className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
            >
              <h3 className="text-2xl font-bold text-gray-900">Warranty & Support</h3>
              {openSections.includes('warranty') ? (
                <ChevronUp className="text-gray-500" size={24} />
              ) : (
                <ChevronDown className="text-gray-500" size={24} />
              )}
            </button>
            {openSections.includes('warranty') && (
              <div className="px-8 pb-8">
                <div className="space-y-4 text-gray-600">
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">10-Year Frame Warranty</h4>
                    <p>We stand behind our premium aluminum frame with a comprehensive 10-year warranty against manufacturing defects.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">2-Year Electronics Warranty</h4>
                    <p>All electronic components including motor, battery, and drone system are covered for 2 years.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">90-Day Return Policy</h4>
                    <p>Not satisfied? Return your Buzz Drone within 90 days for a full refund, no questions asked.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">24/7 Customer Support</h4>
                    <p>Our expert support team is available around the clock to help with any questions or issues.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
            <div className="flex items-center justify-center space-x-2">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={24} fill="currentColor" />
                ))}
              </div>
              <span className="text-xl text-gray-600">4.9 out of 5 ({product.reviews} reviews)</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="font-bold text-gray-900">{review.name}</span>
                      {review.verified && (
                        <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                          ✓ Verified Purchase
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-2 mb-1">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={16} fill={i < review.rating ? "currentColor" : "none"} />
                        ))}
                      </div>
                      <span className="text-gray-500 text-sm">{review.date}</span>
                    </div>
                    <div className="flex items-center text-gray-500 text-sm">
                      <MapPin size={14} className="mr-1" />
                      {review.location}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DroneEbikePage;