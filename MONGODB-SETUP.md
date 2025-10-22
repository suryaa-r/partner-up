# MongoDB Setup for Partner Up

## 🚨 Quick Fix

**Option 1: Use Setup Script**
```bash
# Double-click this file:
setup-mongodb.bat
```

**Option 2: Manual Setup**

### Install MongoDB Community Server
1. Download: https://www.mongodb.com/try/download/community
2. Install with default settings
3. Run: `mongod` in command prompt

### Or Use MongoDB Atlas (Cloud)
1. Go to: https://www.mongodb.com/atlas
2. Create free account
3. Create cluster
4. Get connection string
5. Update `.env` file:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/partner-up
```

## 🔧 Troubleshooting

**Error: "MongoDB connection failed"**
- Run `setup-mongodb.bat`
- Or install MongoDB Community Server
- Or use MongoDB Atlas cloud

**Error: "mongod not found"**
- Install MongoDB from official website
- Add MongoDB to system PATH

**Error: "Access denied"**
- Run command prompt as Administrator
- Or use local data directory

## ✅ Verify Connection

After setup, your app should show:
```
✅ MongoDB connected: localhost:27017
```

Instead of:
```
⚠️ MongoDB connection failed
```