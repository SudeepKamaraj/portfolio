# Portfolio Contact Form with JWT Authentication

This portfolio includes a full-stack contact form system with JWT authentication for admin access to view submitted messages.

## 🏗️ Architecture

### Frontend
- **HTML/CSS/JavaScript** - Responsive portfolio website
- **Contact Form** - Async form submission with validation and notifications

### Backend
- **Node.js + Express.js** - RESTful API server
- **MongoDB** - Database for storing contacts and admin data
- **JWT** - JSON Web Token authentication for admin routes
- **bcryptjs** - Password hashing

## 📁 Project Structure

```
portfolio-responsive-complete-main/
├── index.html                          # Main portfolio page
├── assets/
│   ├── css/
│   │   └── styles.css                 # Styles including notification UI
│   ├── js/
│   │   └── main.js                    # Frontend logic with contact form handler
│   └── img/
└── server/                            # Backend API
    ├── server.js                      # Main server file
    ├── models/
    │   ├── Contact.js                 # Contact schema
    │   └── Admin.js                   # Admin schema
    ├── controllers/
    │   ├── contactController.js       # Contact CRUD operations
    │   └── authController.js          # Authentication logic
    ├── routes/
    │   ├── contactRoutes.js           # Contact endpoints
    │   └── authRoutes.js              # Auth endpoints
    ├── middleware/
    │   └── authMiddleware.js          # JWT verification
    ├── utils/
    │   └── seedAdmin.js               # Create initial admin
    ├── package.json
    └── .env.example
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Step 1: Install MongoDB
**Option A: Local MongoDB**
1. Download from https://www.mongodb.com/try/download/community
2. Install and start MongoDB service

**Option B: MongoDB Atlas (Cloud)**
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string

### Step 2: Backend Setup

```powershell
# Navigate to server directory
cd "d:\new port\portfolio-responsive-complete-main\server"

# Install dependencies
npm install

# Create .env file
Copy-Item .env.example .env

# Edit .env file with your configuration
notepad .env
```

### Step 3: Configure Environment Variables

Edit the `.env` file:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/portfolio
# For MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-min-32-characters
JWT_EXPIRE=30d

# Admin Credentials
ADMIN_USERNAME=sudeepk
ADMIN_EMAIL=23.sudeepk@gmail.com
ADMIN_PASSWORD=ChangeThisPassword123!
```

### Step 4: Create Initial Admin

```powershell
npm run seed
```

This creates an admin account with credentials from your `.env` file.

### Step 5: Start Backend Server

```powershell
# Development mode with auto-reload
npm run dev

# Or production mode
npm start
```

Server will run on `http://localhost:5000`

### Step 6: Update Frontend API URL

In [assets/js/main.js](assets/js/main.js), update the API URL:

```javascript
// For local development
const API_URL = 'http://localhost:5000/api';

// For production (after deployment)
// const API_URL = 'https://your-domain.com/api';
```

### Step 7: Open Portfolio

Open [index.html](index.html) in your browser or use Live Server extension in VS Code.

## 🔌 API Endpoints

### Public Endpoints

#### Submit Contact Form
```http
POST /api/contact/submit
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello, I'd like to connect!"
}

Response:
{
  "success": true,
  "message": "Thank you! Your message has been sent successfully.",
  "data": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2025-12-18T..."
  }
}
```

#### Admin Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "sudeepk",
  "password": "your-password"
}

Response:
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "data": {
    "id": "...",
    "username": "sudeepk",
    "email": "23.sudeepk@gmail.com",
    "role": "superadmin"
  }
}
```

### Protected Endpoints (Require JWT Token)

#### Get All Contacts
```http
GET /api/contact?status=unread&page=1&limit=10
Authorization: Bearer <your-jwt-token>

Response:
{
  "success": true,
  "count": 10,
  "total": 25,
  "totalPages": 3,
  "currentPage": 1,
  "data": [...]
}
```

#### Get Single Contact
```http
GET /api/contact/:id
Authorization: Bearer <your-jwt-token>
```

#### Update Contact Status
```http
PATCH /api/contact/:id/status
Authorization: Bearer <your-jwt-token>
Content-Type: application/json

