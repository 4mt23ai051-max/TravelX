import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { MapPin, Calendar, Award, Edit2, LogOut, Globe, Bookmark } from 'lucide-react';

const ProfilePage = () => {
  const { logout } = useAuth();
  const [profile, setProfile] = useState(null);
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [userRes, achRes] = await Promise.all([
          axios.get(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'}/api/users/me`),
          axios.get(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'}/api/achievements`)
        ]);
        setProfile(userRes.data);
        setAchievements(achRes.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="p-8 text-center">Loading profile...</div>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      
      {/* Header Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
        <div className="h-32 bg-blue-600"></div>
        <div className="px-8 pb-8 relative text-center">
          <div className="absolute -top-16 left-1/2 transform -translate-x-1/2">
            <div className="w-32 h-32 bg-white rounded-full p-1 border-4 border-white shadow-md">
              <img 
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.fullName}`} 
                alt="Avatar" 
                className="w-full h-full rounded-full bg-blue-50"
              />
              <button className="absolute bottom-1 right-1 bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 shadow-sm">
                <Edit2 className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div className="mt-20">
            <h1 className="text-2xl font-bold text-gray-800">{profile.fullName}</h1>
            <p className="text-gray-600 mt-1">{profile.bio}</p>
            <p className="text-sm text-gray-400 mt-2">Premium Member since {new Date(profile.memberSince).getFullYear()}</p>
          </div>

          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mt-8">
            <div className="bg-blue-50 p-4 rounded-xl">
              <MapPin className="w-6 h-6 text-blue-600 mx-auto mb-2" />
              <div className="font-bold text-xl">{profile.stats.destinationsVisited}</div>
              <div className="text-xs text-gray-500 uppercase">Destinations</div>
            </div>
            <div className="bg-green-50 p-4 rounded-xl">
              <Calendar className="w-6 h-6 text-green-600 mx-auto mb-2" />
              <div className="font-bold text-xl">{profile.stats.tripsBooked}</div>
              <div className="text-xs text-gray-500 uppercase">Trips Booked</div>
            </div>
            <div className="bg-orange-50 p-4 rounded-xl">
              <Award className="w-6 h-6 text-orange-600 mx-auto mb-2" />
              <div className="font-bold text-xl">{profile.badges.length}</div>
              <div className="text-xs text-gray-500 uppercase">Badges Earned</div>
            </div>
          </div>

          <div className="flex justify-center gap-4 mt-8">
            <button className="px-6 py-2 border border-blue-500 text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition flex items-center gap-2">
              <Edit2 className="w-4 h-4" /> Edit Profile
            </button>
            <button onClick={logout} className="px-6 py-2 border border-gray-300 text-gray-600 rounded-lg font-medium hover:bg-gray-50 transition flex items-center gap-2">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Achievements Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-1">Achievements</h2>
          <p className="text-gray-500 text-sm mb-6">Your travel accomplishments</p>

          <div className="space-y-4">
            {achievements.map((ach) => {
              const hasBadge = profile.badges.includes(ach.key);
              return (
                <div key={ach._id} className={`flex items-center p-4 rounded-xl ${hasBadge ? 'bg-blue-50' : 'bg-gray-50 opacity-60'}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${hasBadge ? 'bg-blue-200 text-blue-700' : 'bg-gray-200 text-gray-500'}`}>
                    <Award className="w-5 h-5" />
                  </div>
                  <div className="flex-grow">
                    <h3 className={`font-bold ${hasBadge ? 'text-gray-800' : 'text-gray-500'}`}>{ach.label}</h3>
                    {hasBadge && <p className="text-xs text-gray-500">{ach.description}</p>}
                  </div>
                  {!hasBadge && <Bookmark className="w-4 h-4 text-gray-400" />}
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Trips Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-1">Recent Trips</h2>
          <p className="text-gray-500 text-sm mb-6">Your travel history</p>

          <div className="space-y-4">
            {profile.recentTrips.length === 0 ? (
              <div className="text-center py-8 text-gray-400">No recent trips found.</div>
            ) : (
              profile.recentTrips.map(trip => (
                <div key={trip._id} className="border border-gray-100 rounded-xl p-4 flex items-center justify-between hover:shadow-md transition">
                  <div className="flex items-center gap-4">
                    <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800">{trip.destination.name}</h4>
                      <p className="text-xs text-gray-500">
                        {new Date(trip.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                      </p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 text-xs font-bold rounded capitalize ${trip.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {trip.status === 'confirmed' ? 'Upcoming' : trip.status}
                  </span>
                </div>
              ))
            )}
            
            <div className="mt-4 pt-4 border-t border-gray-50">
                <button className="w-full py-2 text-center text-sm font-medium text-gray-600 hover:text-blue-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                    Plan New Trip
                </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;