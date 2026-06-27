import express from 'express';
import { User } from '../models/Schemas.js';
import { authenticateToken } from '../middleware/auth.js'; 

const router = express.Router();

// GET ALL CAREGIVERS
router.get('/caregivers', authenticateToken, async (req, res) => {
  try {
    // Only return users who have the role 'caregiver'
    const caregivers = await User.find({ role: 'caregiver' }).select('-password');
    res.json(caregivers);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch caregivers" });
  }
});

export default router;