{
  "status": "read"  // Options: "unread", "read", "replied"
}
```

#### Delete Contact
```http
DELETE /api/contact/:id
Authorization: Bearer <your-jwt-token>
```

## 🔒 Security Features

1. **JWT Authentication** - Secure token-based auth for admin routes
2. **Password Hashing** - bcrypt with salt rounds
3. **Input Validation** - Schema validation on all inputs
4. **CORS Protection** - Configured allowed origins
5. **Rate Limiting** - (Recommended to add in production)
6. **Request Sanitization** - Prevent NoSQL injection

## 🎨 Workflow Explanation

### Contact Form Submission Flow

```
User fills form → Frontend validates → POST to /api/contact/submit
                                              ↓
                                    Backend validates data
                                              ↓
                                    Save to MongoDB
                                              ↓
                                    Return success response
                                              ↓
                                    Show notification to user
```

### Admin Workflow

```
Admin login → Receives JWT token → Store token in localStorage/sessionStorage
                                              ↓
                        Use token in Authorization header for API calls
                                              ↓
                                    Access protected routes:
                                    - View all contacts
                                    - Mark as read/replied
                                    - Delete contacts
```

## 🛠️ Testing the API

### Using cURL

```powershell
# Submit contact form
curl -X POST http://localhost:5000/api/contact/submit `
  -H "Content-Type: application/json" `
  -d '{"name":"Test User","email":"test@example.com","message":"Hello!"}'

# Login
curl -X POST http://localhost:5000/api/auth/login `
  -H "Content-Type: application/json" `
  -d '{"username":"sudeepk","password":"your-password"}'

# Get contacts (replace TOKEN with actual JWT)
curl http://localhost:5000/api/contact `
  -H "Authorization: Bearer TOKEN"
```

### Using Postman

1. Import the API endpoints
2. For protected routes, add Authorization header:
   - Type: Bearer Token
   - Token: `<your-jwt-token>`

## 📱 Frontend Features

- **Real-time Validation** - Email format, required fields
- **Beautiful Notifications** - Success/error messages
- **Responsive Design** - Works on all devices
- **Loading States** - Button disabled during submission
- **Error Handling** - Network errors, server errors

## 🚀 Deployment

### Backend Deployment (Heroku/Railway/Render)

1. Create account on hosting platform
2. Connect GitHub repository
3. Set environment variables
4. Deploy

### Frontend Deployment (Netlify/Vercel/GitHub Pages)

1. Update API_URL to your deployed backend
2. Deploy static files

## 🔧 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/portfolio |
| JWT_SECRET | Secret key for JWT | min-32-character-secret-key |
| JWT_EXPIRE | Token expiration | 30d |
| ADMIN_USERNAME | Initial admin username | sudeepk |
| ADMIN_EMAIL | Initial admin email | 23.sudeepk@gmail.com |
| ADMIN_PASSWORD | Initial admin password | SecurePass123! |

## 📊 Database Schema

### Contact Schema
```javascript
{
  name: String (required, 2-100 chars),
  email: String (required, valid email),
  message: String (required, 10-1000 chars),
  status: String (enum: unread/read/replied),
  ipAddress: String,
  userAgent: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Admin Schema
```javascript
{
  username: String (required, unique),
  email: String (required, unique),
  password: String (hashed, required),
  role: String (enum: admin/superadmin),
  isActive: Boolean,
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

## 🎯 Future Enhancements

- [ ] Email notifications when contact form is submitted
- [ ] Admin dashboard UI
- [ ] Export contacts to CSV
- [ ] Reply to contacts via email
- [ ] Rate limiting on contact form
- [ ] Captcha integration
- [ ] File attachments support
- [ ] Real-time notifications with WebSockets

## 📞 Support

For issues or questions, contact:
- Email: 23.sudeepk@gmail.com
- GitHub: https://github.com/SudeepKamaraj
- LinkedIn: https://www.linkedin.com/in/sudeepkamaraj

## 📄 License

MIT License - Feel free to use this project for your portfolio!
