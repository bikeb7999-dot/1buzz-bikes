import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Award, Users, Globe, Zap, Shield, Heart, Target } from 'lucide-react';

const AboutUsPage = () => {
  const [showVideo, setShowVideo] = useState(false);

  const stats = [
    { number: '50K+', label: 'Happy Customers' },
    { number: '15+', label: 'Years Experience' },
    { number: '100+', label: 'Countries Served' },
    { number: '99%', label: 'Customer Satisfaction' }
  ];

  const values = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Innovation First',
      description: 'We push the boundaries of what\'s possible in electric mobility, constantly innovating to bring you the future today.'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Quality Assured',
      description: 'Every product undergoes rigorous testing to ensure it meets our high standards for safety, durability, and performance.'
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Customer Focused',
      description: 'Your satisfaction is our priority. We listen, we care, and we deliver solutions that exceed expectations.'
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Sustainable Future',
      description: 'We\'re committed to creating eco-friendly transportation solutions that help build a cleaner, greener world.'
    }
  ];

  const team = [
    {
      name: 'Alex Rodriguez',
      role: 'CEO & Founder',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Visionary leader with 20+ years in electric vehicle innovation.'
    },
    {
      name: 'Sarah Chen',
      role: 'Head of Design',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Award-winning designer focused on user-centric product development.'
    },
    {
      name: 'Marcus Johnson',
      role: 'Chief Technology Officer',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Tech innovator specializing in drone integration and smart mobility.'
    },
    {
      name: 'Emma Thompson',
      role: 'Head of Sustainability',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Environmental advocate driving our green technology initiatives.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-900 to-black text-white py-20">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="About Us Hero"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-7xl font-bold mb-6">About @1BUZZBIKES</h1>
          <p className="text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto">
            Pioneering the future of electric mobility with innovative drone-integrated e-bikes that redefine urban transportation.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-gray-900 mb-2" style={{ color: '#FFA400' }}>
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                <p>
                  Founded in 2009, @1BUZZBIKES began with a simple vision: to revolutionize urban transportation through innovative electric mobility solutions. What started as a small team of passionate engineers has grown into a global leader in drone-integrated e-bikes.
                </p>
                <p>
                  Our breakthrough came when we successfully integrated drone technology with electric bicycles, creating the world's first commercially viable drone e-bike. This innovation opened up new possibilities for urban exploration, security, and transportation efficiency.
                </p>
                <p>
                  Today, we continue to push boundaries, combining cutting-edge technology with sustainable design to create products that don't just meet transportation needs – they inspire adventure and enable new ways of experiencing the world.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video bg-gray-900 rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/1149601/pexels-photo-1149601.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Our Story"
                  className="w-full h-full object-cover"
                />
                {!showVideo && (
                  <button
                    onClick={() => setShowVideo(true)}
                    className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 hover:bg-opacity-50 transition-all group"
                  >
                    <div className="bg-white rounded-full p-6 group-hover:scale-110 transition-transform">
                      <Play className="w-10 h-10 text-gray-900 ml-1" fill="currentColor" />
                    </div>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Mission & Vision</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Driving the future of sustainable transportation through innovation and excellence.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="flex items-center mb-6">
                <Target className="w-10 h-10 mr-4" style={{ color: '#FFA400' }} />
                <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed">
                To create innovative, sustainable transportation solutions that empower people to explore their world while reducing their environmental impact. We strive to make advanced mobility technology accessible to everyone.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="flex items-center mb-6">
                <Award className="w-10 h-10 mr-4" style={{ color: '#FFA400' }} />
                <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed">
                To be the global leader in drone-integrated electric mobility, setting new standards for innovation, quality, and sustainability in the transportation industry while inspiring a new generation of eco-conscious adventurers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do at @1BUZZBIKES.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-6" style={{ backgroundColor: '#FFA400', color: 'white' }}>
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The passionate innovators behind @1BUZZBIKES, dedicated to revolutionizing electric mobility.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="font-medium mb-3" style={{ color: '#FFA400' }}>{member.role}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-video bg-gray-900 rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/1149137/pexels-photo-1149137.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Technology Innovation"
                  className="w-full h-full object-cover"
                />
                <button className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 hover:bg-opacity-50 transition-all group">
                  <div className="bg-white rounded-full p-6 group-hover:scale-110 transition-transform">
                    <Play className="w-10 h-10 text-gray-900 ml-1" fill="currentColor" />
                  </div>
                </button>
              </div>
            </div>
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Innovation in Motion</h2>
              <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                <p>
                  Our research and development team works tirelessly to integrate cutting-edge drone technology with high-performance electric bicycles. Every component is designed and tested to deliver exceptional reliability and performance.
                </p>
                <p>
                  From our proprietary battery management systems to our advanced flight control algorithms, we develop everything in-house to ensure seamless integration and optimal performance.
                </p>
                <p>
                  The result is a product that doesn't just meet industry standards – it sets new ones, pushing the boundaries of what's possible in personal transportation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Join the Revolution?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Experience the future of transportation with @1BUZZBIKES. Discover our innovative drone e-bikes today.
          </p>
          <Link
            to="/drone-ebike"
            className="px-8 py-4 rounded-lg font-bold text-lg text-white transition-colors shadow-lg hover:shadow-xl"
            style={{ backgroundColor: '#FFA400' }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#E6930A'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#FFA400'}
          >
            Explore Our Products
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutUsPage;