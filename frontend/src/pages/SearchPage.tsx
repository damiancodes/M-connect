import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Search, Filter, MapPin, Star, Eye } from 'lucide-react';

const SearchPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  // Mock data - replace with actual API data
  const escorts = [
    {
      id: 1,
      name: 'Sarah Johnson',
      age: 25,
      location: 'Nairobi, Westlands',
      rating: 4.8,
      reviews: 24,
      price: '5,000',
      photo: '/api/placeholder/300/400',
      verified: true,
      online: true
    },
    {
      id: 2,
      name: 'Maria Rodriguez',
      age: 23,
      location: 'Nairobi, Kilimani',
      rating: 4.9,
      reviews: 31,
      price: '6,000',
      photo: '/api/placeholder/300/400',
      verified: true,
      online: false
    },
    {
      id: 3,
      name: 'Lisa Chen',
      age: 27,
      location: 'Nairobi, Lavington',
      rating: 4.7,
      reviews: 18,
      price: '4,500',
      photo: '/api/placeholder/300/400',
      verified: false,
      online: true
    }
  ];

  return (
    <>
      <Helmet>
        <title>Search Escorts - SweetMummy</title>
      </Helmet>

      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          {/* Search Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Find Your Perfect Match</h1>
            
            {/* Search Bar */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search by name, services, or keywords..."
                  className="input pl-10 w-full"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <div className="flex-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MapPin className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Location (city, area)"
                  className="input pl-10 w-full"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
              
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="btn-outline flex items-center gap-2"
              >
                <Filter className="w-5 h-5" />
                Filters
              </button>
            </div>

            {/* Filters */}
            {showFilters && (
              <div className="mt-4 p-4 bg-white rounded-lg shadow">
                <div className="grid md:grid-cols-4 gap-4">
                  <div>
                    <label className="form-label">Age Range</label>
                    <select className="input">
                      <option>18-25</option>
                      <option>26-35</option>
                      <option>36-45</option>
                      <option>45+</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="form-label">Price Range</label>
                    <select className="input">
                      <option>Any Price</option>
                      <option>KSh 1,000 - 3,000</option>
                      <option>KSh 3,000 - 5,000</option>
                      <option>KSh 5,000+</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="form-label">Services</label>
                    <select className="input">
                      <option>All Services</option>
                      <option>Full Service</option>
                      <option>Massage</option>
                      <option>GFE</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="form-label">Verified Only</label>
                    <select className="input">
                      <option>All Profiles</option>
                      <option>Verified Only</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Results */}
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <p className="text-gray-600">
                Showing {escorts.length} results
              </p>
              <select className="input w-auto">
                <option>Sort by: Relevance</option>
                <option>Sort by: Price (Low to High)</option>
                <option>Sort by: Price (High to Low)</option>
                <option>Sort by: Rating</option>
                <option>Sort by: Distance</option>
              </select>
            </div>
          </div>

          {/* Escort Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {escorts.map((escort) => (
              <div key={escort.id} className="card hover:shadow-lg transition-shadow">
                <div className="relative">
                  <img
                    src={escort.photo}
                    alt={escort.name}
                    className="w-full h-64 object-cover rounded-t-lg"
                  />
                  <div className="absolute top-2 left-2 flex gap-1">
                    {escort.verified && (
                      <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded">
                        Verified
                      </span>
                    )}
                    {escort.online && (
                      <span className="bg-green-500 text-white text-xs px-2 py-1 rounded">
                        Online
                      </span>
                    )}
                  </div>
                  <div className="absolute top-2 right-2">
                    <button className="bg-white p-2 rounded-full shadow hover:bg-gray-50">
                      <Eye className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>
                
                <div className="card-body">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">{escort.name}</h3>
                      <p className="text-sm text-gray-600">{escort.age} years old</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary-600">KSh {escort.price}</p>
                      <p className="text-xs text-gray-500">per hour</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center mb-2">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium ml-1">{escort.rating}</span>
                      <span className="text-sm text-gray-500 ml-1">({escort.reviews})</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600 mb-3">
                    <MapPin className="w-4 h-4 mr-1" />
                    {escort.location}
                  </div>
                  
                  <div className="flex gap-2">
                    <button className="btn-primary flex-1 text-sm py-2">
                      View Profile
                    </button>
                    <button className="btn-outline text-sm py-2 px-3">
                      Contact
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-8">
            <button className="btn-outline px-8 py-3">
              Load More Results
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default SearchPage; 