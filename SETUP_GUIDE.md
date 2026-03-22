# 📦 Evnity – Event Management Platform

## Complete Setup & Installation Guide

---

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Extract the Project](#extract-the-project)
3. [MongoDB Atlas Setup](#mongodb-atlas-setup)
4. [Cloudinary Setup (Image Uploads)](#cloudinary-setup)
5. [Gmail App Password Setup (Email/OTP)](#gmail-setup)
6. [Backend Setup](#backend-setup)
7. [Frontend Setup](#frontend-setup)
8. [Create Admin Account](#create-admin-account)
9. [Running the Application](#running-the-application)
10. [Accessing the App](#accessing-the-app)
11. [Troubleshooting](#troubleshooting)

---

## ✅ Prerequisites

Before starting, make sure you have the following installed on your computer:

### 1. Node.js (v18 or higher)

- Download from: **https://nodejs.org**
- Choose the **LTS (Long Term Support)** version
- After installing, open **Command Prompt** and verify:
  ```
  node --version
  npm --version
  ```
  You should see version numbers like `v18.x.x` and `10.x.x`

### 2. A Web Browser

- Google Chrome or Microsoft Edge (recommended)

### 3. A Text Editor (optional, for editing config files)

- **Notepad++** (free): https://notepad-plus-plus.org
- Or simply use Windows Notepad

---

## 📁 Extract the Project

1. **Right-click** the zip file you received
2. Click **"Extract All..."**
3. Choose a destination folder, e.g., `C:\Evnity`
4. Click **Extract**

After extraction you should see this structure:

```
Evnity/
├── backend/
├── frontend/
└── SETUP_GUIDE.md   ← this file
```

---

## 🍃 MongoDB Atlas Setup

MongoDB Atlas is a free cloud database. You need to create an account and get a connection string.

### Step 1 – Create a Free Account

1. Go to **https://www.mongodb.com/atlas**
2. Click **"Try Free"** and sign up with your email
3. After signing in, click **"Build a Database"**

### Step 2 – Create a Free Cluster

1. Select **"FREE"** (M0 Sandbox) tier
2. Choose a cloud provider (AWS is fine) and a region closest to you
3. Give your cluster a name (e.g., `evnity-cluster`)
4. Click **"Create"**
5. Wait 1–3 minutes for the cluster to be created

### Step 3 – Create a Database User

1. In the left sidebar, click **"Database Access"**
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication
4. Enter a username (e.g., `evnity_user`) and a strong password — **write these down, you'll need them**
5. Under "Built-in Role", select **"Atlas Admin"**
6. Click **"Add User"**

### Step 4 – Allow Network Access (Whitelist Your IP)

1. In the left sidebar, click **"Network Access"**
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (adds `0.0.0.0/0`)
4. Click **"Confirm"**

### Step 5 – Get Your Connection String

1. In the left sidebar, click **"Database"**
2. Click **"Connect"** next to your cluster
3. Choose **"Drivers"**
4. Select **Driver: Node.js**, **Version: 5.5 or later**
5. Copy the connection string — it looks like:
   ```
   mongodb+srv://evnity_user:<password>@evnity-cluster.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
6. Replace `<password>` with the password you set in Step 3
7. Add your database name before the `?`:
   ```
   mongodb+srv://evnity_user:YourPassword@evnity-cluster.xxxxx.mongodb.net/event_management?retryWrites=true&w=majority
   ```
8. **Save this full string** — you will paste it into the backend config

---

## ☁️ Cloudinary Setup

Cloudinary is used to store uploaded images (event photos, receipts, avatars). The free plan is sufficient.

### Step 1 – Create a Free Account

1. Go to **https://cloudinary.com**
2. Click **"Sign Up For Free"**
3. Fill in your details and verify your email

### Step 2 – Get Your API Credentials

1. After logging in, you land on the **Dashboard**
2. You will see three values — **write them all down**:
   - **Cloud Name** (e.g., `dhl5dc6xz`)
   - **API Key** (e.g., `936419857862555`)
   - **API Secret** (e.g., `-ST8h_SZlAvSPYqQiIc5ZXLVIiI`)

---

## 📧 Gmail Setup (Email & OTP)

The app sends OTP verification emails and password reset emails via Gmail.

### Step 1 – Enable 2-Step Verification on Gmail

1. Go to your Google Account: **https://myaccount.google.com**
2. Click **"Security"** in the left menu
3. Under "How you sign in to Google", click **"2-Step Verification"**
4. Follow the steps to enable it

### Step 2 – Create an App Password

1. Go to: **https://myaccount.google.com/apppasswords**
2. Under "App name", type `Evnity`
3. Click **"Create"**
4. Google will show you a **16-character password** like: `abcd efgh ijkl mnop`
5. **Copy this password immediately** (you won't see it again)

> ⚠️ This is NOT your Gmail login password. It's a special password just for this app.

---

## ⚙️ Backend Setup

### Step 1 – Open Command Prompt

- Press **Windows key + R**, type `cmd`, press **Enter**

### Step 2 – Navigate to the Backend Folder

```bash
cd C:\Evnity\backend
```

_(Replace `C:\Evnity` with wherever you extracted the project)_

### Step 3 – Install Dependencies

```bash
npm install
```

This will download all required packages. Wait for it to finish (may take 1–2 minutes).

### Step 4 – Create the Environment Configuration File

In the `backend` folder, you will find a file called `.env`. Open it with Notepad:

1. Open File Explorer, navigate to the `backend` folder
2. In the address bar, type `notepad .env` and press Enter
   - OR right-click `.env` → Open with → Notepad

You will see this file. Fill in ALL the values with your own details:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database — paste your MongoDB connection string here
MONGODB_URI=mongodb+srv://evnity_user:YourPassword@evnity-cluster.xxxxx.mongodb.net/event_management?retryWrites=true&w=majority

# JWT — keep this as-is or change to any long random string
JWT_SECRET=your_very_long_random_secret_key_at_least_32_characters
JWT_EXPIRE=7d

# Cloudinary — from your Cloudinary dashboard
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Email — your Gmail address and the App Password you created
EMAIL_SERVICE=gmail
EMAIL_USER=youremail@gmail.com
EMAIL_PASSWORD=abcd efgh ijkl mnop
EMAIL_FROM=youremail@gmail.com

# Frontend URL — do not change this for local use
FRONTEND_URL=http://localhost:5173,http://localhost:5174

# OTP Configuration
OTP_EXPIRE_MINUTES=10
```

3. **Save the file** (Ctrl + S) and close Notepad

---

## 🖥️ Frontend Setup

### Step 1 – Open a New Command Prompt Window

- Press **Windows key + R**, type `cmd`, press **Enter**

### Step 2 – Navigate to the Frontend Folder

```bash
cd C:\Evnity\frontend
```

### Step 3 – Install Dependencies

```bash
npm install --legacy-peer-deps
```

Wait for it to finish.

### Step 4 – Verify the Frontend Environment File

In the `frontend` folder, there is a `.env` file. It should contain:

```env
VITE_API_URL=http://localhost:5000/api
```

This is already configured correctly. No changes needed for local use.

---

## 👑 Create Admin Account

The admin account lets you manage users, approve providers, and oversee the platform.

### Step 1 – Make sure the backend `.env` is configured (done above)

### Step 2 – Run the Admin Creation Script

In the **backend** Command Prompt window, run:

```bash
npm run create-admin
```

### Step 3 – Follow the Prompts

The script will ask you to enter:

- Admin **Name** (e.g., `Admin`)
- Admin **Email** (e.g., `admin@evnity.com`)
- Admin **Password** (choose a strong password, e.g., `Admin@1234`)
- **Phone** number (e.g., `03001234567`)
- **City** (e.g., `Islamabad`)

Write down the email and password — you will use them to log in to the Admin Dashboard.

---

## 🚀 Running the Application

You need **two** Command Prompt windows open simultaneously — one for the backend and one for the frontend.

### Window 1 – Start the Backend

```bash
cd C:\Evnity\backend
npm run dev
```

✅ You should see:

```
✅ MongoDB Connected: evnity-cluster.xxxxx.mongodb.net
🚀 Server running in development mode
🌐 Port: 5000
🔗 URL: http://localhost:5000
```

If you see `❌ MongoDB Connection Error`, go to the [Troubleshooting](#troubleshooting) section.

### Window 2 – Start the Frontend

```bash
cd C:\Evnity\frontend
npm run dev
```

✅ You should see:

```
  VITE v6.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

---

## 🌐 Accessing the App

Open your browser and go to:

| Page                             | URL                               |
| -------------------------------- | --------------------------------- |
| **Main App (Customer/Provider)** | http://localhost:5173             |
| **Admin Login**                  | http://localhost:5173/admin/login |
| **Backend API Health Check**     | http://localhost:5000/health      |

### Default Accounts After Setup

| Role         | Login URL      | Credentials                                                 |
| ------------ | -------------- | ----------------------------------------------------------- |
| **Admin**    | `/admin/login` | The email & password you set when running `create-admin`    |
| **Customer** | `/login`       | Register a new account via `/register`                      |
| **Provider** | `/login`       | Register via `/register` → Provider → awaits admin approval |

---

## 🔧 Troubleshooting

### ❌ "MongoDB Connection Error: querySrv ENOTFOUND"

**Cause:** Cannot connect to MongoDB Atlas.

- Check your internet connection
- Log in to MongoDB Atlas and verify your cluster is **Active** (not paused)
- Go to **Network Access** and make sure `0.0.0.0/0` is in the IP whitelist
- Double-check the `MONGODB_URI` in `.env` — password must not contain `<` or `>` symbols

### ❌ "Cannot find module '...'"

**Cause:** Dependencies not installed.

- Run `npm install` again in the folder that has the error

### ❌ Frontend shows blank page or "Network Error"

**Cause:** Backend is not running or wrong URL.

- Make sure the backend terminal is still running (`npm run dev` in the backend folder)
- Check that `VITE_API_URL=http://localhost:5000/api` is in `frontend/.env`

### ❌ Emails (OTP) are not being received

**Cause:** Gmail credentials are wrong.

- Make sure you used an **App Password** (not your Gmail login password)
- Make sure 2-Step Verification is enabled on your Google account
- Check the `EMAIL_USER` and `EMAIL_PASSWORD` values in `backend/.env`

### ❌ Port already in use (EADDRINUSE)

**Cause:** Another process is using port 5000 or 5173.

- Close other terminal windows and try again
- Or change the port in `backend/.env` → `PORT=5001` and update `frontend/.env` → `VITE_API_URL=http://localhost:5001/api`

### ❌ Images not uploading

**Cause:** Cloudinary credentials are wrong.

- Double-check `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` in `backend/.env`

---

## 📞 Support

If you encounter any issues not covered here, contact the developer with:

1. A screenshot of the error message
2. Which step you were on when the error occurred

---

_Guide version: 1.0 — March 2026_
