# Ad Management System - Backend

A professional, scalable backend API for an Ad Management System built with Node.js, Express.js, PostgreSQL, and Sequelize ORM. Features a clean modular architecture with separate models, controllers, services, and routes for each domain.

## 📁 Project Structure

```
ad-backend/
│
├── backend/
│   ├── config/
│   │   ├── db.js                 # Database connection configuration
│   │   └── env.js                # Environment variables management
│   │
│   ├── middleware/
│   │   └── auth.middleware.js    # JWT authentication & authorization
│   │
│   ├── modules/                  # Feature modules with MVC pattern
│   │   ├── user/                 # User management
│   │   ├── ads/                  # Advertisement management
│   │   ├── theater/              # Theater management
│   │   ├── screens/              # Screen management
│   │   ├── booking/              # Booking management
│   │   ├── quotation/            # Quotation management
│   │   ├── payment/              # Payment management
│   │   └── reseller/             # Reseller management
│   │
│   ├── utils/
│   │   ├── otp.js                # OTP generation and validation
│   │   ├── qr.js                 # QR code generation
│   │   └── helpers.js            # Common helper functions
│   │
│   └── index.js                  # Application entry point
│
├── package.json                  # Project dependencies
├── .env                          # Environment configuration
└── README.md                     # This file
```

## 🏗️ Module Architecture

Each module follows a clean MVC-like pattern with 4 core files:

### Module Files:
- **`{module}.model.js`** - Sequelize ORM model definition with validation rules
- **`{module}.service.js`** - Business logic layer handling data operations
- **`{module}.controller.js`** - HTTP request/response handler
- **`{module}.route.js`** - API endpoint definitions

### Example: User Module
```
user/
├── user.model.js        # User table schema
├── user.service.js      # User business logic (create, update, delete)
├── user.controller.js   # Handle HTTP requests
└── user.route.js        # Define routes (/users, /users/:id, etc)
```

## 🚀 Quick Start

### Prerequisites
- Node.js v14+
- PostgreSQL 12+
- npm or yarn

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Configure environment variables:**
Edit `.env` file and update:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ad_management_system
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_secret_key
```

3. **Create PostgreSQL database:**
```sql
CREATE DATABASE ad_management_system;
```

4. **Start the server:**
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

Server will start on `http://localhost:5000`

## 📡 API Endpoints

### Base URL
- Development: `http://localhost:5000/api/v1`
- Production: `https://your-domain.com/api/v1`

### Available Modules

#### 👤 Users (`/users`)
- `POST /users/register` - Register new user
- `POST /users/login` - User login
- `GET /users` - Get all users (Admin only)
- `GET /users/:id` - Get user details
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user (Admin only)

#### 📢 Ads (`/ads`)
- `POST /ads` - Create advertisement
- `GET /ads` - Get all ads (with filters)
- `GET /ads/:id` - Get ad details
- `PUT /ads/:id` - Update ad
- `DELETE /ads/:id` - Delete ad

#### 🎬 Theaters (`/theaters`)
- `POST /theaters` - Create theater
- `GET /theaters` - Get all theaters (with city/state filters)
- `GET /theaters/:id` - Get theater details
- `PUT /theaters/:id` - Update theater
- `DELETE /theaters/:id` - Delete theater

#### 🎞️ Screens (`/screens`)
- `POST /screens` - Create screen
- `GET /screens` - Get all screens
- `GET /screens/theater/:theaterId` - Get screens by theater
- `GET /screens/:id` - Get screen details
- `PUT /screens/:id` - Update screen
- `DELETE /screens/:id` - Delete screen

#### 🎟️ Bookings (`/bookings`)
- `POST /bookings` - Create booking
- `GET /bookings` - Get all bookings
- `GET /bookings/user/my-bookings` - Get user's bookings
- `GET /bookings/:id` - Get booking details
- `PATCH /bookings/:id/status` - Update booking status
- `PATCH /bookings/:id/cancel` - Cancel booking

#### 💰 Quotations (`/quotations`)
- `POST /quotations` - Create quotation
- `GET /quotations` - Get all quotations
- `GET /quotations/:id` - Get quotation details
- `PUT /quotations/:id` - Update quotation
- `PATCH /quotations/:id/status` - Update quotation status
- `DELETE /quotations/:id` - Delete quotation

#### 💳 Payments (`/payments`)
- `POST /payments` - Create payment
- `GET /payments` - Get all payments
- `GET /payments/user/my-payments` - Get user's payments
- `GET /payments/:id` - Get payment details
- `PATCH /payments/:id/status` - Update payment status
- `PATCH /payments/:id/refund` - Process refund

#### 🤝 Resellers (`/resellers`)
- `POST /resellers` - Create reseller (Admin only)
- `GET /resellers` - Get all resellers (Admin only)
- `GET /resellers/:id` - Get reseller details
- `GET /resellers/email/:email` - Get reseller by email
- `PUT /resellers/:id` - Update reseller (Admin only)
- `DELETE /resellers/:id` - Delete reseller (Admin only)

