const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  trip: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Trip"
  },

  seatsBooked: {
    type: Number,
    required: true
  },

  co2Saved: {
    type: Number,
    default: 0
  }

}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);