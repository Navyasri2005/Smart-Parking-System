# Quick Start Guide

## Step 1: Install Dependencies (if not already done)

Open PowerShell or Command Prompt in the project root and run:

```bash
npm run install-all
```

Or install separately:
```bash
# Install server dependencies
cd server
npm install
cd ..

# Install client dependencies  
cd client
npm install
cd ..
```

## Step 2: Start the Servers

You need to start BOTH servers. Open TWO separate terminal windows:

### Terminal 1 - Backend Server:
```bash
cd server
node index.js
```

You should see: `Server is running on port 5000`

### Terminal 2 - Frontend Client:
```bash
cd client
npm start
```

Wait for the React app to compile (30-60 seconds). It will automatically open your browser at `http://localhost:3000`

## Alternative: Use the Batch File

Double-click `start.bat` in the project root. This will open two command windows, one for each server.

## Troubleshooting

### "This site can't be reached" Error

1. **Make sure BOTH servers are running:**
   - Backend on port 5000
   - Frontend on port 3000

2. **Check if ports are in use:**
   ```powershell
   netstat -ano | findstr ":5000"
   netstat -ano | findstr ":3000"
   ```

3. **Wait for React to compile:**
   - The first time `npm start` runs, it takes 30-60 seconds
   - Look for "Compiled successfully!" message

4. **Try accessing directly:**
   - Backend API: http://localhost:5000/api/vehicle-types
   - Frontend: http://localhost:3000

5. **Check for errors in the terminal windows:**
   - Look for any red error messages
   - Make sure all dependencies are installed

### Server Not Starting

- Make sure Node.js is installed: `node --version`
- Make sure all dependencies are installed
- Check the terminal for error messages

### Port Already in Use

If port 5000 or 3000 is already in use:
- Kill the process using the port
- Or change the port in `server/index.js` (line 9) and `client/package.json` (proxy setting)

## What to Expect

1. Backend server starts on port 5000
2. Frontend compiles and opens browser at port 3000
3. You'll see a beautiful parking system interface
4. Select a vehicle type to see available slots
5. Click on an available slot to book it

## Need Help?

Make sure:
- ✅ Node.js is installed (version 14 or higher)
- ✅ All dependencies are installed (`npm run install-all`)
- ✅ Both servers are running in separate terminals
- ✅ No firewall is blocking ports 3000 and 5000



