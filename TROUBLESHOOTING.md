# Troubleshooting Guide

## "This site can't be reached" Error

### Quick Fix

1. **Make sure BOTH servers are running:**
   - Backend server (port 5000)
   - Frontend server (port 3000)

2. **Check server status:**
   - Backend should show: `Server is running on port 5000`
   - Frontend should show: `Compiled successfully!`

### Step-by-Step Solution

#### Step 1: Start Backend Server
Open a terminal/PowerShell window and run:
```bash
cd server
node index.js
```
You should see: `Server is running on port 5000`

#### Step 2: Start Frontend Server
Open a **NEW** terminal/PowerShell window and run:
```bash
cd client
npm start
```
Wait 30-60 seconds for React to compile. You should see:
- `Compiled successfully!`
- `Local: http://localhost:3000`

#### Step 3: Open Browser
Go to: `http://localhost:3000`

### Common Issues

#### Issue 1: Only one server is running
**Solution:** You need BOTH servers running simultaneously in separate terminals.

#### Issue 2: Port already in use
**Error:** `EADDRINUSE: address already in use :::5000`

**Solution:**
```bash
# Find and kill the process using the port
# Windows PowerShell:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or restart your computer
```

#### Issue 3: React compilation errors
**Check:** Look at the terminal where `npm start` is running for error messages.

**Common fixes:**
- Delete `node_modules` and reinstall:
  ```bash
  cd client
  rm -rf node_modules
  npm install
  npm start
  ```

#### Issue 4: CORS errors in browser console
**Solution:** Make sure backend is running on port 5000 and has CORS enabled (already configured).

#### Issue 5: Proxy errors
**Error:** `Proxy error: Could not proxy request`

**Solution:** This is usually just for favicon.ico and can be ignored. If it affects API calls:
- Make sure backend is running
- Check `client/package.json` has: `"proxy": "http://localhost:5000"`

### Using the Batch File

Double-click `start.bat` in the project root. This will:
1. Start backend server in one window
2. Start frontend server in another window
3. Both will stay open

### Manual Verification

Test if servers are accessible:

**Backend:**
```bash
# Should return JSON data
curl http://localhost:5000/api/vehicle-types
```

**Frontend:**
- Open browser to `http://localhost:3000`
- Should see the parking system interface

### Still Not Working?

1. **Check Windows Firewall:**
   - Allow Node.js through firewall
   - Or temporarily disable firewall to test

2. **Check Antivirus:**
   - Some antivirus software blocks local servers
   - Add exception for Node.js

3. **Try different browser:**
   - Chrome, Firefox, Edge
   - Clear browser cache

4. **Check for errors:**
   - Browser console (F12 → Console tab)
   - Terminal windows for error messages
   - Network tab in browser DevTools

5. **Restart everything:**
   - Close all terminals
   - Restart your computer
   - Start servers again

### Quick Test Commands

```powershell
# Check if ports are in use
netstat -ano | findstr ":3000"
netstat -ano | findstr ":5000"

# Test backend API
Invoke-WebRequest -Uri "http://localhost:5000/api/vehicle-types"

# Test frontend
Invoke-WebRequest -Uri "http://localhost:3000"
```

### Need More Help?

1. Check the terminal output for specific error messages
2. Check browser console (F12) for JavaScript errors
3. Verify Node.js is installed: `node --version`
4. Verify npm is installed: `npm --version`

