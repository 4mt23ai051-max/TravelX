import { Link } from 'react-router-dom';
import { Search, MapPin, Calendar, BarChart2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const LandingPage = () => {
  const { user } = useAuth();

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-blue-600 text-white py-24 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Plan Your Next Adventure</h1>
          <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Discover amazing destinations, create unforgettable memories, and embark on journeys that will last a lifetime.
          </p>

          <div className="bg-white p-2 rounded-xl shadow-lg max-w-2xl mx-auto flex flex-col md:flex-row gap-2">
            <div className="flex-grow relative flex items-center">
              <MapPin className="absolute left-3 text-gray-400 h-5 w-5" />
              <input 
                type="text" 
                placeholder="Where do you want to go?" 
                className="w-full pl-10 pr-4 py-3 rounded-lg text-gray-800 focus:outline-none bg-gray-50"
              />
            </div>
            <button className="bg-orange-500 text-white px-8 py-3 rounded-lg font-bold hover:bg-orange-600 transition flex items-center justify-center gap-2">
              <Search className="h-5 w-5" />
              Explore
            </button>
          </div>

          <div className="mt-12">
            <Link 
              to={user ? "/book" : "/login"}
              className="inline-flex items-center bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition shadow-md"
            >
              Book My Trip →
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Why Choose TravelJourney?</h2>
          <p className="text-gray-600">Everything you need for the perfect trip</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-6">
              <MapPin className="text-blue-600 h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">Expert Recommendations</h3>
            <p className="text-gray-600">Handpicked destinations curated by travel experts.</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-6">
              <Calendar className="text-orange-600 h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">Easy Planning</h3>
            <p className="text-gray-600">Simple tools to organize your perfect itinerary.</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-6">
              <BarChart2 className="text-purple-600 h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">Track Progress</h3>
            <p className="text-gray-600">Monitor your journey from booking to memories.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;