## 🔐 Authentication

### JWT Token Flow
1. User registers/logs in via `/users/register` or `/users/login`
2. Server returns JWT token with 7-day expiry
3. Include token in subsequent requests:
```bash
Authorization: Bearer <your_jwt_token>
```

### Protected Routes
Most endpoints require authentication. Add the JWT token in the `Authorization` header.

### User Roles
- `admin` - Full system access
- `user` - Standard user with limited access
- `reseller` - Reseller with specific permissions

## 🛠️ Utility Functions

### OTP Management (`utils/otp.js`)
```javascript
const { generateOTP, generateOTPWithExpiry, isOTPValid } = require('./utils/otp');

// Generate 6-digit OTP
const otp = generateOTP(6);

// Generate with expiry (5 minutes)
const { otp, expiryTime } = generateOTPWithExpiry(6, 5);

// Validate OTP
const isValid = isOTPValid(otp, expiryTime);
```

### QR Code Generation (`utils/qr.js`)
```javascript
const { generateQRCodeDataURL, generateBookingQRCode } = require('./utils/qr');

// Generate QR code as data URL
const qrDataURL = await generateQRCodeDataURL('booking-data');

// Generate QR for booking
const bookingQR = await generateBookingQRCode(bookingData);
```

### Helper Functions (`utils/helpers.js`)
```javascript
const { 
  formatDate, 
  isValidEmail, 
  getPaginationMeta,
  isEmpty 
} = require('./utils/helpers');

// Validate email
isValidEmail('user@example.com'); // true

// Get pagination metadata
getPaginationMeta(100, 1, 10); // { total: 100, page: 1, ... }
```

## 📊 Database Schema

### Key Tables
- **users** - User accounts
- **ads** - Advertisements
- **theaters** - Theater information
- **screens** - Theater screens
- **bookings** - Seat bookings
- **quotations** - Ad quotations
- **payments** - Payment transactions
- **resellers** - Reseller information

All tables include timestamps (`createdAt`, `updatedAt`) for audit trails.

## 🔧 Available Scripts

```bash
# Start development server with auto-reload
npm run dev

# Start production server
npm start

# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Lint code
npm run lint

# Fix linting issues
npm run lint:fix
```

## 📦 Dependencies

### Core
- **express** - Web framework
- **sequelize** - ORM for Node.js
- **pg** - PostgreSQL client

### Security
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **helmet** - Security headers
- **cors** - CORS handling

### Utilities
- **dotenv** - Environment variables
- **qrcode** - QR code generation

## 🌐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment (development/production) | development |
| `PORT` | Server port | 5000 |
| `DB_HOST` | PostgreSQL host | localhost |
| `DB_PORT` | PostgreSQL port | 5432 |
| `DB_NAME` | Database name | ad_management_system |
| `DB_USER` | Database user | postgres |
| `DB_PASSWORD` | Database password | Required |
| `JWT_SECRET` | JWT signing secret | Required (change in production) |
| `JWT_EXPIRY` | Token expiry time | 7d |
| `CORS_ORIGIN` | CORS allowed origins | * |

## 📝 API Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description"
}
```

### Paginated Response
```json
{
  "success": true,
  "data": {
    "items": [ ],
    "pagination": {
      "total": 100,
      "page": 1,
      "limit": 10,
      "pages": 10
    }
  }
}
```

## 🐛 Error Handling

The application handles errors gracefully with appropriate HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## 🔄 Data Flow

1. **Client** makes HTTP request with data
2. **Router** receives request and routes to controller
3. **Controller** validates request and calls service
4. **Service** implements business logic and interacts with database
5. **Model** performs database operations via Sequelize
6. **Response** flows back through controller to client

## 📚 Best Practices

1. **Always use services** - Business logic goes in services, not controllers
2. **Validate input** - Validate all user input in controllers
3. **Use transactions** - For multi-step operations
4. **Error handling** - Always handle errors gracefully
5. **Pagination** - Use pagination for list endpoints
6. **Security** - Use helmet, CORS, JWT for security
7. **Logging** - Log important operations for debugging

## 🚢 Deployment

### Prerequisites
- PostgreSQL database on production server
- Node.js environment
- Environment variables configured

### Steps
1. Set `NODE_ENV=production` in `.env`
2. Install dependencies: `npm install --production`
3. Run database migrations
4. Start server: `npm start`

### Using PM2 (Process Manager)
```bash
npm install -g pm2
pm2 start backend/index.js --name "ad-backend"
pm2 save
pm2 startup
```

## 📄 License

MIT License - see LICENSE file for details

## 👥 Contributing

1. Create a feature branch
2. Make your changes
3. Add tests for new features
4. Submit a pull request

## 🆘 Support

For issues or questions:
1. Check existing issues on GitHub
2. Create a new issue with detailed description
3. Contact the development team

---

**Happy Coding!** 🎉
