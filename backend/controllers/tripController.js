
const Trip = require("../models/Trip");
const Booking = require("../models/Booking");

// Create Trip
exports.createTrip = async (req, res) => {
  try {
    const { driver, from, to, date, seatsAvailable, price } = req.body;

    const trip = new Trip({
      driver,
      from,
      to,
      date,
      seatsAvailable,
      price
    });

    await trip.save();

    res.status(201).json({
      message: "Trip created successfully",
      trip
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// Get All Trips
exports.getAllTrips = async (req, res) => {
  try {

    const trips = await Trip.find().populate("driver", "name email");

    res.status(200).json(trips);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// Book Seat
exports.bookSeat = async (req, res) => {
  try {

    const { userId, tripId, seats } = req.body;

    const trip = await Trip.findById(tripId);

    if (!trip) {
      return res.status(404).json({ message: "Trip not found" });
    }

    if (trip.seatsAvailable < seats) {
      return res.status(400).json({ message: "Not enough seats available" });
    }

    const co2Saved = seats * 2; // example value

const booking = new Booking({
  user: userId,
  trip: tripId,
  seatsBooked: seats,
  co2Saved
});

    await booking.save();

    trip.seatsAvailable -= seats;
    await trip.save();

    res.status(201).json({
      message: "Seat booked successfully",
      booking
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

