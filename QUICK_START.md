# 🚀 Quick Start Guide - Evnity Backend

Get your Evnity backend up and running in 5 minutes!

## ⚡ Prerequisites

Make sure you have:

- ✅ Node.js (v14 or higher) - [Download](https://nodejs.org/)
- ✅ MongoDB (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)
- ✅ Git - [Download](https://git-scm.com/)

## 🎯 5-Minute Setup

### Step 1: Start MongoDB (1 minute)

**Windows:**

```powershell
# Open PowerShell as Administrator and run:
mongod
```

**Alternative: MongoDB Compass**

- Open MongoDB Compass
- Click "Connect" (it will start MongoDB automatically)

### Step 2: Install Backend Dependencies (1 minute)

Dependencies are already installed! If needed:

```powershell
cd "d:\Event Management\backend"
npm install
```

### Step 3: Configure Email (2 minutes)

**For Gmail:**

1. **Enable 2-Factor Authentication:**

   - Go to [Google Account](https://myaccount.google.com/)
   - Security → 2-Step Verification → Turn On

2. **Generate App Password:**

   - Security → 2-Step Verification → App passwords
   - Select "Mail" and "Windows Computer"
   - Copy the 16-character password

3. **Update .env file:**
   - Open `backend\.env`
   - Set these values:
   ```env
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASSWORD=your_16_char_app_password
   ```

**Email configuration is OPTIONAL for testing** - the backend will work without it, but OTP emails won't be sent. Check server logs for OTP codes during development.

### Step 4: Create Admin Account (1 minute)

```powershell
cd "d:\Event Management\backend"
npm run create-admin
```

Follow the prompts:

- Press Enter for default values
- Or enter custom admin details

**Default Admin:**

- Email: admin@evnity.com
- Password: Admin@123456

### Step 5: Start Backend Server (30 seconds)

```powershell
npm run dev
```

You should see:

```
🚀 Evnity Backend Server Started!
📡 Server running in development mode
🌐 Port: 5000
✅ MongoDB Connected: localhost
```

## ✅ Verify Installation

Open your browser or use curl:

### Health Check

```
http://localhost:5000/health
```

Expected response:

```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### Test Registration

**Using Browser/Postman:**

```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com",
  "password": "Test123",
  "phone": "03001234567",
  "city": "Lahore",
  "role": "customer"
}
```

**Using PowerShell:**

```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" -Method POST -ContentType "application/json" -Body '{"name":"Test User","email":"test@example.com","password":"Test123","phone":"03001234567","city":"Lahore","role":"customer"}'
```

**Using curl:**

```bash
curl -X POST http://localhost:5000/api/auth/register -H "Content-Type: application/json" -d "{\"name\":\"Test User\",\"email\":\"test@example.com\",\"password\":\"Test123\",\"phone\":\"03001234567\",\"city\":\"Lahore\",\"role\":\"customer\"}"
```

Expected response:

```json
{
  "success": true,
  "message": "Registration successful!...",
  "data": {
    "token": "eyJhbGc...",
    "user": {...}
  }
}
```

## 🎨 Start Frontend (Optional)

```powershell
cd "d:\Event Management\frontend"
npm install
npm run dev
```

Frontend will run at: `http://localhost:5174`

## 📝 Quick Test Checklist

Test all functionalities:

### 1. Register Account ✅

- Go to `http://localhost:5174/register/customer`
- Fill the form
- Submit
- Check server logs for OTP (if email not configured)

### 2. Verify OTP ✅

- Enter the OTP from logs/email
- Verify
- Should redirect to home

### 3. Login ✅

- Go to `http://localhost:5174/login`
- Enter credentials
- Login successful

### 4. Logout ✅

- Click logout button
- Redirected to login

### 5. Forgot Password ✅

- Click "Forgot password?"
- Enter email
- Check logs/email for reset link

## 🐛 Troubleshooting

### MongoDB Connection Error

```
❌ MongoDB Connection Error: connect ECONNREFUSED
```

**Solution:**

```powershell
# Start MongoDB
mongod

# Or use MongoDB Compass
```

### Port Already in Use

```
Error: listen EADDRINUSE :::5000
```

**Solution 1:** Kill the process using port 5000

```powershell
# Find process
netstat -ano | findstr :5000

# Kill process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

**Solution 2:** Change port in `.env`

```env
PORT=5001
```

### Email Not Sending

**Solution:**

- Check email credentials in `.env`
- Verify App Password is correct
- Check spam folder
- **For testing:** Check server logs for OTP codes

### Dependencies Error

**Solution:**

```powershell
cd "d:\Event Management\backend"
rm -r node_modules
rm package-lock.json
npm install
```

## 🔍 Check Server Logs

The server logs show important information:

```
🚀 Evnity Backend Server Started!
✅ MongoDB Connected: localhost
📧 OTP sent to test@example.com
📧 OTP for test@example.com: 123456  # <-- OTP code here
✅ Password reset email sent
```

## 📚 Next Steps

1. **Read Documentation:**

   - `backend/README.md` - Complete backend docs
   - `backend/TESTING_GUIDE.md` - Testing guide
   - `INTEGRATION_GUIDE.md` - Frontend integration

2. **Test All Features:**

   - Registration (Customer & Provider)
   - OTP Verification
   - Login
   - Logout
   - Forgot Password

3. **Explore API:**
   - Health check: `GET /health`
   - Register: `POST /api/auth/register`
   - Login: `POST /api/auth/login`
   - Verify OTP: `POST /api/auth/verify-otp`
   - [See all endpoints in README.md]

## 🎉 You're All Set!

Your Evnity backend is now running with:

- ✅ Authentication system
- ✅ OTP verification
- ✅ Password reset
- ✅ Security features
- ✅ Email notifications
- ✅ Database connected
- ✅ Admin account created

## 🔗 Important URLs

- **Backend API:** http://localhost:5000
- **Frontend:** http://localhost:5174
- **Health Check:** http://localhost:5000/health
- **API Docs:** See `backend/README.md`

## 💡 Tips

1. **Keep MongoDB Running:** The backend needs MongoDB to be running
2. **Check Logs:** Important info like OTPs appear in logs
3. **Use Postman:** For easy API testing
4. **Read Errors:** Error messages are helpful for debugging

## 📞 Need Help?

- Check `backend/README.md` for detailed docs
- Check `backend/TESTING_GUIDE.md` for testing
- Check `INTEGRATION_GUIDE.md` for frontend integration
- Review server logs for errors

---

**Happy Coding! 🚀**
