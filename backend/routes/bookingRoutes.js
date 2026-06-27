import express from 'express';
import { Booking } from '../models/Schemas.js';
import { authenticateToken } from '../middleware/auth.js'; 

const router = express.Router();

// CREATE A BOOKING
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { patientId, serviceId, scheduleDate } = req.body;
    
    // Create the booking linked to the authenticated user
    const newBooking = new Booking({
      customerId: req.user.id, 
      patientId,
      serviceId,
      scheduleDate
    });

    await newBooking.save();
    res.status(201).json({ message: "Booking created successfully!", booking: newBooking });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET BOOKINGS FOR THE LOGGED-IN USER
router.get('/my-bookings', authenticateToken, async (req, res) => {
  try {
    // Finds only the bookings belonging to the logged-in user
    const bookings = await Booking.find({ customerId: req.user.id })
      .populate('serviceId')   // Automatically fetches service details
      .populate('patientId');  // Automatically fetches patient details
      
    res.status(200).json(bookings);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
});

export default router;