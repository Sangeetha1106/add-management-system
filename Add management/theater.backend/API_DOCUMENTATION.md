# API Documentation - Ad Management System

Complete API documentation with example requests and responses.

## Base URL
```
http://localhost:5000/api/v1
```

---

## 👤 User Module

### 1. Register User
**POST** `/users/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123",
  "phone": "9876543210"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "role": "user",
    "status": "active",
    "createdAt": "2024-03-27T10:30:00.000Z"
  }
}
```

---

### 2. Login User
**POST** `/users/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "9876543210",
      "role": "user",
      "status": "active"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### 3. Get All Users (Admin Only)
**GET** `/users?page=1&limit=10`

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "users": [
      {
        "id": "550e8400-e29b-41d4-a716-446655440000",
        "name": "John Doe",
        "email": "john@example.com",
        "phone": "9876543210",
        "role": "user",
        "status": "active"
      }
    ],
    "pagination": {
      "total": 50,
      "page": 1,
      "limit": 10,
      "pages": 5
    }
  }
}
```

---

### 4. Get User by ID
**GET** `/users/:id`

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "role": "user",
    "status": "active",
    "createdAt": "2024-03-27T10:30:00.000Z",
    "updatedAt": "2024-03-27T10:30:00.000Z"
  }
}
```

---

### 5. Update User
**PUT** `/users/:id`

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "name": "John Updated",
  "phone": "9999999999"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "User updated successfully",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "John Updated",
    "email": "john@example.com",
    "phone": "9999999999",
    "role": "user",
    "status": "active"
  }
}
```

---

## 📢 Ads Module

### 1. Create Advertisement
**POST** `/ads`

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "title": "Summer Movie Special",
  "description": "Promotional ad for summer movies",
  "budget": 50000.00,
  "startDate": "2024-06-01T00:00:00Z",
  "endDate": "2024-08-31T23:59:59Z"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Advertisement created successfully",
  "data": {
    "id": "660e8400-e29b-41d4-a716-446655440111",
    "title": "Summer Movie Special",
    "description": "Promotional ad for summer movies",
    "budget": "50000.00",
    "startDate": "2024-06-01T00:00:00.000Z",
    "endDate": "2024-08-31T23:59:59.000Z",
    "status": "draft",
    "userId": "550e8400-e29b-41d4-a716-446655440000",
    "createdAt": "2024-03-27T10:30:00.000Z"
  }
}
```

---

### 2. Get All Ads
**GET** `/ads?page=1&limit=10&status=active`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "ads": [
      {
        "id": "660e8400-e29b-41d4-a716-446655440111",
        "title": "Summer Movie Special",
        "budget": "50000.00",
        "status": "active",
        "startDate": "2024-06-01T00:00:00.000Z",
        "endDate": "2024-08-31T23:59:59.000Z"
      }
    ],
    "pagination": {
      "total": 25,
      "page": 1,
      "limit": 10,
      "pages": 3
    }
  }
}
```

---

## 🎬 Theater Module

### 1. Create Theater
**POST** `/theaters`

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "name": "PVR Cinemas Mumbai",
  "address": "123 High Street, Bandra",
  "city": "Mumbai",
  "state": "Maharashtra",
  "zipCode": "400050",
  "phone": "9876543210",
  "email": "pvr@example.com"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Theater created successfully",
  "data": {
    "id": "770e8400-e29b-41d4-a716-446655440222",
    "name": "PVR Cinemas Mumbai",
    "address": "123 High Street, Bandra",
    "city": "Mumbai",
    "state": "Maharashtra",
    "status": "active",
    "ownerUserId": "550e8400-e29b-41d4-a716-446655440000"
  }
}
```

---

### 2. Get Theaters by City
**GET** `/theaters?city=Mumbai&limit=10`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "theaters": [
      {
        "id": "770e8400-e29b-41d4-a716-446655440222",
        "name": "PVR Cinemas Mumbai",
        "city": "Mumbai",
        "state": "Maharashtra",
        "status": "active"
      }
    ],
    "pagination": {
      "total": 8,
      "page": 1,
      "limit": 10,
      "pages": 1
    }
  }
}
```

---

## 🎞️ Screens Module

### 1. Create Screen
**POST** `/screens`

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "screenNumber": "Screen A",
  "theaterId": "770e8400-e29b-41d4-a716-446655440222",
  "totalSeats": 250,
  "screenType": "3D"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Screen created successfully",
  "data": {
    "id": "880e8400-e29b-41d4-a716-446655440333",
    "screenNumber": "Screen A",
    "theaterId": "770e8400-e29b-41d4-a716-446655440222",
    "totalSeats": 250,
    "screenType": "3D",
    "status": "active"
  }
}
```

---

### 2. Get Screens by Theater
**GET** `/screens/theater/770e8400-e29b-41d4-a716-446655440222`

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "880e8400-e29b-41d4-a716-446655440333",
      "screenNumber": "Screen A",
      "totalSeats": 250,
      "screenType": "3D",
      "status": "active"
    },
    {
      "id": "880e8400-e29b-41d4-a716-446655440334",
      "screenNumber": "Screen B",
      "totalSeats": 200,
      "screenType": "2D",
      "status": "active"
    }
  ]
}
```

---

## 🎟️ Booking Module

