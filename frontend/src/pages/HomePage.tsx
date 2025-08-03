import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Search, Users, Shield, CreditCard, Star, ArrowRight } from 'lucide-react';

const HomePage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>SweetMummy - Premium Escort Listings</title>
        <meta name="description" content="Find premium escorts in your area. Safe, verified, and professional escort services." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative container mx-auto px-4 py-20">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-shadow-lg">
              SweetMummy
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-shadow">
              Premium Escort Listings - Safe, Verified, Professional
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/search"
                className="btn-primary text-lg px-8 py-3 flex items-center justify-center gap-2"
              >
                <Search size={20} />
                Browse Listings
              </Link>
              <Link
                to="/register"
                className="btn-outline text-lg px-8 py-3 flex items-center justify-center gap-2 bg-white text-primary-600 hover:bg-gray-50"
              >
                <Users size={20} />
                Join as Escort
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose SweetMummy?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We provide a safe, secure, and professional platform for premium escort services
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Verified Profiles</h3>
              <p className="text-gray-600">
                All escorts are verified and approved by our team for your safety
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Secure Payments</h3>
              <p className="text-gray-600">
                Multiple payment options including M-PESA and card payments
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Premium Quality</h3>
              <p className="text-gray-600">
                Only the highest quality escorts with detailed profiles and photos
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold mb-3">Browse Listings</h3>
              <p className="text-gray-600">
                Search through verified escort profiles in your area
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold mb-3">Contact & Book</h3>
              <p className="text-gray-600">
                Contact your chosen escort and arrange your meeting
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold mb-3">Enjoy Service</h3>
              <p className="text-gray-600">
                Meet and enjoy premium escort services safely
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of satisfied clients and escorts on SweetMummy
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/search"
              className="btn-primary text-lg px-8 py-3 flex items-center justify-center gap-2 bg-white text-primary-600 hover:bg-gray-50"
            >
              Browse Now
              <ArrowRight size={20} />
            </Link>
            <Link
              to="/register"
              className="btn-outline text-lg px-8 py-3 flex items-center justify-center gap-2 border-white text-white hover:bg-white hover:text-primary-600"
            >
              Join as Escort
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer Info */}
      <section className="py-8 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm opacity-75">
            SweetMummy is a premium escort listing platform. All escorts are verified and of legal age.
            <br />
            Please ensure compliance with local laws and regulations.
          </p>
        </div>
      </section>
    </>
  );
};

export default HomePage; 