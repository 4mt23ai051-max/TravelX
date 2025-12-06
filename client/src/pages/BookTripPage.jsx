import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Calendar, Users, Train, Plane, MapPin } from 'lucide-react';

const BookTripPage = () => {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    destinationId: '',
    startDate: '',
    endDate: '',
    seats: 1,
    transportMode: 'flight',
    specialRequests: ''
  });

  const [summary, setSummary] = useState({
    pricePerSeat: 0,
    totalPrice: 0,
    destinationName: ''
  });

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'}/api/destinations`);
        setDestinations(res.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching destinations", error);
        setLoading(false);
      }
    };
    fetchDestinations();
  }, []);

  useEffect(() => {
    if (form.destinationId) {
      const dest = destinations.find(d => d._id === form.destinationId);
      if (dest) {
        setSummary({
          destinationName: dest.name,
          pricePerSeat: dest.basePricePerSeat,
          totalPrice: dest.basePricePerSeat * form.seats
        });
      }
    } else {
      setSummary({
        pricePerSeat: 0,
        totalPrice: 0,
        destinationName: ''
      });
    }
  }, [form.destinationId, form.seats, destinations]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'}/api/bookings`, form);
      navigate('/my-bookings');
    } catch (error) {
      alert(error.response?.data?.message || "Booking failed");
    }
  };

  if (loading) return <div className="p-8 text-center">Loading destinations...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-800">Book Your Trip</h1>
        <p className="text-gray-600 mt-2">Select your destination, dates, and travel preferences</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Booking Form */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-blue-600 p-4 text-white font-bold text-lg">Trip Details</div>
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-600" /> Select Destination
              </label>
              <select 
                required
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={form.destinationId}
                onChange={(e) => setForm({...form, destinationId: e.target.value})}
              >
                <option value="">Choose your destination...</option>
                {destinations.map(dest => (
                  <option key={dest._id} value={dest._id} disabled={dest.seatsAvailable === 0}>
                    {dest.name} - {dest.seatsAvailable} seats left
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-blue-600" /> Start Date
                </label>
                <input 
                  type="date" 
                  required
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  value={form.startDate}
                  onChange={(e) => setForm({...form, startDate: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-blue-600" /> End Date
                </label>
                <input 
                  type="date" 
                  required
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  value={form.endDate}
                  onChange={(e) => setForm({...form, endDate: e.target.value})}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-600" /> Number of Seats
              </label>
              <input 
                type="number" 
                min="1"
                required
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={form.seats}
                onChange={(e) => setForm({...form, seats: parseInt(e.target.value)})}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                Transport Mode
              </label>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setForm({...form, transportMode: 'flight'})}
                  className={`flex-1 py-3 rounded-lg border flex items-center justify-center gap-2 font-medium transition ${form.transportMode === 'flight' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-600'}`}
                >
                  <Plane className="w-5 h-5" /> Flight
                </button>
                <button
                  type="button"
                  onClick={() => setForm({...form, transportMode: 'train'})}
                  className={`flex-1 py-3 rounded-lg border flex items-center justify-center gap-2 font-medium transition ${form.transportMode === 'train' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-600'}`}
                >
                  <Train className="w-5 h-5" /> Train
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Special Requests</label>
              <textarea 
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none h-24"
                placeholder="Any special requirements or preferences..."
                value={form.specialRequests}
                onChange={(e) => setForm({...form, specialRequests: e.target.value})}
              ></textarea>
            </div>

            <div className="flex gap-4 pt-4">
              <button 
                type="button" 
                onClick={() => navigate('/')}
                className="flex-1 py-3 border border-gray-300 rounded-lg font-bold text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button 
                type="submit"
                className="flex-1 py-3 bg-orange-500 text-white rounded-lg font-bold hover:bg-orange-600 shadow-md"
              >
                Confirm Booking →
              </button>
            </div>

          </form>
        </div>

        {/* Summary Panel */}
        <div className="h-fit sticky top-24">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-lg mb-6">Booking Summary</h3>
            
            {form.destinationId ? (
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500">Destination</p>
                  <p className="font-semibold text-gray-800">{summary.destinationName}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Price per seat</p>
                  <p className="font-medium text-blue-600">${summary.pricePerSeat.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Seats</p>
                  <p className="font-medium">{form.seats}</p>
                </div>
                <div className="border-t border-gray-100 pt-4">
                  <p className="text-sm text-gray-500">Total Price</p>
                  <p className="text-2xl font-bold text-blue-600">${summary.totalPrice.toLocaleString()}</p>
                </div>
                <div className="bg-blue-50 p-3 rounded text-xs text-blue-800 mt-4">
                  ℹ️ Free cancellation up to 24 hours before departure
                </div>
              </div>
            ) : (
              <p className="text-gray-500">Select a destination to see booking details.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookTripPage;