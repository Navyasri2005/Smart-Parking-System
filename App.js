import React, { useState, useEffect } from 'react';
import './App.css';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Static list of popular areas in Visakhapatnam (Vizag)
const VIZAG_PLACES = [
  'Dwaraka Nagar',
  'MVP Colony',
  'Madhurawada',
  'Rushikonda',
  'Siripuram',
  'Seethammadhara',
  'Gajuwaka',
  'NAD Junction',
  'Akkayyapalem',
  'Gopalapatnam',
  'Kothavalasa',
  'Yendada'
];

function App() {
  // Simple front-end only auth state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'
  const [authStage, setAuthStage] = useState('landing'); // 'landing' | 'form'
  const [authForm, setAuthForm] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [currentUser, setCurrentUser] = useState(null);

  const [vehicleTypes, setVehicleTypes] = useState([]);
  const [selectedVehicleType, setSelectedVehicleType] = useState('');
  const [allSlots, setAllSlots] = useState([]);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [payments, setPayments] = useState([]);
  const [stats, setStats] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [showPaymentHistory, setShowPaymentHistory] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [currentBooking, setCurrentBooking] = useState(null);
  const [vehicleDetailsSubmitted, setVehicleDetailsSubmitted] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    vehicleNumber: '',
    vehicleModel: '',
    ownerName: '',
    phoneNumber: '',
    bookingDate: '',
    duration: 1,
    place: ''
  });
  const [paymentForm, setPaymentForm] = useState({
    paymentMethod: 'card',
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: ''
  });

  useEffect(() => {
    fetchVehicleTypes();
    fetchStats();
    fetchBookings();
    fetchPayments();
  }, []);

  useEffect(() => {
    if (selectedVehicleType) {
      fetchAllSlots(selectedVehicleType);
      fetchAvailableSlots(selectedVehicleType);
    } else {
      setAllSlots([]);
      setAvailableSlots([]);
    }
  }, [selectedVehicleType]);

  const fetchVehicleTypes = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/vehicle-types`);
      setVehicleTypes(response.data);
    } catch (error) {
      console.error('Error fetching vehicle types:', error);
    }
  };

  const fetchAllSlots = async (vehicleType) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/slots`, {
        params: { vehicleType }
      });
      setAllSlots(response.data);
    } catch (error) {
      console.error('Error fetching slots:', error);
    }
  };

  const fetchAvailableSlots = async (vehicleType) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/slots/available`, {
        params: { vehicleType }
      });
      setAvailableSlots(response.data);
    } catch (error) {
      console.error('Error fetching available slots:', error);
    }
  };

  const fetchBookings = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/bookings`);
      setBookings(response.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
  };

  const fetchPayments = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/payments`);
      setPayments(response.data);
    } catch (error) {
      console.error('Error fetching payments:', error);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/stats`);
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleSlotSelect = (slot) => {
    if (!slot.isAvailable) return;
    setSelectedSlot(slot);
    setShowBookingForm(true);
    const today = new Date().toISOString().split('T')[0];
    setBookingForm({
      ...bookingForm,
      bookingDate: today
    });
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${API_BASE_URL}/bookings`, {
        slotId: selectedSlot.id,
        vehicleType: selectedVehicleType,
        ...bookingForm
      });
      
      setCurrentBooking(response.data);
      setShowBookingForm(false);
      setShowPaymentForm(true);
      setBookingForm({
        vehicleNumber: '',
        vehicleModel: '',
        ownerName: '',
        phoneNumber: '',
        bookingDate: '',
        duration: 1,
        place: ''
      });
    } catch (error) {
      alert(error.response?.data?.error || 'Failed to create booking');
    }
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${API_BASE_URL}/payments`, {
        bookingId: currentBooking.id,
        ...paymentForm
      });
      
      alert('Payment successful! Your booking is confirmed.');
      setShowPaymentForm(false);
      setCurrentBooking(null);
      setPaymentForm({
        paymentMethod: 'card',
        cardNumber: '',
        cardHolder: '',
        expiryDate: '',
        cvv: ''
      });
      fetchAllSlots(selectedVehicleType);
      fetchAvailableSlots(selectedVehicleType);
      fetchBookings();
      fetchPayments();
      fetchStats();
    } catch (error) {
      alert(error.response?.data?.error || 'Failed to process payment');
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await axios.delete(`${API_BASE_URL}/bookings/${bookingId}`);
        alert('Booking cancelled successfully!');
        fetchAllSlots(selectedVehicleType);
        fetchAvailableSlots(selectedVehicleType);
        fetchBookings();
        fetchPayments();
        fetchStats();
      } catch (error) {
        alert(error.response?.data?.error || 'Failed to cancel booking');
      }
    }
  };

  const getVehicleTypeIcon = (vehicleTypeId) => {
    const type = vehicleTypes.find(vt => vt.id === vehicleTypeId);
    return type ? type.icon : '🚗';
  };

  const getVehicleTypePrice = (vehicleTypeId) => {
    const type = vehicleTypes.find(vt => vt.id === vehicleTypeId);
    return type ? type.pricePerHour : 5;
  };

  const getSlotBooking = (slotId) => {
    return bookings.find(b => b.slotId === slotId && b.status === 'active');
  };

  const calculateTotal = () => {
    if (!currentBooking) return 0;
    return currentBooking.totalAmount || (currentBooking.duration * getVehicleTypePrice(selectedVehicleType));
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();

    if (!authForm.email || !authForm.password || (authMode === 'signup' && !authForm.name)) {
      alert('Please fill in all required fields.');
      return;
    }

    // NOTE: This is only front-end demo auth (no real backend).
    const fakeUser = {
      name: authMode === 'signup' ? authForm.name : authForm.email.split('@')[0],
      email: authForm.email
    };

    setCurrentUser(fakeUser);
    setIsAuthenticated(true);
    setAuthForm({ name: '', email: '', password: '' });
  };

  const MainAppLayout = () => {
  return (
    <div className="App">
      <header className="app-header">
          <div className="app-header-top">
            <div>
        <h1>🚗 Smart Parking System</h1>
        <p>Book your parking slot based on vehicle type</p>
            </div>
            {currentUser && (
              <div className="user-pill">
                <span className="user-avatar">{currentUser.name?.charAt(0)?.toUpperCase()}</span>
                <div className="user-meta">
                  <span className="user-name">{currentUser.name}</span>
                  <button
                    className="logout-btn"
                    onClick={() => {
                      setIsAuthenticated(false);
                      setCurrentUser(null);
                      setAuthStage('landing');
                      setAuthMode('login');
                      setVehicleDetailsSubmitted(false);
                    }}
                  >
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
      </header>

      {stats && (
        <div className="stats-container">
          <div className="stat-card">
            <h3>Total Slots</h3>
            <p className="stat-number">{stats.totalSlots}</p>
          </div>
          <div className="stat-card available">
            <h3>Available</h3>
            <p className="stat-number">{stats.availableSlots}</p>
          </div>
          <div className="stat-card occupied">
            <h3>Occupied</h3>
            <p className="stat-number">{stats.occupiedSlots}</p>
          </div>
          <div className="stat-card">
            <h3>Active Bookings</h3>
            <p className="stat-number">{stats.activeBookings}</p>
          </div>
          {stats.totalRevenue !== undefined && (
            <div className="stat-card revenue">
              <h3>Total Revenue</h3>
              <p className="stat-number">${stats.totalRevenue.toFixed(2)}</p>
            </div>
          )}
        </div>
      )}

      <div className="main-container">
        <div className="booking-section">
          <div className="section-header">
            <h2>User Dashboard</h2>
            <button 
              className="btn-history"
              onClick={() => setShowPaymentHistory(!showPaymentHistory)}
            >
              {showPaymentHistory ? 'Hide' : 'Show'} Payment History
            </button>
          </div>

          {/* Vehicle details form */}
          <div className="vehicle-details-card">
            <h3>Vehicle details</h3>
            <p className="vehicle-details-caption">
              Enter your vehicle and location information first. Then we will show you the available and allocated slots.
            </p>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!selectedVehicleType || !bookingForm.vehicleModel || !bookingForm.vehicleNumber || !bookingForm.place) {
                  alert('Please fill vehicle type, model, number and place.');
                  return;
                }

                try {
                  // Fetch available slots for this vehicle type
                  const response = await axios.get(`${API_BASE_URL}/slots/available`, {
                    params: { vehicleType: selectedVehicleType }
                  });
                  const available = response.data || [];

                  if (!available.length) {
                    alert('No available slots for this vehicle type right now.');
                    setVehicleDetailsSubmitted(true);
                    return;
                  }

                  // Auto-select first available slot and open booking popup
                  const firstSlot = available[0];
                  setSelectedSlot(firstSlot);
                  const today = new Date().toISOString().split('T')[0];
                  setBookingForm(prev => ({
                    ...prev,
                    bookingDate: today
                  }));
                  setVehicleDetailsSubmitted(true);
                  setShowBookingForm(true);
                } catch (error) {
                  console.error('Error fetching available slots:', error);
                  alert('Could not load available slots. Please try again.');
                }
              }}
            >
              <div className="vehicle-type-selector">
                <label>Select Vehicle Type *</label>
                <div className="vehicle-types">
                  {vehicleTypes.map(type => (
                    <button
                      key={type.id}
                      type="button"
                      className={`vehicle-type-btn ${selectedVehicleType === type.id ? 'active' : ''}`}
                      onClick={() => setSelectedVehicleType(type.id)}
                    >
                      <span className="vehicle-icon">{type.icon}</span>
                      <span>{type.name}</span>
                      <span className="vehicle-price">${type.pricePerHour}/hr</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label>Vehicle Model *</label>
                <input
                  type="text"
                  value={bookingForm.vehicleModel}
                  onChange={(e) => setBookingForm({ ...bookingForm, vehicleModel: e.target.value })}
                  placeholder="e.g., Hyundai i20, Honda Activa"
                  required
                />
              </div>

              <div className="form-group">
                <label>Vehicle Number *</label>
                <input
                  type="text"
                  value={bookingForm.vehicleNumber}
                  onChange={(e) => setBookingForm({ ...bookingForm, vehicleNumber: e.target.value })}
                  placeholder="e.g., AP-31-AB-1234"
                  required
                />
              </div>

              <div className="form-group">
                <label>Select Location (Vizag) *</label>
                <select
                  value={bookingForm.place}
                  onChange={(e) => setBookingForm({ ...bookingForm, place: e.target.value })}
                  required
                >
                  <option value="">Select area</option>
                  {VIZAG_PLACES.map(place => (
                    <option key={place} value={place}>{place}</option>
                  ))}
                </select>
              </div>

              <button type="submit" className="auth-submit-btn">
                Submit vehicle details
              </button>
            </form>
          </div>
          
          {showPaymentHistory && payments.length > 0 && (
            <div className="payment-history">
              <h3>Payment History</h3>
              <div className="payments-list">
                {payments.map(payment => {
                  const booking = bookings.find(b => b.id === payment.bookingId);
                  return (
                    <div key={payment.id} className="payment-card">
                      <div className="payment-header">
                        <span className="payment-amount">${payment.amount.toFixed(2)}</span>
                        <span className={`payment-status ${payment.status}`}>
                          {payment.status}
                        </span>
                      </div>
                      <div className="payment-details">
                        <p><strong>Transaction ID:</strong> {payment.transactionId}</p>
                        {booking && <p><strong>Slot:</strong> {booking.slotNumber}</p>}
                        <p><strong>Date:</strong> {new Date(payment.paidAt).toLocaleString()}</p>
                        {payment.cardLast4 && <p><strong>Card:</strong> ****{payment.cardLast4}</p>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {selectedVehicleType && vehicleDetailsSubmitted && (
            <div className="slots-container">
              <div className="slots-header">
                <h3>Parking Slots for {vehicleTypes.find(vt => vt.id === selectedVehicleType)?.name}</h3>
                <div className="slots-summary">
                  <span className="available-count">Available: {availableSlots.length}</span>
                  <span className="total-count">Total: {allSlots.length}</span>
                </div>
              </div>
              {allSlots.length === 0 ? (
                <p className="no-slots">No slots available for this vehicle type</p>
              ) : (
                <div className="slots-grid">
                  {allSlots.map(slot => {
                    const booking = getSlotBooking(slot.id);
                    return (
                      <div
                        key={slot.id}
                        className={`slot-card ${slot.isAvailable ? 'available' : 'occupied'}`}
                        onClick={() => handleSlotSelect(slot)}
                        title={booking ? `Booked by ${booking.ownerName}` : 'Click to book'}
                      >
                        <div className="slot-number">{slot.number}</div>
                        <div className="slot-floor">Floor {slot.floor}</div>
                        <div className="slot-status">
                          {slot.isAvailable ? (
                            <>
                              <span className="status-icon">✓</span>
                              <span>Available</span>
                            </>
                          ) : (
                            <>
                              <span className="status-icon">✗</span>
                              <span>Occupied</span>
                            </>
                          )}
                        </div>
                        {booking && (
                          <div className="slot-booking-info">
                            <small>{booking.vehicleNumber}</small>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
          {!vehicleDetailsSubmitted && (
            <p className="no-slots">
              Submit your vehicle details above to see available and allocated slots.
            </p>
          )}
        </div>

        {showBookingForm && selectedSlot && (
          <div className="modal-overlay" onClick={() => setShowBookingForm(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h2>Book Slot {selectedSlot.number}</h2>
              <div className="booking-summary">
                <p><strong>Vehicle Type:</strong> {vehicleTypes.find(vt => vt.id === selectedVehicleType)?.name}</p>
                <p><strong>Price:</strong> ${getVehicleTypePrice(selectedVehicleType)}/hour</p>
              </div>
              <form onSubmit={handleBookingSubmit}>
                <div className="form-group">
                  <label>Vehicle Number *</label>
                  <input
                    type="text"
                    required
                    value={bookingForm.vehicleNumber}
                    onChange={(e) => setBookingForm({ ...bookingForm, vehicleNumber: e.target.value })}
                    placeholder="e.g., AP-31-AB-1234"
                  />
                </div>
                <div className="form-group">
                  <label>Vehicle Model *</label>
                  <input
                    type="text"
                    required
                    value={bookingForm.vehicleModel}
                    onChange={(e) => setBookingForm({ ...bookingForm, vehicleModel: e.target.value })}
                    placeholder="e.g., Hyundai i20, Honda Activa"
                  />
                </div>
                <div className="form-group">
                  <label>Owner Name *</label>
                  <input
                    type="text"
                    required
                    value={bookingForm.ownerName}
                    onChange={(e) => setBookingForm({ ...bookingForm, ownerName: e.target.value })}
                    placeholder="Enter your name"
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={bookingForm.phoneNumber}
                    onChange={(e) => setBookingForm({ ...bookingForm, phoneNumber: e.target.value })}
                    placeholder="Enter phone number"
                  />
                </div>
                <div className="form-group">
                  <label>Place (Vizag) *</label>
                  <select
                    required
                    value={bookingForm.place}
                    onChange={(e) => setBookingForm({ ...bookingForm, place: e.target.value })}
                  >
                    <option value="">Select area</option>
                    {VIZAG_PLACES.map((place) => (
                      <option key={place} value={place}>
                        {place}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Booking Date *</label>
                  <input
                    type="date"
                    required
                    value={bookingForm.bookingDate}
                    onChange={(e) => setBookingForm({ ...bookingForm, bookingDate: e.target.value })}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div className="form-group">
                  <label>Duration (hours) *</label>
                  <input
                    type="number"
                    min="1"
                    max="24"
                    required
                    value={bookingForm.duration}
                    onChange={(e) => setBookingForm({ ...bookingForm, duration: parseInt(e.target.value) || 1 })}
                  />
                  <small className="form-hint">
                    Total: ${(bookingForm.duration * getVehicleTypePrice(selectedVehicleType)).toFixed(2)}
                  </small>
                </div>
                <div className="form-actions">
                  <button type="button" onClick={() => setShowBookingForm(false)} className="btn-cancel">
                    Cancel
                  </button>
                  <button type="submit" className="btn-submit">
                    Proceed to Payment
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {showPaymentForm && currentBooking && (
          <div className="modal-overlay" onClick={() => {}}>
            <div className="modal-content payment-modal" onClick={(e) => e.stopPropagation()}>
              <h2>Complete Payment</h2>
              <div className="payment-summary">
                <div className="summary-row">
                  <span>Slot:</span>
                  <span><strong>{currentBooking.slotNumber}</strong></span>
                </div>
                <div className="summary-row">
                  <span>Duration:</span>
                  <span>{currentBooking.duration} hour(s)</span>
                </div>
                <div className="summary-row">
                  <span>Price per hour:</span>
                  <span>${currentBooking.pricePerHour || getVehicleTypePrice(selectedVehicleType)}</span>
                </div>
                <div className="summary-row total-row">
                  <span>Total Amount:</span>
                  <span className="total-amount">${calculateTotal().toFixed(2)}</span>
                </div>
              </div>
              <form onSubmit={handlePaymentSubmit}>
                <div className="form-group">
                  <label>Payment Method *</label>
                  <select
                    required
                    value={paymentForm.paymentMethod}
                    onChange={(e) => setPaymentForm({ ...paymentForm, paymentMethod: e.target.value })}
                  >
                    <option value="card">Credit/Debit Card</option>
                    <option value="upi">UPI</option>
                    <option value="wallet">Digital Wallet</option>
                  </select>
                </div>
                {paymentForm.paymentMethod === 'card' && (
                  <>
                    <div className="form-group">
                      <label>Card Number *</label>
                      <input
                        type="text"
                        required
                        maxLength="19"
                        value={paymentForm.cardNumber}
                        onChange={(e) => setPaymentForm({ ...paymentForm, cardNumber: formatCardNumber(e.target.value) })}
                        placeholder="1234 5678 9012 3456"
                      />
                    </div>
                    <div className="form-group">
                      <label>Card Holder Name *</label>
                      <input
                        type="text"
                        required
                        value={paymentForm.cardHolder}
                        onChange={(e) => setPaymentForm({ ...paymentForm, cardHolder: e.target.value })}
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Expiry Date *</label>
                        <input
                          type="text"
                          required
                          maxLength="5"
                          value={paymentForm.expiryDate}
                          onChange={(e) => {
                            let value = e.target.value.replace(/\D/g, '');
                            if (value.length >= 2) {
                              value = value.substring(0, 2) + '/' + value.substring(2, 4);
                            }
                            setPaymentForm({ ...paymentForm, expiryDate: value });
                          }}
                          placeholder="MM/YY"
                        />
                      </div>
                      <div className="form-group">
                        <label>CVV *</label>
                        <input
                          type="text"
                          required
                          maxLength="3"
                          value={paymentForm.cvv}
                          onChange={(e) => setPaymentForm({ ...paymentForm, cvv: e.target.value.replace(/\D/g, '') })}
                          placeholder="123"
                        />
                      </div>
                    </div>
                  </>
                )}
                {paymentForm.paymentMethod === 'upi' && (
                  <div className="form-group">
                    <label>UPI ID *</label>
                    <input
                      type="text"
                      required
                      value={paymentForm.cardNumber}
                      onChange={(e) => setPaymentForm({ ...paymentForm, cardNumber: e.target.value })}
                      placeholder="yourname@upi"
                    />
                  </div>
                )}
                {paymentForm.paymentMethod === 'wallet' && (
                  <div className="form-group">
                    <label>Wallet Number *</label>
                    <input
                      type="text"
                      required
                      value={paymentForm.cardNumber}
                      onChange={(e) => setPaymentForm({ ...paymentForm, cardNumber: e.target.value })}
                      placeholder="Enter wallet number"
                    />
                  </div>
                )}
                <div className="form-actions">
                  <button 
                    type="button" 
                    onClick={() => {
                      setShowPaymentForm(false);
                      setCurrentBooking(null);
                    }} 
                    className="btn-cancel"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn-submit">
                    Pay ${calculateTotal().toFixed(2)}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="bookings-section">
          <h2>My Bookings</h2>
          {bookings.length === 0 ? (
            <p className="no-bookings">No bookings yet</p>
          ) : (
            <div className="bookings-list">
              {bookings.map(booking => (
                <div key={booking.id} className={`booking-card ${booking.paymentStatus}`}>
                  <div className="booking-header">
                    <span className="booking-icon">{getVehicleTypeIcon(booking.vehicleType)}</span>
                    <div>
                      <h3>Slot {booking.slotNumber}</h3>
                      <p className="booking-date">{new Date(booking.bookingDate).toLocaleDateString()}</p>
                    </div>
                    <span className={`payment-badge ${booking.paymentStatus}`}>
                      {booking.paymentStatus === 'completed' ? '✓ Paid' : '⏳ Pending'}
                    </span>
                  </div>
                  <div className="booking-details">
                    <p><strong>Vehicle:</strong> {booking.vehicleNumber}</p>
                    {booking.vehicleModel && (
                      <p><strong>Model:</strong> {booking.vehicleModel}</p>
                    )}
                    <p><strong>Owner:</strong> {booking.ownerName}</p>
                    <p><strong>Phone:</strong> {booking.phoneNumber}</p>
                    {booking.place && (
                      <p><strong>Place:</strong> {booking.place}</p>
                    )}
                    <p><strong>Duration:</strong> {booking.duration} hour(s)</p>
                    {booking.totalAmount && (
                      <p><strong>Amount:</strong> ${booking.totalAmount.toFixed(2)}</p>
                    )}
                  </div>
                  {booking.paymentStatus === 'pending' && (
                    <button
                      className="btn-pay-now"
                      onClick={() => {
                        setCurrentBooking(booking);
                        setShowPaymentForm(true);
                      }}
                    >
                      Pay Now
                    </button>
                  )}
                  <button
                    className="btn-cancel-booking"
                    onClick={() => handleCancelBooking(booking.id)}
                  >
                    Cancel Booking
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
  };

  if (!isAuthenticated) {
    // First screen: logo + two big buttons (no form yet)
    if (authStage === 'landing') {
      return (
        <div className="landing-wrapper">
          <div className="landing-bg" />
          <div className="landing-content">
            <div className="landing-left">
              <div className="logo-badge">
                <span className="logo-icon">🚗</span>
              </div>
              <h1 className="landing-title">Smart Parking System</h1>
              <p className="landing-subtitle">
                Find, book, and pay for your perfect parking slot in seconds.
              </p>
              <div className="landing-cta-buttons">
                <button
                  className="landing-btn primary"
                  onClick={() => {
                    setAuthMode('login');
                    setAuthStage('form');
                  }}
                >
                  Login
                </button>
                <button
                  className="landing-btn ghost"
                  onClick={() => {
                    setAuthMode('signup');
                    setAuthStage('form');
                  }}
                >
                  Sign Up
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Second screen: full Login / Signup "page"
    return (
      <div className="landing-wrapper">
        <div className="landing-bg" />
        <div className="landing-content">
          <div className="landing-left">
            <button
              className="landing-back-btn"
              type="button"
              onClick={() => {
                setAuthStage('landing');
                setAuthForm({ name: '', email: '', password: '' });
              }}
            >
              ← Back
            </button>
            <div className="logo-badge">
              <span className="logo-icon">🚗</span>
            </div>
            <h1 className="landing-title">
              {authMode === 'login' ? 'Login to Smart Parking' : 'Create your Smart Parking account'}
            </h1>
            <p className="landing-subtitle">
              {authMode === 'login'
                ? 'Enter your login details to access your dashboard.'
                : 'Fill in your details to start booking parking slots.'}
            </p>
          </div>

          <div className="landing-right">
            <div className="auth-card">
              <h2 className="auth-title">
                {authMode === 'login' ? 'Welcome back' : 'Sign up'}
              </h2>
              <p className="auth-caption">
                {authMode === 'login'
                  ? 'Use the email and password you registered with.'
                  : 'Create your account in a few seconds.'}
              </p>

              <form onSubmit={handleAuthSubmit} className="auth-form">
                {authMode === 'signup' && (
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      value={authForm.name}
                      onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                )}
                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    value={authForm.email}
                    onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                    placeholder="you@example.com"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Password *</label>
                  <input
                    type="password"
                    value={authForm.password}
                    onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                    placeholder="Enter a secure password"
                    required
                  />
                </div>
                <button type="submit" className="auth-submit-btn">
                  {authMode === 'login' ? 'Login to Dashboard' : 'Create Account'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <MainAppLayout />;
}

export default App;
