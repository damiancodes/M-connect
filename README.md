# SweetMummy - Escort Listing Platform

A premium escort listing platform built with modern web technologies, featuring user dashboards, admin panels, subscription management, and automated listing expiry logic.

## 🚀 Features

### User Features
- **Secure Registration & Login**: Email/phone-based authentication with JWT
- **Profile Management**: Complete profile setup with photos, videos, and service details
- **Subscription System**: Monthly paid listings with automatic expiry
- **Wallet System**: Balance management for payments and subscriptions
- **Messaging**: Internal communication system (optional)
- **Content Moderation**: Admin approval for photos, videos, and profiles

### Admin Features
- **User Management**: View, edit, activate, and delete user profiles
- **Subscription Management**: Monitor expiry dates and send notifications
- **Payment Tracking**: View transaction history and wallet balances
- **Content Moderation**: Approve photos, videos, and service listings
- **Analytics Dashboard**: Monitor platform usage and revenue

### Technical Features
- **Real-time Notifications**: Email and SMS alerts for important events
- **Automated Expiry**: Cron jobs for subscription management
- **File Upload**: Secure photo and video upload with moderation
- **Payment Integration**: M-PESA and Stripe payment processing
- **Responsive Design**: Mobile-first approach with modern UI

## 🛠 Tech Stack

### Backend
- **Node.js** with TypeScript
- **Express.js** for API framework
- **PostgreSQL** for database
- **Redis** for caching and sessions
- **Knex.js** for database queries
- **JWT** for authentication
- **Multer** for file uploads
- **Nodemailer** for email notifications
- **Twilio** for SMS notifications
- **Stripe** for payment processing
- **M-PESA** for mobile payments

### Frontend
- **React.js** with TypeScript
- **React Router** for navigation
- **React Query** for state management
- **React Hook Form** for form handling
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Axios** for API calls

### Infrastructure
- **Docker** for containerization
- **Nginx** for reverse proxy
- **PostgreSQL** for database
- **Redis** for caching

## 📋 Prerequisites

- Docker and Docker Compose
- Node.js 18+ (for local development)
- Git

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd SweetMummy
```

### 2. Environment Setup
```bash
# Copy environment template
cp env.example .env

# Edit environment variables
nano .env
```

### 3. Start with Docker
```bash
# Build and start all services
docker-compose up --build

# Or run in background
docker-compose up -d --build
```

### 4. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **Health Check**: http://localhost:3001/health

## 🔧 Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Database Configuration
DATABASE_URL=postgresql://sweetmummy_user:sweetmummy_password@localhost:5432/sweetmummy
REDIS_URL=redis://localhost:6379

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d

# M-PESA Configuration
M_PESA_CONSUMER_KEY=your_mpesa_consumer_key
M_PESA_CONSUMER_SECRET=your_mpesa_consumer_secret
M_PESA_PASSKEY=your_mpesa_passkey
M_PESA_ENVIRONMENT=sandbox

# Stripe Configuration
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_stripe_webhook_secret
REACT_APP_STRIPE_PUBLIC_KEY=pk_test_your_stripe_public_key

# Email Configuration (SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_email_password

# SMS Configuration (Twilio)
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number

# App Configuration
NODE_ENV=development
PORT=3001
FRONTEND_URL=http://localhost:3000
```

## 📁 Project Structure

```
SweetMummy/
├── backend/                 # Node.js API server
│   ├── src/
│   │   ├── config/         # Database, Redis configs
│   │   ├── middleware/     # Auth, error handling
│   │   ├── routes/         # API routes
│   │   ├── utils/          # Utilities (email, cron)
│   │   └── index.ts        # Server entry point
│   ├── Dockerfile
│   └── package.json
├── frontend/               # React application
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom hooks
│   │   ├── utils/          # Utilities
│   │   └── App.tsx         # Main app component
│   ├── Dockerfile
│   └── package.json
├── database/               # Database scripts
│   └── init.sql           # Database schema
├── nginx/                  # Nginx configuration
│   └── nginx.conf
├── uploads/               # File uploads directory
├── docker-compose.yml     # Docker orchestration
├── env.example           # Environment template
└── README.md
```

## 🔄 Development Workflow

### Backend Development
```bash
cd backend
npm install
npm run dev
```

### Frontend Development
```bash
cd frontend
npm install
npm start
```

### Database Migrations
```bash
cd backend
npm run migrate
npm run seed
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 📊 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/verify/:token` - Email verification
- `POST /api/auth/forgot-password` - Password reset request
- `POST /api/auth/reset-password` - Password reset

### User Endpoints
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/wallet` - Get wallet balance
- `POST /api/users/wallet/topup` - Add funds to wallet

### Profile Endpoints
- `GET /api/profiles` - List all profiles (public)
- `GET /api/profiles/:id` - Get specific profile
- `POST /api/profiles` - Create profile
- `PUT /api/profiles/:id` - Update profile
- `DELETE /api/profiles/:id` - Delete profile

### Subscription Endpoints
- `GET /api/subscriptions` - Get user subscriptions
- `POST /api/subscriptions` - Create subscription
- `PUT /api/subscriptions/:id` - Update subscription
- `DELETE /api/subscriptions/:id` - Cancel subscription

### Payment Endpoints
- `POST /api/payments/mpesa` - M-PESA payment
- `POST /api/payments/stripe` - Stripe payment
- `GET /api/payments/history` - Payment history

### Admin Endpoints
- `GET /api/admin/users` - List all users
- `PUT /api/admin/users/:id` - Update user
- `DELETE /api/admin/users/:id` - Delete user
- `GET /api/admin/analytics` - Platform analytics

## 🔒 Security Features

- JWT authentication with refresh tokens
- Password hashing with bcrypt
- Rate limiting on API endpoints
- Input validation and sanitization
- CORS configuration
- Security headers with Helmet
- File upload restrictions
- SQL injection prevention with Knex.js

## 📱 Mobile Responsiveness

The platform is built with a mobile-first approach using Tailwind CSS, ensuring optimal experience across all devices.

## 🚀 Deployment

### Production Deployment
1. Set up a VPS (DigitalOcean, AWS, etc.)
2. Install Docker and Docker Compose
3. Configure environment variables for production
4. Set up SSL certificates
5. Run `docker-compose up -d --build`

### Environment Variables for Production
- Set `NODE_ENV=production`
- Use strong JWT secrets
- Configure production database
- Set up proper SMTP settings
- Configure payment gateway credentials

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🔄 Updates and Maintenance

- Regular security updates
- Database backups
- Performance monitoring
- Feature updates and bug fixes

---

**Note**: This is a premium escort listing platform. Ensure compliance with local laws and regulations regarding adult content and escort services. 