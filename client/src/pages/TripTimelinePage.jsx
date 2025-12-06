import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { CheckCircle2, Map, Package, Plane } from 'lucide-react';

const TripTimelinePage = () => {
  const { id: bookingId } = useParams();
  const [steps, setSteps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTimeline = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'}/api/trips/timeline/${bookingId}`);
        setSteps(res.data);
      } catch (err) {
        setError("Failed to load timeline. You may not be authorized.");
      } finally {
        setLoading(false);
      }
    };
    fetchTimeline();
  }, [bookingId]);

  const getIcon = (index) => {
    switch(index) {
      case 0: return <CheckCircle2 className="w-6 h-6" />;
      case 1: return <Map className="w-6 h-6" />;
      case 2: return <Package className="w-6 h-6" />;
      case 3: return <Plane className="w-6 h-6" />;
      default: return <CheckCircle2 className="w-6 h-6" />;
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'completed': return 'border-green-500 bg-green-50 text-green-700';
      case 'in_progress': return 'border-blue-500 bg-blue-50 text-blue-700';
      default: return 'border-gray-200 bg-gray-50 text-gray-500';
    }
  };

  const getIconContainerColor = (status) => {
    switch(status) {
      case 'completed': return 'bg-green-100 text-green-600';
      case 'in_progress': return 'bg-blue-100 text-blue-600';
      default: return 'bg-gray-100 text-gray-400';
    }
  };

  if (loading) return <div className="p-8 text-center">Loading timeline...</div>;
  if (error) return <div className="p-8 text-center text-red-600">{error}</div>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
         <h1 className="text-2xl font-bold text-gray-800">Trip Timeline</h1>
         <Link to="/my-bookings" className="text-blue-600 hover:underline">Back to Bookings</Link>
      </div>

      <div className="relative border-l-2 border-gray-200 ml-8 space-y-12 my-8">
        {steps.map((step, index) => (
          <div key={step._id} className="relative pl-12">
            {/* Timeline Icon */}
            <div className={`absolute -left-[2.75rem] top-0 w-14 h-14 rounded-full flex items-center justify-center border-4 border-white ${getIconContainerColor(step.status)}`}>
              {getIcon(index)}
            </div>

            {/* Card */}
            <div className={`rounded-xl border p-6 ${getStatusColor(step.status)} bg-white shadow-sm`}>
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-gray-800">{step.title}</h3>
                <span className="text-sm font-medium text-gray-500">{step.timeLabel}</span>
              </div>
              <p className="text-gray-600 mb-3">{step.description}</p>
              
              <div className="flex items-center gap-2 text-sm font-medium capitalize">
                {step.status === 'completed' && <CheckCircle2 className="w-4 h-4" />}
                {step.status === 'in_progress' && <span className="text-blue-600">→ In Progress</span>}
                {step.status === 'completed' && <span className="text-green-600">Completed</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TripTimelinePage;