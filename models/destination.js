const mongoose = require('mongoose');

// Define the schema for a travel destination
const destinationSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  country: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
  flightDuration: {
    type: String,
    required: true,
  },
  airline: {
    type: String,
    required: true,
  },
  bestSeason: {
    type: String,
    required: true,
  },
});

const Destination = mongoose.model('Destination', destinationSchema);

module.exports = Destination;