### 1. Create Booking
**POST** `/bookings`

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "screenId": "880e8400-e29b-41d4-a716-446655440333",
  "theaterId": "770e8400-e29b-41d4-a716-446655440222",
  "bookingDate": "2024-04-15T18:00:00Z",
  "bookedSeats": ["A1", "A2", "A3"],
  "totalAmount": 750.00
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Booking created successfully",
  "data": {
    "id": "990e8400-e29b-41d4-a716-446655440444",
    "screenId": "880e8400-e29b-41d4-a716-446655440333",
    "theaterId": "770e8400-e29b-41d4-a716-446655440222",
    "bookingDate": "2024-04-15T18:00:00.000Z",
    "bookedSeats": ["A1", "A2", "A3"],
    "totalAmount": "750.00",
    "status": "pending",
    "userId": "550e8400-e29b-41d4-a716-446655440000"
  }
}
```

---

### 2. Get User's Bookings
**GET** `/bookings/user/my-bookings`

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "990e8400-e29b-41d4-a716-446655440444",
      "screenId": "880e8400-e29b-41d4-a716-446655440333",
      "bookingDate": "2024-04-15T18:00:00.000Z",
      "bookedSeats": ["A1", "A2", "A3"],
      "totalAmount": "750.00",
      "status": "confirmed"
    }
  ]
}
```

---

### 3. Cancel Booking
**PATCH** `/bookings/:id/cancel`

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Booking cancelled successfully",
  "data": {
    "id": "990e8400-e29b-41d4-a716-446655440444",
    "status": "cancelled"
  }
}
```

---

## 💰 Quotation Module

### 1. Create Quotation
**POST** `/quotations`

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "theaterId": "770e8400-e29b-41d4-a716-446655440222",
  "adsId": "660e8400-e29b-41d4-a716-446655440111",
  "price": 100000.00,
  "duration": 30,
  "numberOfScreens": 3,
  "validTill": "2024-04-30T23:59:59Z"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Quotation created successfully",
  "data": {
    "id": "aa0e8400-e29b-41d4-a716-446655440555",
    "theaterId": "770e8400-e29b-41d4-a716-446655440222",
    "adsId": "660e8400-e29b-41d4-a716-446655440111",
    "price": "100000.00",
    "duration": 30,
    "numberOfScreens": 3,
    "status": "draft",
    "validTill": "2024-04-30T23:59:59.000Z"
  }
}
```

---

## 💳 Payments Module

### 1. Create Payment
**POST** `/payments`

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "bookingId": "990e8400-e29b-41d4-a716-446655440444",
  "amount": 750.00,
  "paymentMethod": "credit_card",
  "transactionId": "TXN12345678"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Payment created successfully",
  "data": {
    "id": "bb0e8400-e29b-41d4-a716-446655440666",
    "bookingId": "990e8400-e29b-41d4-a716-446655440444",
    "amount": "750.00",
    "paymentMethod": "credit_card",
    "status": "pending",
    "transactionId": "TXN12345678"
  }
}
```

---

### 2. Update Payment Status
**PATCH** `/payments/:id/status`

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "status": "success",
  "transactionId": "TXN12345678"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Payment status updated successfully",
  "data": {
    "id": "bb0e8400-e29b-41d4-a716-446655440666",
    "status": "success",
    "transactionId": "TXN12345678"
  }
}
```

---

## 🤝 Reseller Module

### 1. Create Reseller (Admin Only)
**POST** `/resellers`

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "name": "Tech Sales Pvt Ltd",
  "email": "contact@techsales.com",
  "phone": "9876543210",
  "address": "456 Business Park, Delhi",
  "commissionRate": 5.5
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Reseller created successfully",
  "data": {
    "id": "cc0e8400-e29b-41d4-a716-446655440777",
    "name": "Tech Sales Pvt Ltd",
    "email": "contact@techsales.com",
    "phone": "9876543210",
    "commissionRate": "5.50",
    "status": "active"
  }
}
```

---

## Error Examples

### 400 - Bad Request
```json
{
  "success": false,
  "message": "Email and password are required"
}
```

### 401 - Unauthorized
```json
{
  "success": false,
  "message": "Invalid or expired token."
}
```

### 404 - Not Found
```json
{
  "success": false,
  "message": "User not found"
}
```

### 500 - Server Error
```json
{
  "success": false,
  "message": "Internal Server Error"
}
```

---

## Testing with cURL

### Example: Register User
```bash
curl -X POST http://localhost:5000/api/v1/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "securePassword123",
    "phone": "9876543210"
  }'
```

### Example: Login User
```bash
curl -X POST http://localhost:5000/api/v1/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "securePassword123"
  }'
```

### Example: Get User (with Auth)
```bash
curl -X GET http://localhost:5000/api/v1/users/550e8400-e29b-41d4-a716-446655440000 \
  -H "Authorization: Bearer <your_jwt_token>"
```

---

## Pagination

For list endpoints, use query parameters:
- `page` - Page number (default: 1)
- `limit` - Records per page (default: 10, max: 100)

**Example:**
```
GET /api/v1/users?page=2&limit=20
```

---

## Filtering

Filter options vary by endpoint:
- **Users:** `role`, `status`
- **Ads:** `status`, `userId`
- **Bookings:** `status`, `userId`, `screenId`, `theaterId`
- **Payments:** `status`, `paymentMethod`, `userId`

**Example:**
```
GET /api/v1/bookings?status=confirmed&page=1&limit=10
```

---

## Rate Limiting

Not implemented by default. Consider adding rate limiting for production:
```bash
npm install express-rate-limit
```

---

## WebSocket Support

Not included in base implementation. For real-time features, consider:
- Socket.io
- WebSocket library

---

For more details, see [README.md](./README.md)
