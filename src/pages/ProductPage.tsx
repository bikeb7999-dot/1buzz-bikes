import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Heart, Minus, Plus, Shield, Truck, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';

const ProductPage = () => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState('30ml');
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [openSections, setOpenSections] = useState<string[]>(['description']);

  const product = {
    name: "Vitamin C Brightening Serum",
    price: 89,
    originalPrice: 129,
    rating: 4.8,
    reviews: 234,
    inStock: true,
    images: [
      "https://images.pexels.com/photos/3618627/pexels-photo-3618627.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/3785147/pexels-photo-3785147.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    variants: [
      { size: '15ml', price: 59 },
      { size: '30ml', price: 89 },
      { size: '50ml', price: 129 }
    ]
  };

  const relatedProducts = [
    {
      id: 2,
      name: "Hydrating Face Cream",
      price: 65,
      image: "https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=300",
      rating: 4.9
    },
    {
      id: 3,
      name: "Anti-Aging Eye Cream",
      price: 75,
      image: "https://images.pexels.com/photos/3785147/pexels-photo-3785147.jpeg?auto=compress&cs=tinysrgb&w=300",
      rating: 4.7
    },
    {
      id: 4,
      name: "Gentle Cleanser",
      price: 45,
      image: "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=300",
      rating: 4.6
    }
  ];

  const reviews = [
    {
      name: "Sarah M.",
      rating: 5,
      date: "2 weeks ago",
      text: "Amazing serum! I've noticed a significant improvement in my skin's brightness and texture. Will definitely repurchase.",
      verified: true
    },
    {
      name: "Emma K.",
      rating: 5,
      date: "1 month ago",
      text: "Love this vitamin C serum. It doesn't irritate my sensitive skin and gives a beautiful glow.",
      verified: true
    },
    {
      name: "Lisa R.",
      rating: 4,
      date: "6 weeks ago",
      text: "Good product overall. Takes a few weeks to see results but worth the wait. Nice packaging too.",
      verified: true
    }
  ];

  const toggleSection = (section: string) => {
    setOpenSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const handleAddToCart = () => {
    console.log('Added to cart:', { product: product.name, variant: selectedVariant, quantity });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div className="space-y-4">
          {/* Main Image */}
          <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden">
            <img
              src={product.images[selectedImage]}
              alt={product.name}
              className="w-full h-full object-cover cursor-zoom-in hover:scale-105 transition-transform duration-300"
            />
          </div>
          
          {/* Thumbnail Images */}
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`aspect-square bg-gray-100 rounded-lg overflow-hidden border-2 transition-colors ${
                  selectedImage === index ? 'border-blue-600' : 'border-transparent hover:border-gray-300'
                }`}
              >
                <img
                  src={image}
                  alt={`${product.name} ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center space-x-1">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                  ))}
                </div>
                <span className="text-gray-600 text-sm">({product.reviews} reviews)</span>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                product.inStock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>
            <div className="flex items-center space-x-3 mb-6">
              <span className="text-3xl font-bold text-gray-900">${product.price}</span>
              <span className="text-xl text-gray-500 line-through">${product.originalPrice}</span>
              <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-sm font-medium">
                31% OFF
              </span>
            </div>
          </div>

          {/* Variant Selection */}
          <div>
            <h3 className="text-sm font-medium text-gray-900 mb-3">Size</h3>
            <div className="flex space-x-3">
              {product.variants.map((variant) => (
                <button
                  key={variant.size}
                  onClick={() => setSelectedVariant(variant.size)}
                  className={`px-4 py-2 border rounded-lg font-medium transition-colors ${
                    selectedVariant === variant.size
                      ? 'border-blue-600 bg-blue-50 text-blue-600'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  {variant.size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity Selection */}
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-gray-900">Quantity:</span>
            <div className="flex items-center border border-gray-300 rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-2 hover:bg-gray-100 transition-colors"
              >
                <Minus size={16} />
              </button>
              <span className="px-4 py-2 border-x border-gray-300 min-w-[60px] text-center">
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

          {/* Add to Cart & Wishlist */}
          <div className="flex space-x-4">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              disabled={!product.inStock}
            >
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </button>
            <button
              onClick={() => setIsWishlisted(!isWishlisted)}
              className={`p-3 border rounded-lg transition-colors ${
                isWishlisted ? 'border-red-300 bg-red-50 text-red-600' : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
            </button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
            <div className="flex flex-col items-center text-center space-y-2">
              <Shield className="w-8 h-8 text-green-600" />
              <span className="text-xs text-gray-600">30-Day Guarantee</span>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <Truck className="w-8 h-8 text-blue-600" />
              <span className="text-xs text-gray-600">Free Shipping</span>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <RotateCcw className="w-8 h-8 text-purple-600" />
              <span className="text-xs text-gray-600">Easy Returns</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Information Sections */}
      <div className="mt-16 space-y-4">
        {/* Description */}
        <div className="border border-gray-200 rounded-lg">
          <button
            onClick={() => toggleSection('description')}
            className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
          >
            <h3 className="text-lg font-semibold text-gray-900">Description</h3>
            {openSections.includes('description') ? (
              <ChevronUp className="text-gray-500" size={20} />
            ) : (
              <ChevronDown className="text-gray-500" size={20} />
            )}
          </button>
          {openSections.includes('description') && (
            <div className="px-6 pb-6">
              <p className="text-gray-600 leading-relaxed">
                Our Vitamin C Brightening Serum is formulated with 20% L-Ascorbic Acid, the most potent and bioavailable form of Vitamin C. This powerful antioxidant serum helps brighten skin, reduce dark spots, and protect against environmental damage. Enhanced with Hyaluronic Acid for hydration and Vitamin E for additional antioxidant protection.
              </p>
            </div>
          )}
        </div>

        {/* Ingredients */}
        <div className="border border-gray-200 rounded-lg">
          <button
            onClick={() => toggleSection('ingredients')}
            className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
          >
            <h3 className="text-lg font-semibold text-gray-900">Ingredients</h3>
            {openSections.includes('ingredients') ? (
              <ChevronUp className="text-gray-500" size={20} />
            ) : (
              <ChevronDown className="text-gray-500" size={20} />
            )}
          </button>
          {openSections.includes('ingredients') && (
            <div className="px-6 pb-6">
              <p className="text-gray-600 leading-relaxed">
                <strong>Key Ingredients:</strong> L-Ascorbic Acid (20%), Hyaluronic Acid, Vitamin E (Tocopherol), Ferulic Acid, Glycerin, Aloe Vera Extract, Jojoba Oil, Rose Hip Oil.
              </p>
              <p className="text-gray-600 leading-relaxed mt-2">
                <strong>Full INCI:</strong> Aqua, L-Ascorbic Acid, Hyaluronic Acid, Tocopherol, Ferulic Acid, Glycerin, Aloe Barbadensis Leaf Extract, Simmondsia Chinensis Seed Oil, Rosa Canina Fruit Oil, Phenoxyethanol, Ethylhexylglycerin.
              </p>
            </div>
          )}
        </div>

        {/* How to Use */}
        <div className="border border-gray-200 rounded-lg">
          <button
            onClick={() => toggleSection('usage')}
            className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
          >
            <h3 className="text-lg font-semibold text-gray-900">How to Use</h3>
            {openSections.includes('usage') ? (
              <ChevronUp className="text-gray-500" size={20} />
            ) : (
              <ChevronDown className="text-gray-500" size={20} />
            )}
          </button>
          {openSections.includes('usage') && (
            <div className="px-6 pb-6">
              <ol className="text-gray-600 leading-relaxed list-decimal list-inside space-y-2">
                <li>Cleanse your face thoroughly</li>
                <li>Apply 2-3 drops to clean, dry skin</li>
                <li>Gently pat and spread evenly over face and neck</li>
                <li>Follow with moisturizer and sunscreen during the day</li>
                <li>Use once daily, preferably in the morning</li>
                <li>Start with every other day if you have sensitive skin</li>
              </ol>
            </div>
          )}
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Customer Reviews</h2>
        <div className="space-y-6">
          {reviews.map((review, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-semibold text-gray-900">{review.name}</span>
                    {review.verified && (
                      <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                        Verified Purchase
                      </span>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill={i < review.rating ? "currentColor" : "none"} />
                      ))}
                    </div>
                    <span className="text-gray-500 text-sm">{review.date}</span>
                  </div>
                </div>
              </div>
              <p className="text-gray-600">{review.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">You May Also Like</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {relatedProducts.map(product => (
            <Link key={product.id} to={`/product/${product.id}`} className="group">
              <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                <div className="aspect-square bg-gray-100 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 space-y-2">
                  <h3 className="font-semibold text-gray-900">{product.name}</h3>
                  <div className="flex items-center space-x-1">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                      ))}
                    </div>
                    <span className="text-gray-500 text-sm">({product.rating})</span>
                  </div>
                  <span className="text-lg font-bold text-gray-900">${product.price}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductPage;