import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { Clock, Calendar, Users, MapPin, Plane } from 'lucide-react';

const MyBookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'}/api/bookings/my`);
        setBookings(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  if (loading) return <div className="p-8 text-center">Loading bookings...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-8">My Bookings</h1>

      {bookings.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl shadow-sm">
          <p className="text-gray-500 mb-4">You haven't booked any trips yet.</p>
          <Link to="/book" className="text-blue-600 font-bold hover:underline">Start Planning Now</Link>
        </div>
      ) : (
        <div className="space-y-6">
          {bookings.map(booking => (
            <div key={booking._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-blue-50 px-6 py-4 flex justify-between items-center border-b border-blue-100">
                <div>
                  <h3 className="font-bold text-xl text-gray-800">{booking.destination.name}</h3>
                  <p className="text-sm text-gray-500">Booking ID: {booking.bookingId}</p>
                </div>
                <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full uppercase">
                  {booking.status}
                </span>
              </div>

              <div className="p-6 grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Booked On</p>
                      <p className="font-medium text-gray-800">{format(new Date(booking.createdAt), 'MMMM d, yyyy')}</p>
                      <p className="text-xs text-gray-400">{format(new Date(booking.createdAt), 'hh:mm a')}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Seats Booked</p>
                      <p className="font-medium text-gray-800">{booking.seats} seat(s)</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Travel Period</p>
                      <p className="font-medium text-gray-800">
                        {format(new Date(booking.startDate), 'MM/dd/yyyy')} - {format(new Date(booking.endDate), 'MM/dd/yyyy')}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Plane className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Transport</p>
                      <p className="font-medium text-gray-800 capitalize">{booking.transportMode}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="text-gray-600">
                  Total Amount Paid: <span className="font-bold text-blue-600 ml-2">${booking.totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex gap-3 w-full sm:w-auto">
                  <button className="flex-1 sm:flex-none px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-white transition">
                    View Destination
                  </button>
                  <Link 
                    to={`/my-trips/${booking.bookingId}`}
                    className="flex-1 sm:flex-none px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition text-center"
                  >
                    View Timeline →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookingsPage;