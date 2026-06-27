import express from 'express';
import { Patient } from '../models/Schemas.js';
import { authenticateToken } from '../middleware/auth.js'; // Use your existing auth middleware

const router = express.Router();

// CREATE PATIENT PROFILE
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { name, age, medicalNeeds } = req.body;
    
    const newPatient = new Patient({
      name,
      age,
      medicalNeeds,
      userId: req.user.id // Linked directly to the logged-in user
    });

    await newPatient.save();
    res.status(201).json({ message: "Patient profile created successfully", patient: newPatient });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET MY PATIENTS
router.get('/my-patients', authenticateToken, async (req, res) => {
  try {
    const patients = await Patient.find({ userId: req.user.id });
    res.json(patients);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch patients" });
  }
});

export default router;