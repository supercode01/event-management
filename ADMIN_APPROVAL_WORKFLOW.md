# Admin Approval Workflow Implementation Guide

## Overview

This document describes the complete admin approval workflow implementation. Users must now get admin approval AFTER email verification before they can access the application.

## What Changed

### 🔐 Authentication Flow Changes

#### Previous Flow:

1. User registers → 2. Verifies OTP → 3. **Full access granted** ❌

#### New Flow:

1. User registers → 2. Verifies OTP → 3. **Admin approval required** → 4. Access granted ✅

---

## Backend Changes

### 1. User Model (`backend/models/User.js`)

Added new fields for admin approval tracking:

```javascript
isApprovedByAdmin: {
  type: Boolean,
  default: false
},
adminApprovalStatus: {
  type: String,
  enum: ['pending', 'approved', 'rejected'],
  default: 'pending'
},
adminRejectionReason: String,
approvedBy: {
  type: mongoose.Schema.Types.ObjectId,
  ref: 'User'
},
approvedAt: Date
```

### 2. Auth Controller (`backend/controllers/authController.js`)

#### **Updated Registration:**

- Admins are auto-approved (`isApprovedByAdmin: true`)
- Customers and providers set to pending (`isApprovedByAdmin: false, adminApprovalStatus: 'pending'`)
- Registration message updated to inform users about admin approval requirement

#### **Updated Login:**

- Added email verification check (except for admins)
- **Added admin approval check (except for admins)**
- Returns specific error if account is pending or rejected
- Provides rejection reason if account was rejected

#### **New Admin Login Endpoint:**

```javascript
exports.adminLogin = async (req, res, next) => {
  // POST /api/auth/admin-login
  // Only allows users with role='admin' to login
  // Separate from regular user login
};
```

### 3. Admin Controller (`backend/controllers/adminController.js`) - NEW FILE

Complete user management API:

- `GET /api/admin/pending-users` - List all pending users
- `GET /api/admin/approved-users` - List all approved users
- `GET /api/admin/rejected-users` - List all rejected users
- `POST /api/admin/approve-user/:userId` - Approve a user
- `POST /api/admin/reject-user/:userId` - Reject a user (with reason)
- `GET /api/admin/user-stats` - Get statistics
- `PUT /api/admin/toggle-block/:userId` - Block/unblock users

### 4. Admin Routes (`backend/routes/adminRoutes.js`) - NEW FILE

All admin routes require:

- Authentication (`protect` middleware)
- Admin role (`authorize('admin')` middleware)
- Input validation

### 5. Auth Routes (`backend/routes/authRoutes.js`)

Added:

```javascript
router.post("/admin-login", authLimiter, loginValidation, validate, adminLogin);
```

### 6. Server (`backend/server.js`)

Added admin routes:

```javascript
app.use("/api/admin", require("./routes/adminRoutes"));
```

---

## Frontend Changes

### 1. Admin Login Page (`frontend/src/pages/AdminLogin.jsx`) - NEW FILE

**URL:** `/admin/login`

Features:

- Separate admin-specific login UI
- Calls `/api/auth/admin-login` endpoint
- Purple-themed design with security badge
- Warning about admin-only access
- Link back to regular login
- On success: redirects to `/admin/dashboard`

### 2. App Routes (`frontend/src/App.jsx`)

Added admin login route **outside** MainLayout:

```jsx
<Route path="/admin/login" element={<AdminLogin />} />
```

This gives admin login a clean, standalone interface.

### 3. Regular Login (`frontend/src/pages/Login.jsx`)

Already updated to:

- Call actual `/api/auth/login` API
- Handle approval status errors
- Display admin approval pending messages
- Role-based navigation

---

## API Endpoints Summary

### Authentication Endpoints

| Method | Endpoint                | Description        | Access    |
| ------ | ----------------------- | ------------------ | --------- |
| POST   | `/api/auth/register`    | Register new user  | Public    |
| POST   | `/api/auth/login`       | Regular user login | Public    |
| POST   | `/api/auth/admin-login` | Admin-only login   | Public    |
| POST   | `/api/auth/verify-otp`  | Verify email OTP   | Protected |

### Admin Endpoints (All require admin role)

| Method | Endpoint                          | Description             |
| ------ | --------------------------------- | ----------------------- |
| GET    | `/api/admin/pending-users`        | Get all pending users   |
| GET    | `/api/admin/approved-users`       | Get all approved users  |
| GET    | `/api/admin/rejected-users`       | Get all rejected users  |
| POST   | `/api/admin/approve-user/:userId` | Approve a user          |
| POST   | `/api/admin/reject-user/:userId`  | Reject a user           |
| GET    | `/api/admin/user-stats`           | Get approval statistics |
| PUT    | `/api/admin/toggle-block/:userId` | Block/unblock user      |

---

## User Journey Examples

### Customer/Provider Registration

1. **Register** → Email, password, phone, etc.

   - Response: "Registration successful! Please verify your email with the OTP. After verification, your account will be pending admin approval."

2. **Verify OTP** → Enter 6-digit code

   - Sets `isEmailVerified: true`
   - User remains in `adminApprovalStatus: 'pending'`

3. **Try to Login** → Email & password

   - ❌ Error: "Your account is pending admin approval. You will be notified once approved."
   - User cannot access features

4. **Admin Approves** → From admin dashboard

   - Sets `isApprovedByAdmin: true`
   - Sets `adminApprovalStatus: 'approved'`
   - Records `approvedBy` and `approvedAt`

5. **Login Again** → Email & password
   - ✅ Success: Full access granted

### Admin Registration

