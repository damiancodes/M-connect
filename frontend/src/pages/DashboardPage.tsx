import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { 
  User, 
  Calendar, 
  DollarSign, 
  Eye, 
  Settings, 
  Camera, 
  MessageSquare,
  CreditCard,
  Bell
} from 'lucide-react';

const DashboardPage: React.FC = () => {
  // Mock data - replace with actual data from API
  const user = {
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    profileComplete: 75,
    subscriptionStatus: 'active',
    subscriptionExpiry: '2024-02-15',
    walletBalance: 2500,
    profileViews: 156,
    messages: 8,
    photos: 5,
    videos: 2
  };

  return (
    <>
      <Helmet>
        <title>Dashboard - SweetMummy</title>
      </Helmet>

      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600">Welcome back, {user.name}!</p>
          </div>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <div className="card">
              <div className="card-body">
                <div className="flex items-center">
                  <div className="bg-primary-100 p-3 rounded-full">
                    <DollarSign className="w-6 h-6 text-primary-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Wallet Balance</p>
                    <p className="text-2xl font-bold text-gray-900">KSh {user.walletBalance.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="card-body">
                <div className="flex items-center">
                  <div className="bg-green-100 p-3 rounded-full">
                    <Eye className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Profile Views</p>
                    <p className="text-2xl font-bold text-gray-900">{user.profileViews}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="card-body">
                <div className="flex items-center">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <MessageSquare className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">New Messages</p>
                    <p className="text-2xl font-bold text-gray-900">{user.messages}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="card-body">
                <div className="flex items-center">
                  <div className="bg-purple-100 p-3 rounded-full">
                    <Calendar className="w-6 h-6 text-purple-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Subscription</p>
                    <p className="text-lg font-bold text-gray-900">
                      {user.subscriptionStatus === 'active' ? 'Active' : 'Expired'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Profile Overview */}
            <div className="lg:col-span-2">
              <div className="card mb-6">
                <div className="card-header">
                  <h2 className="text-xl font-semibold text-gray-900">Profile Overview</h2>
                </div>
                <div className="card-body">
                  <div className="flex items-center mb-6">
                    <div className="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center">
                      <User className="w-10 h-10 text-gray-600" />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-semibold">{user.name}</h3>
                      <p className="text-gray-600">{user.email}</p>
                      <div className="mt-2">
                        <div className="flex items-center">
                          <div className="w-32 bg-gray-200 rounded-full h-2 mr-2">
                            <div 
                              className="bg-primary-600 h-2 rounded-full" 
                              style={{ width: `${user.profileComplete}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-600">{user.profileComplete}% Complete</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                      <Camera className="w-5 h-5 text-gray-600 mr-3" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{user.photos} Photos</p>
                        <p className="text-xs text-gray-600">Uploaded</p>
                      </div>
                    </div>

                    <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                      <Camera className="w-5 h-5 text-gray-600 mr-3" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{user.videos} Videos</p>
                        <p className="text-xs text-gray-600">Uploaded</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="card">
                <div className="card-header">
                  <h2 className="text-xl font-semibold text-gray-900">Quick Actions</h2>
                </div>
                <div className="card-body">
                  <div className="grid md:grid-cols-2 gap-4">
                    <Link
                      to="/profile"
                      className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <Settings className="w-6 h-6 text-primary-600 mr-3" />
                      <div>
                        <p className="font-medium text-gray-900">Edit Profile</p>
                        <p className="text-sm text-gray-600">Update your information</p>
                      </div>
                    </Link>

                    <Link
                      to="/subscription"
                      className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <CreditCard className="w-6 h-6 text-primary-600 mr-3" />
                      <div>
                        <p className="font-medium text-gray-900">Manage Subscription</p>
                        <p className="text-sm text-gray-600">Renew or upgrade plan</p>
                      </div>
                    </Link>

                    <Link
                      to="/media"
                      className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <Camera className="w-6 h-6 text-primary-600 mr-3" />
                      <div>
                        <p className="font-medium text-gray-900">Upload Media</p>
                        <p className="text-sm text-gray-600">Add photos and videos</p>
                      </div>
                    </Link>

                    <Link
                      to="/messages"
                      className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <MessageSquare className="w-6 h-6 text-primary-600 mr-3" />
                      <div>
                        <p className="font-medium text-gray-900">View Messages</p>
                        <p className="text-sm text-gray-600">Check your inbox</p>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Subscription Status */}
              <div className="card">
                <div className="card-header">
                  <h3 className="text-lg font-semibold text-gray-900">Subscription Status</h3>
                </div>
                <div className="card-body">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-gray-600">Status</span>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      user.subscriptionStatus === 'active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {user.subscriptionStatus === 'active' ? 'Active' : 'Expired'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-gray-600">Expires</span>
                    <span className="text-sm font-medium">{user.subscriptionExpiry}</span>
                  </div>
                  <Link
                    to="/subscription"
                    className="btn-primary w-full text-center"
                  >
                    Manage Subscription
                  </Link>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="card">
                <div className="card-header">
                  <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
                </div>
                <div className="card-body">
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">Profile viewed</p>
                        <p className="text-xs text-gray-600">2 hours ago</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">New message received</p>
                        <p className="text-xs text-gray-600">4 hours ago</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">Photo approved</p>
                        <p className="text-xs text-gray-600">1 day ago</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Notifications */}
              <div className="card">
                <div className="card-header">
                  <h3 className="text-lg font-semibold text-gray-900">Notifications</h3>
                </div>
                <div className="card-body">
                  <div className="space-y-3">
                    <div className="flex items-center p-3 bg-yellow-50 rounded-lg">
                      <Bell className="w-5 h-5 text-yellow-600 mr-3" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">Subscription Expiring</p>
                        <p className="text-xs text-gray-600">Renew before Feb 15</p>
                      </div>
                    </div>
                    <div className="flex items-center p-3 bg-blue-50 rounded-lg">
                      <MessageSquare className="w-5 h-5 text-blue-600 mr-3" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">New Message</p>
                        <p className="text-xs text-gray-600">From John Doe</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardPage; 