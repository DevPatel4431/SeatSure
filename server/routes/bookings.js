import express from "express";
import auth from "../middleware.js";
import { Booking, Show } from "../models.js";

const router = express.Router();

// create booking
router.post(["/", "/bookings"], auth, async (req, res) => {
  const { showId, seats } = req.body;
  if (!showId || !seats?.length) return res.status(400).json({ message: "Seats are required" });

  // atomic update booked seats
  const show = await Show.findOneAndUpdate(
    { _id: showId, bookedSeats: { $nin: seats } },
    { $push: { bookedSeats: { $each: seats } } },
    { new: true }
  );
  if (!show) return res.status(409).json({ message: "Some seats are already booked" });

  // create booking
  const booking = await Booking.create({
    user: req.userId,
    show: showId,
    seats,
    total: seats.length * show.price
  });

  res.status(201).json(booking);
});

// get my bookings
router.get("/mine", auth, async (req, res) => {
  const bookings = await Booking.find({ user: req.userId })
    .populate({ path: "show", populate: { path: "movie" } })
    .sort({ _id: -1 });
  res.json(bookings);
});

export default router;