1. **Register** → With role: 'admin'

   - Automatically sets `isApprovedByAdmin: true`
   - Sets `adminApprovalStatus: 'approved'`

2. **Verify OTP** → Enter 6-digit code

   - Email verified

3. **Login via Admin Portal** → `/admin/login`
   - ✅ Success: Access to admin dashboard

---

## Testing Guide

### Test Regular User Flow

```bash
# 1. Register a customer
POST http://localhost:5000/api/auth/register
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "Test@123",
  "phone": "03001234567",
  "city": "Karachi",
  "role": "customer"
}

# 2. Verify OTP (from email)
POST http://localhost:5000/api/auth/verify-otp
Authorization: Bearer <token_from_registration>
{
  "otp": "123456"
}

# 3. Try to login (should fail with pending approval)
POST http://localhost:5000/api/auth/login
{
  "email": "test@example.com",
  "password": "Test@123"
}
# Expected: 403 error - "Your account is pending admin approval"
```

### Test Admin Login

```bash
# Login as admin
POST http://localhost:5000/api/auth/admin-login
{
  "email": "admin@evnity.com",
  "password": "Admin@123456"
}
```

### Test Admin Approval

```bash
# Get pending users
GET http://localhost:5000/api/admin/pending-users
Authorization: Bearer <admin_token>

# Approve a user
POST http://localhost:5000/api/admin/approve-user/<userId>
Authorization: Bearer <admin_token>

# Reject a user
POST http://localhost:5000/api/admin/reject-user/<userId>
Authorization: Bearer <admin_token>
{
  "reason": "Invalid business information provided"
}
```

---

## Admin Dashboard TODO

The existing `AdminDashboard.jsx` needs to be updated with approval management UI. Required features:

### Must Have:

- [ ] Pending users table with approve/reject buttons
- [ ] User statistics cards (pending, approved, rejected)
- [ ] Approve user confirmation dialog
- [ ] Reject user modal with reason textarea
- [ ] Real-time stats refresh after actions

### Current State:

The existing AdminDashboard has general stats but not approval-specific features. You can either:

**Option 1:** Create new `UserApproval.jsx` component and add tab in AdminDashboard

**Option 2:** Replace AdminDashboard with the approval-focused version

---

## Database Setup

### Create Admin Account

Run this script to create your first admin:

```bash
cd backend
node createAdmin.js
```

Default credentials:

- Email: `admin@evnity.com`
- Password: `Admin@123456`

### Reset Admin Password

If you forget admin password:

```bash
cd backend
node resetAdminPassword.js
```

---

## Environment Variables

Ensure these are set in `backend/.env`:

```env
FRONTEND_URL=http://localhost:5173
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=30d
```

Ensure this is set in `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

---

## Security Considerations

### ✅ Implemented:

- Separate admin login endpoint prevents regular users from accessing admin features
- Role-based authorization on all admin routes
- Admin approval required for all non-admin users
- Email verification required before approval consideration
- Rejection reasons stored for accountability

### 🔒 Recommended Additions:

- Email notifications when user is approved/rejected
- Admin activity logging (who approved/rejected whom)
- Rate limiting on approval actions
- Two-factor authentication for admin accounts

---

## Error Messages

### User Tries to Login Before Approval:

```json
{
  "success": false,
  "message": "Your account is pending admin approval. You will be notified once approved.",
  "needsAdminApproval": true,
  "approvalStatus": "pending"
}
```

### User Tries to Login After Rejection:

```json
{
  "success": false,
  "message": "Your account has been rejected. Reason: Invalid business information",
  "needsAdminApproval": true,
  "approvalStatus": "rejected"
}
```

### Non-Admin Tries Admin Login:

```json
{
  "success": false,
  "message": "Access denied. Admin access only."
}
```

---

## Migration Notes

### Existing Users in Database:

If you already have users in the database, they will have:

- `isApprovedByAdmin: undefined` (will be treated as `false`)
- `adminApprovalStatus: undefined` (will be treated as `'pending'`)

To auto-approve existing users, run this MongoDB query:

```javascript
db.users.updateMany(
  { isApprovedByAdmin: { $exists: false } },
  {
    $set: {
      isApprovedByAdmin: true,
      adminApprovalStatus: "approved",
      approvedAt: new Date(),
    },
  }
);
```

---

## Next Steps

1. **Test the implementation:**

   - Register new users
   - Verify admin approval requirement
   - Test admin login and approval flow

2. **Update AdminDashboard:**

   - Add user approval management UI
   - Integrate with admin APIs

3. **Add email notifications:**

   - Send email when user is approved
   - Send email when user is rejected (with reason)

4. **Enhance the workflow:**
   - Add admin notes for each user
   - Document verification upload for providers
   - Approval history tracking

---

## Support

If users report issues logging in after OTP verification:

1. Check if email is verified: `user.isEmailVerified`
2. Check approval status: `user.adminApprovalStatus`
3. If legitimate, approve manually via admin dashboard
4. If spam/invalid, reject with appropriate reason

---

## Files Modified/Created

### Backend:

- ✏️ `models/User.js` - Added approval fields
- ✏️ `controllers/authController.js` - Updated register, login, added adminLogin
- ✏️ `routes/authRoutes.js` - Added admin-login route
- ✏️ `server.js` - Added admin routes
- ✨ `controllers/adminController.js` - New file
- ✨ `routes/adminRoutes.js` - New file

### Frontend:

- ✏️ `App.jsx` - Added admin login route
- ✨ `pages/AdminLogin.jsx` - New file

### Documentation:

- ✨ `ADMIN_APPROVAL_WORKFLOW.md` - This file

---

**Implementation Status:** ✅ Complete and ready for testing

**Last Updated:** $(date)
