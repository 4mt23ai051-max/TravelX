import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Plane, LogOut } from 'lucide-react';

const Layout = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link to="/" className="flex items-center gap-2 text-blue-600">
              <Plane className="h-8 w-8" />
              <span className="font-bold text-xl">TravelJourney</span>
            </Link>

            <div className="hidden md:flex space-x-8 text-gray-600">
              <Link to="/" className="hover:text-blue-600 transition">Home</Link>
              <Link to="/book" className="hover:text-blue-600 transition">Destinations</Link>
              {user && (
                <>
                  <Link to="/my-bookings" className="hover:text-blue-600 transition">My Bookings</Link>
                  <Link to="/profile" className="hover:text-blue-600 transition">Profile</Link>
                </>
              )}
            </div>

            <div className="flex items-center gap-4">
              {user ? (
                <div className="flex items-center gap-4">
                  <span className="text-gray-700">Hi, {user.fullName.split(' ')[0]}</span>
                  <button 
                    onClick={logout}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <>
                  <Link to="/login" className="text-gray-600 hover:text-gray-900 font-medium">Login</Link>
                  <Link 
                    to="/signup" 
                    className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition font-medium"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        <Outlet />
      </main>

      <footer className="bg-gray-900 text-white py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400">© 2024 TravelJourney. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;