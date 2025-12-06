const TimelineStep = require('../models/TimelineStep');
const Booking = require('../models/Booking');

// Helper function to calculate timeline status based on trip dates
const calculateTimelineStatus = (booking, steps) => {
  const now = new Date();
  const startDate = new Date(booking.startDate);
  const endDate = new Date(booking.endDate);
  
  // Calculate days until trip
  const daysUntilTrip = Math.ceil((startDate - now) / (1000 * 60 * 60 * 24));
  
  // Update steps based on dates
  steps.forEach((step, index) => {
    if (step.status === 'completed') return; // Don't change completed steps
    
    switch(step.order) {
      case 1: // Booking Confirmed - always completed
        step.status = 'completed';
        break;
      case 2: // Planning Itinerary
        if (daysUntilTrip <= 14 && daysUntilTrip > 7) {
          step.status = 'in_progress';
        } else if (daysUntilTrip <= 7) {
          step.status = 'completed';
        }
        break;
      case 3: // Packing & Preparation
        if (daysUntilTrip <= 7 && daysUntilTrip > 0) {
          step.status = 'in_progress';
        } else if (daysUntilTrip <= 0) {
          step.status = 'completed';
        }
        break;
      case 4: // Departure Day
        if (daysUntilTrip <= 0) {
          step.status = 'in_progress';
        }
        break;
    }
  });
  
  return steps;
};

// @desc    Get timeline for a booking
// @route   GET /api/trips/timeline/:bookingId
const getTimeline = async (req, res, next) => {
  try {
    // Check booking ownership first
    const booking = await Booking.findOne({ bookingId: req.params.bookingId });
    
    if (!booking) {
      res.status(404);
      throw new Error('Booking not found');
    }

    if (booking.user.toString() !== req.user.id) {
      res.status(401);
      throw new Error('Not authorized');
    }

    let steps = await TimelineStep.find({ booking: booking._id }).sort({ order: 1 });
    
    // Store original statuses before modification
    const originalStatuses = steps.map(step => ({ id: step._id.toString(), status: step.status }));
    
    // Calculate and update status based on trip dates
    const updatedSteps = calculateTimelineStatus(booking, steps);
    
    // Save updated statuses to database
    await Promise.all(updatedSteps.map(step => {
      const original = originalStatuses.find(s => s.id === step._id.toString());
      if (original && original.status !== step.status) {
        return TimelineStep.findByIdAndUpdate(step._id, { status: step.status });
      }
      return Promise.resolve();
    }));
    
    // Fetch fresh data after updates
    const finalSteps = await TimelineStep.find({ booking: booking._id }).sort({ order: 1 });
    res.json(finalSteps);
  } catch (error) {
    next(error);
  }
};

module.exports = { getTimeline };