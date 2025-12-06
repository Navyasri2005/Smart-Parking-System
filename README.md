# Smart Parking System

A modern web application for booking parking slots based on vehicle type. This system allows users to select their vehicle type (Car, Motorcycle, Truck, SUV) and book available parking slots accordingly.

## Features

- 🚗 **Vehicle Type Selection**: Choose from multiple vehicle types (Car, Motorcycle, Truck, SUV) with pricing
- 📍 **Enhanced Slot Visualization**: View all slots (available and occupied) with real-time status
- 💳 **Payment Integration**: Secure payment processing with multiple payment methods
  - Credit/Debit Card
  - UPI
  - Digital Wallet
- 📅 **Easy Booking**: Book a slot with vehicle details, owner information, and duration
- 💰 **Pricing System**: Dynamic pricing based on vehicle type ($2-$8 per hour)
- 📊 **Statistics Dashboard**: View total slots, available slots, booking statistics, and revenue
- 📜 **Payment History**: Track all payment transactions
- 🗑️ **Booking Management**: Cancel existing bookings with automatic refunds
- 🎨 **Modern UI**: Beautiful, responsive design with gradient backgrounds

## Tech Stack

- **Frontend**: React.js
- **Backend**: Node.js with Express
- **Data Storage**: JSON file-based storage
- **HTTP Client**: Axios

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Setup Steps

1. **Install root dependencies:**
   ```bash
   npm install
   ```

2. **Install server dependencies:**
   ```bash
   cd server
   npm install
   ```

3. **Install client dependencies:**
   ```bash
   cd ../client
   npm install
   ```

   Or use the convenience script:
   ```bash
   npm run install-all
   ```

## Running the Application

### Option 1: Run Both Server and Client Together

From the root directory:
```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend React app on `http://localhost:3000`

### Option 2: Run Separately

**Start the backend server:**
```bash
npm run server
# or
cd server
npm start
```

**Start the frontend (in a new terminal):**
```bash
npm run client
# or
cd client
npm start
```

## API Endpoints

- `GET /api/vehicle-types` - Get all vehicle types with pricing
- `GET /api/slots` - Get all parking slots (optional: `?vehicleType=car`)
- `GET /api/slots/available` - Get available slots (optional: `?vehicleType=car`)
- `POST /api/bookings` - Create a new booking (returns booking with total amount)
- `GET /api/bookings` - Get all bookings
- `DELETE /api/bookings/:id` - Cancel a booking (with refund if paid)
- `POST /api/payments` - Process payment for a booking
- `GET /api/payments` - Get all payment transactions
- `GET /api/payments/booking/:bookingId` - Get payment for a specific booking
- `GET /api/stats` - Get parking statistics including revenue

## Usage

1. Open the application in your browser (usually `http://localhost:3000`)
2. Select your vehicle type from the available options (pricing shown per hour)
3. View all parking slots for your vehicle type (available and occupied)
4. Click on an available slot to book it
5. Fill in the booking form with your details:
   - Vehicle Number
   - Owner Name
   - Phone Number
   - Booking Date
   - Duration (in hours) - Total price calculated automatically
6. Click "Proceed to Payment"
7. Complete payment using your preferred method:
   - Credit/Debit Card (with card number, holder name, expiry, CVV)
   - UPI ID
   - Digital Wallet
8. View your confirmed bookings in "My Bookings" section
9. View payment history by clicking "Show Payment History"
10. Cancel bookings if needed (automatic refund for paid bookings)

## Project Structure

```
Smart Parking System/
├── server/
│   ├── index.js          # Express server and API routes
│   ├── data.json         # Data storage (slots, bookings, vehicle types)
│   └── package.json      # Server dependencies
├── client/
│   ├── public/
│   │   └── index.html    # HTML template
│   ├── src/
│   │   ├── App.js        # Main React component
│   │   ├── App.css       # Styles
│   │   ├── index.js      # React entry point
│   │   └── index.css     # Global styles
│   └── package.json      # Client dependencies
├── package.json          # Root package.json with scripts
└── README.md            # This file
```

## Default Data

The system comes pre-configured with:
- **15 parking slots** across 2 floors
- **4 vehicle types** with pricing:
  - Car: $5/hour
  - Motorcycle: $2/hour
  - Truck: $8/hour
  - SUV: $6/hour
- Slots are distributed by vehicle type

## Payment Features

- **Secure Payment Processing**: Simulated payment gateway integration
- **Multiple Payment Methods**: Support for cards, UPI, and digital wallets
- **Automatic Pricing**: Dynamic calculation based on vehicle type and duration
- **Payment Status Tracking**: Real-time payment status for each booking
- **Refund Support**: Automatic refunds when bookings are cancelled
- **Transaction History**: Complete payment history with transaction IDs
- **Payment Validation**: Card number formatting and validation

## Future Enhancements

- User authentication and user accounts
- Real payment gateway integration (Stripe, PayPal, etc.)
- Email/SMS notifications
- Real-time updates using WebSockets
- Database integration (MongoDB/PostgreSQL)
- Admin dashboard
- Advanced parking analytics
- QR code generation for bookings
- Recurring bookings
- Parking time extensions

## License

ISC

