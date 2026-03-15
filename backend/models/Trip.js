
const mongoose = require("mongoose");

const TripSchema = new mongoose.Schema({

  driver: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  from: {
    type: String,
    required: true
  },

  to: {
    type: String,
    required: true
  },

  date: {
    type: Date,
    required: true
  },

  seatsAvailable: {
    type: Number,
    required: true
  },

  price: {
    type: Number,
    required: true
  }

}, { timestamps: true });

module.exports = mongoose.model("Trip", TripSchema);

