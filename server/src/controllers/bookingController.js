const Booking = require('../models/Booking');
const Destination = require('../models/Destination');
const User = require('../models/User');
const TimelineStep = require('../models/TimelineStep');
const mongoose = require('mongoose');

// @desc    Create new booking
// @route   POST /api/bookings
const createBooking = async (req, res, next) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { destinationId, startDate, endDate, seats, transportMode, specialRequests } = req.body;

    // 1. Fetch Destination
    const destination = await Destination.findById(destinationId).session(session);
    if (!destination) {
      res.status(404);
      throw new Error('Destination not found');
    }

    // 2. Check seats
    if (destination.seatsAvailable < seats) {
      res.status(400);
      throw new Error('Not enough seats available');
    }

    // 3. Calculate Pricing
    const pricePerSeat = destination.basePricePerSeat;
    const totalPrice = pricePerSeat * seats;

    // 4. Create Booking
    const bookingId = `BK${Date.now()}${Math.floor(Math.random() * 1000)}`;
    
    const booking = await Booking.create([{
      user: req.user.id,
      destination: destinationId,
      startDate,
      endDate,
      seats,
      transportMode,
      specialRequests,
      pricePerSeat,
      totalPrice,
      bookingId
    }], { session });

    const createdBooking = booking[0];

    // 5. Update Destination Seats
    destination.seatsAvailable -= seats;
    await destination.save({ session });

    // 6. Initialize Timeline Steps
    const timelineSteps = [
      {
        booking: createdBooking._id,
        title: "Booking Confirmed",
        description: "Your trip has been booked and confirmed. Confirmation email sent!",
        order: 1,
        status: "completed",
        timeLabel: "Day 1"
      },
      {
        booking: createdBooking._id,
        title: "Planning Itinerary",
        description: "Research and plan activities, book tours, and make reservations.",
        order: 2,
        status: "in_progress",
        timeLabel: "2–4 weeks before"
      },
      {
        booking: createdBooking._id,
        title: "Packing & Preparation",
        description: "Pack your bags, check documents, and prepare for departure.",
        order: 3,
        status: "pending",
        timeLabel: "1 week before"
      },
      {
        booking: createdBooking._id,
        title: "Departure Day",
        description: "Head to the airport and start your adventure!",
        order: 4,
        status: "pending",
        timeLabel: "Travel date"
      }
    ];

    await TimelineStep.insertMany(timelineSteps, { session });

    // 7. Update User Stats and Achievements
    const user = await User.findById(req.user.id).session(session);
    user.stats.tripsBooked += 1;
    
    // Get all user bookings to count unique destinations
    const allUserBookings = await Booking.find({ user: req.user.id }).session(session);
    const uniqueDestinations = new Set();
    allUserBookings.forEach(booking => {
      uniqueDestinations.add(booking.destination.toString());
    });
    user.stats.destinationsVisited = uniqueDestinations.size;
    
    // Award achievements based on criteria
    const tripsCompleted = user.stats.tripsBooked;
    const destinationsCount = user.stats.destinationsVisited;
    
    // Explorer: First trip booked
    if (tripsCompleted >= 1 && !user.badges.includes("explorer")) {
      user.badges.push("explorer");
    }
    
    // Adventurer: 5 destinations visited
    if (destinationsCount >= 5 && !user.badges.includes("adventurer")) {
      user.badges.push("adventurer");
    }
    
    // Globetrotter: 10 trips booked
    if (tripsCompleted >= 10 && !user.badges.includes("globetrotter")) {
      user.badges.push("globetrotter");
    }
    
    // Culture Buff: 3 cultural destinations (checking tags)
    const culturalDestinations = await Destination.find({
      _id: { $in: Array.from(uniqueDestinations) },
      tags: { $in: ["culture", "city"] }
    }).session(session);
    if (culturalDestinations.length >= 3 && !user.badges.includes("culture_buff")) {
      user.badges.push("culture_buff");
    }
    
    // Beach Lover: 3 beach destinations
    const beachDestinations = await Destination.find({
      _id: { $in: Array.from(uniqueDestinations) },
      tags: { $in: ["beach", "relax"] }
    }).session(session);
    if (beachDestinations.length >= 3 && !user.badges.includes("beach_lover")) {
      user.badges.push("beach_lover");
    }
    
    await user.save({ session });

    await session.commitTransaction();
    res.status(201).json(createdBooking);

  } catch (error) {
    await session.abortTransaction();
    next(error);
  } finally {
    session.endSession();
  }
};

// @desc    Get logged in user bookings
// @route   GET /api/bookings/my
const getMyBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate('destination', 'name country images')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    next(error);
  }
};

// @desc    Get booking by ID
// @route   GET /api/bookings/:id
const getBookingById = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('destination');
    
    if (!booking) {
      res.status(404);
      throw new Error('Booking not found');
    }

    // Ensure user owns the booking
    if (booking.user.toString() !== req.user.id) {
      res.status(401);
      throw new Error('Not authorized to view this booking');
    }

    res.json(booking);
  } catch (error) {
    next(error);
  }
};

module.exports = { createBooking, getMyBookings, getBookingById };