const User = require('../models/User');
const Booking = require('../models/Booking');
const Destination = require('../models/Destination');

// @desc    Get current user data
// @route   GET /api/users/me
const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('-passwordHash');
    
    // Get recent 3 bookings
    const recentBookings = await Booking.find({ user: req.user.id })
      .sort({ createdAt: -1 })
      .limit(3)
      .populate('destination');

    res.json({
      ...user.toObject(),
      recentTrips: recentBookings
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update user profile
// @route   PUT /api/users/me
const updateMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    user.fullName = req.body.fullName || user.fullName;
    user.phone = req.body.phone || user.phone;
    user.bio = req.body.bio || user.bio;

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      fullName: updatedUser.fullName,
      email: updatedUser.email,
      bio: updatedUser.bio,
      phone: updatedUser.phone
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getMe, updateMe };