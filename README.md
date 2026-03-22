# 🎉 Evnity - Event Management Platform

> A comprehensive full-stack platform connecting customers with event organizers, service providers, and resource rental businesses in Pakistan.

[![Node.js](https://img.shields.io/badge/Node.js-v14+-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-19-blue.svg)](https://reactjs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-7+-green.svg)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Quick Start](#-quick-start)
- [Documentation](#-documentation)
- [Project Structure](#-project-structure)
- [User Roles](#-user-roles)
- [Screenshots](#-screenshots)
- [API Endpoints](#-api-endpoints)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌟 Overview

**Evnity** is a modern event management platform designed specifically for the Pakistani market. It connects three types of users:

- **Customers**: Find and book events, hire services, and rent resources
- **Providers**: List and manage events, services, and resources for rental
- **Admins**: Oversee platform operations, verify providers, and handle disputes

### Key Highlights

✨ **Complete Booking System** - From discovery to payment verification  
🔐 **Secure Authentication** - JWT-based with role-based access control  
💳 **Payment Verification** - Bank transfer receipt upload and verification  
⭐ **Review System** - Ratings and reviews with provider responses  
📱 **Responsive Design** - Works seamlessly on mobile and desktop  
🛡️ **Admin Dashboard** - Complete platform management and analytics  
🔔 **Real-time Notifications** - Stay updated on bookings, payments, and reviews  
🇵🇰 **Pakistani Localized** - Pakistani cities, phone formats, and currency

---

## 🚀 Features

### For Customers

- ✅ Browse events, services, and resources
- ✅ Advanced search and filtering
- ✅ Make bookings with custom requirements
- ✅ Upload payment receipts
- ✅ Leave reviews and ratings
- ✅ Submit and track complaints
- ✅ View booking history and status
- ✅ Manage personal profile

### For Providers

- ✅ Create and manage multiple listings
- ✅ Accept/reject booking requests
- ✅ Verify customer payments
- ✅ Respond to customer reviews
- ✅ Track earnings and analytics
- ✅ Manage availability calendar
- ✅ Upload portfolio images
- ✅ CNIC verification for trust

### For Admins

- ✅ Verify provider accounts
- ✅ Manage all users
- ✅ Handle complaints and disputes
- ✅ Monitor platform activity
- ✅ Process withdrawal requests
- ✅ View analytics and reports
- ✅ Content moderation
- ✅ Platform settings management

---

## 💻 Tech Stack

### Backend

- **Runtime**: Node.js 14+
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (jsonwebtoken)
- **Security**: Helmet, CORS, bcryptjs, express-rate-limit
- **Validation**: express-validator
- **File Upload**: Cloudinary, Multer
- **API Testing**: Postman/Thunder Client

### Frontend

- **Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM v7
- **Icons**: Lucide React
- **HTTP Client**: Fetch API
- **State**: React Hooks (useState, useEffect)

### DevOps & Tools

- **Version Control**: Git
- **Package Manager**: npm
- **Environment**: dotenv
- **Logging**: Morgan
- **Development**: Nodemon

---

## 🎯 Quick Start

### Prerequisites

Ensure you have the following installed:

- **Node.js** (v14 or higher)
- **MongoDB** (v4.4 or higher)
- **Git**
- **Code Editor** (VS Code recommended)

### Installation

#### 1. Clone the Repository

```bash
git clone https://github.com/HuzaizKhalid/EventManagementApp.git
cd EventManagementApp
```

#### 2. Setup Backend

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your credentials
# Required: MONGODB_URI, JWT_SECRET, Cloudinary credentials

# Create admin account
node createAdmin.js

# Start backend server
npm run dev
```

Backend will run on `http://localhost:5000`

#### 3. Setup Frontend

```bash
# Navigate to frontend (from root)
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with API URL (usually http://localhost:5000/api)

# Start frontend server
npm run dev
```

Frontend will run on `http://localhost:5174`

#### 4. Login as Admin

- Navigate to: `http://localhost:5174/login`
- **Email**: `admin@evnity.com`
- **Password**: `Admin@123456`
- **⚠️ Change password immediately after first login!**

---

## 📚 Documentation

Comprehensive documentation is available in the following files:

| Document                                                       | Description                            | Target Audience  |
| -------------------------------------------------------------- | -------------------------------------- | ---------------- |
| **[📖 Documentation Index](DOCUMENTATION_INDEX.md)**           | Central hub for all documentation      | Everyone         |
| **[🔄 Complete Workflow](COMPLETE_APPLICATION_WORKFLOW.md)**   | End-to-end user journeys for all roles | Everyone         |
| **[👨‍💼 Admin Guide](ADMIN_LOGIN_GUIDE.md)**                     | Admin setup, login, and operations     | Admins           |
| **[📡 API Documentation](backend/API_DOCS.md)**                | Complete API reference with examples   | Developers       |
| **[⚙️ Backend Setup](backend/SETUP_GUIDE.md)**                 | Backend installation and configuration | Backend Devs     |
| **[✅ Features Report](backend/BACKEND_COMPLETION_REPORT.md)** | Implementation status                  | Project Managers |
| **[🔐 Registration System](REGISTRATION_IMPLEMENTATION.md)**   | Registration with validation details   | Developers       |

**📌 Start Here**: [DOCUMENTATION_INDEX.md](DOCUMENTATION_INDEX.md)

---

## 📁 Project Structure

```
Event Management/
│
├── backend/                          # Backend API server
│   ├── config/                       # Configuration files
│   │   ├── db.js                     # MongoDB connection
│   │   └── cloudinary.js             # Cloudinary setup
│   ├── controllers/                  # Business logic
│   │   ├── authController.js         # Authentication
│   │   ├── userController.js         # User management
│   │   ├── eventController.js        # Event operations
│   │   ├── serviceController.js      # Service operations
│   │   ├── resourceController.js     # Resource operations
│   │   ├── bookingController.js      # Booking management
│   │   ├── complaintController.js    # Complaint handling
│   │   ├── reviewController.js       # Review system
│   │   └── notificationController.js # Notifications
│   ├── middleware/                   # Express middleware
│   │   ├── auth.js                   # JWT verification
│   │   ├── validation.js             # Input validation
│   │   ├── errorHandler.js           # Error handling
│   │   ├── rateLimiter.js            # Rate limiting
│   │   └── upload.js                 # File upload
│   ├── models/                       # MongoDB schemas
│   │   ├── User.js                   # User model
│   │   ├── Event.js                  # Event model
│   │   ├── Service.js                # Service model
│   │   ├── Resource.js               # Resource model
│   │   ├── Booking.js                # Booking model
│   │   ├── Complaint.js              # Complaint model
│   │   ├── Review.js                 # Review model
│   │   └── Notification.js           # Notification model
│   ├── routes/                       # API routes
│   │   ├── authRoutes.js             # Auth endpoints
│   │   ├── userRoutes.js             # User endpoints
│   │   ├── eventRoutes.js            # Event endpoints
│   │   ├── serviceRoutes.js          # Service endpoints
│   │   ├── resourceRoutes.js         # Resource endpoints
│   │   ├── bookingRoutes.js          # Booking endpoints
│   │   ├── complaintRoutes.js        # Complaint endpoints
│   │   ├── reviewRoutes.js           # Review endpoints
│   │   └── notificationRoutes.js     # Notification endpoints
│   ├── createAdmin.js                # Admin creation script ⭐
│   ├── resetAdminPassword.js         # Password reset script
│   ├── server.js                     # Entry point
│   ├── package.json                  # Dependencies
│   └── .env                          # Environment variables
│
├── frontend/                         # React frontend
│   ├── public/                       # Static assets
│   ├── src/
│   │   ├── assets/                   # Images, icons
│   │   ├── components/               # Reusable components
│   │   │   ├── Navbar.jsx            # Navigation bar
│   │   │   └── Footer.jsx            # Footer
│   │   ├── layouts/                  # Layout components
│   │   │   └── MainLayout.jsx        # Main layout
│   │   ├── pages/                    # Page components
│   │   │   ├── Home.jsx              # Landing page
│   │   │   ├── Login.jsx             # Login page
│   │   │   ├── RoleSelection.jsx     # Registration role selection
│   │   │   ├── CustomerRegister.jsx  # Customer registration
│   │   │   ├── ProviderRegister.jsx  # Provider registration
│   │   │   ├── Events.jsx            # Events listing
│   │   │   ├── EventDetail.jsx       # Event details
│   │   │   ├── Services.jsx          # Services listing
│   │   │   ├── ServiceDetail.jsx     # Service details
│   │   │   ├── Resources.jsx         # Resources listing
│   │   │   ├── ResourceDetail.jsx    # Resource details
│   │   │   ├── Bookings.jsx          # User bookings
│   │   │   ├── UploadReceipt.jsx     # Payment receipt upload
│   │   │   ├── Profile.jsx           # User profile
│   │   │   ├── Complaints.jsx        # Complaints page
│   │   │   ├── Notifications.jsx     # Notifications
│   │   │   ├── ProviderDashboard.jsx # Provider dashboard
│   │   │   ├── AdminDashboard.jsx    # Admin dashboard
│   │   │   └── NotFound.jsx          # 404 page
│   │   ├── App.jsx                   # Main app component
│   │   ├── main.jsx                  # Entry point
│   │   └── index.css                 # Global styles
│   ├── package.json                  # Dependencies
│   └── vite.config.js               # Vite configuration
│
└── Documentation/                    # All documentation files
    ├── DOCUMENTATION_INDEX.md        # Documentation hub ⭐
    ├── COMPLETE_APPLICATION_WORKFLOW.md # Full workflows ⭐⭐
    ├── ADMIN_LOGIN_GUIDE.md          # Admin guide ⭐
    └── REGISTRATION_IMPLEMENTATION.md # Registration details
```

---

## 👥 User Roles

### 1. Customer

Regular users who book events, services, or resources.

**Registration**: Automatic approval  
**Features**: Browse, book, review, complain  
**Verification**: Email and phone (optional)

### 2. Provider

Businesses offering events, services, or resources.

**Registration**: Requires admin approval  
**Features**: Create listings, manage bookings, verify payments  
**Verification**: CNIC and business details required  
**Commission**: Platform may charge commission (configurable)

### 3. Admin

Platform administrators who manage operations.

**Access**: Manual account creation via script  
**Features**: Full platform control  
**Responsibilities**: Verify providers, handle complaints, moderate content

---

## 📸 Screenshots

### Homepage

![Homepage](screenshots/homepage.png)

### Registration Flow

![Registration](screenshots/registration.png)

### Booking Process

![Booking](screenshots/booking.png)

### Admin Dashboard

![Admin Dashboard](screenshots/admin-dashboard.png)

_Note: Add actual screenshots to `/screenshots` folder_

---

## 🔌 API Endpoints

### Authentication

```
POST   /api/auth/register           Register new user
POST   /api/auth/login              User login
PUT    /api/auth/update-password    Change password
GET    /api/auth/me                 Get current user
```

### Events

```
GET    /api/events                  Get all events
GET    /api/events/:id              Get event details
POST   /api/events                  Create event (Provider)
PUT    /api/events/:id              Update event (Provider)
DELETE /api/events/:id              Delete event (Provider)
```

### Bookings

```
POST   /api/bookings                Create booking
GET    /api/bookings                Get user bookings
PUT    /api/bookings/:id/confirm    Confirm booking (Provider)
PUT    /api/bookings/:id/upload-receipt Upload payment (Customer)
PUT    /api/bookings/:id/verify-payment Verify payment (Provider)
```

**📡 Full API Reference**: [backend/API_DOCS.md](backend/API_DOCS.md)

---

## 🔐 Environment Variables

### Backend (.env)

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/event_management

# JWT
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Email (Optional)
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:5000/api
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
```

---

## 🧪 Testing

### Manual Testing

**Test Customer Flow:**

1. Register as customer
2. Browse events
3. Make a booking
4. Upload payment receipt
5. Leave a review

**Test Provider Flow:**

1. Register as provider
2. Wait for admin approval (or approve manually)
3. Create an event/service/resource
4. Accept a booking
5. Verify payment

**Test Admin Flow:**

1. Login as admin
2. Verify a provider
3. Handle a complaint
4. View analytics

### API Testing

Use Postman or Thunder Client with the collection in `/backend/API_DOCS.md`

---

## 🛡️ Security Features

- ✅ **JWT Authentication** - Secure token-based auth
- ✅ **Password Hashing** - bcrypt with 10 salt rounds
- ✅ **Rate Limiting** - Prevent brute force attacks
- ✅ **Input Validation** - express-validator on all inputs
- ✅ **XSS Protection** - Clean user inputs
- ✅ **MongoDB Sanitization** - Prevent NoSQL injection
- ✅ **CORS** - Configured for security
- ✅ **Helmet** - Secure HTTP headers
- ✅ **Role-Based Access** - Proper authorization

---

## 🚧 Roadmap

### Phase 1: Core Features (✅ Completed)

- [x] User authentication and authorization
- [x] Event/Service/Resource management
- [x] Booking system
- [x] Payment verification
- [x] Review system
- [x] Complaint management
- [x] Admin dashboard

### Phase 2: Enhancements (🔄 In Progress)

- [ ] Email notifications
- [ ] SMS notifications via local gateway
- [ ] Advanced search and filters
- [ ] Analytics dashboard
- [ ] Multi-language support (Urdu)

### Phase 3: Advanced Features (📋 Planned)

- [ ] Online payment integration (JazzCash, EasyPaisa)
- [ ] Real-time chat system
- [ ] Mobile applications (iOS & Android)
- [ ] AI-powered recommendations
- [ ] Video call integration
- [ ] Calendar synchronization

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/YourFeature`
3. **Commit changes**: `git commit -m 'Add YourFeature'`
4. **Push to branch**: `git push origin feature/YourFeature`
5. **Open a Pull Request**

### Contribution Guidelines

- Follow existing code style
- Write clear commit messages
- Add tests for new features
- Update documentation
- Ensure all tests pass

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Huzaiz Khalid**

- GitHub: [@HuzaizKhalid](https://github.com/HuzaizKhalid)
- Repository: [EventManagementApp](https://github.com/HuzaizKhalid/EventManagementApp)

---

## 🙏 Acknowledgments

- Express.js community
- React community
- MongoDB documentation
- Cloudinary for image hosting
- All open-source contributors

---

## 📞 Support

For support and queries:

- **Documentation**: See [DOCUMENTATION_INDEX.md](DOCUMENTATION_INDEX.md)
- **Issues**: Create an issue on GitHub
- **Email**: support@evnity.com (if configured)

---

## ⚡ Quick Commands

```bash
# Backend
cd backend
npm install              # Install dependencies
node createAdmin.js      # Create admin account
npm run dev              # Start development server

# Frontend
cd frontend
npm install              # Install dependencies
npm run dev              # Start development server

# Database
mongod                   # Start MongoDB
mongosh                  # MongoDB shell
```

---

## 📊 Project Statistics

- **Total Lines of Code**: ~15,000+
- **Backend Files**: 50+
- **Frontend Components**: 20+
- **API Endpoints**: 70+
- **Database Models**: 8
- **Documentation Pages**: 7

---

## 🎯 Project Status

**Current Version**: 1.0.0  
**Status**: ✅ Production Ready (Core Features)  
**Last Updated**: January 2025

---

<div align="center">

### ⭐ Star this repository if you find it helpful!

**Made with ❤️ in Pakistan**

[⬆ Back to Top](#-evnity---event-management-platform)

</div>
