const Destination = require('../models/Destination');

// @desc    Get all destinations
// @route   GET /api/destinations
const getDestinations = async (req, res, next) => {
  try {
    const destinations = await Destination.find({ isActive: true });
    res.json(destinations);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single destination
// @route   GET /api/destinations/:id
const getDestinationById = async (req, res, next) => {
  try {
    const destination = await Destination.findById(req.params.id);
    if (destination) {
      res.json(destination);
    } else {
      res.status(404);
      throw new Error('Destination not found');
    }
  } catch (error) {
    next(error);
  }
};

module.exports = { getDestinations, getDestinationById };