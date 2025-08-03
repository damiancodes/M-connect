import React from 'react';
import { Helmet } from 'react-helmet-async';

const SubscriptionPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Subscription - SweetMummy</title>
      </Helmet>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Subscription Management</h1>
            <div className="card">
              <div className="card-body">
                <p className="text-gray-600">Subscription management page coming soon...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SubscriptionPage; 