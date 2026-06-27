import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['customer', 'caregiver', 'admin'], default: 'customer' },
  // Data required by Problem Statement:
  qualifications: [String], // For Caregivers
  patientProfile: {         // For Customers
    age: Number,
    medicalNeeds: String
  },
  isVerified: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

const ServiceSchema = new mongoose.Schema({
  name: { type: String, required: true }, 
  description: String,
  price: Number,
  duration: String,
  requiredQualification: String
});

const BookingSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  caregiverId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  serviceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Service' },
  scheduleDate: { type: Date, required: true },
  status: { type: String, enum: ['Pending', 'Accepted', 'Rejected', 'In-Progress', 'Completed'], default: 'Pending' },
  careNotes: String,
  createdAt: { type: Date, default: Date.now }
});

const patientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  medicalNeeds: String,
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
});

export const User = mongoose.model('User', UserSchema);
export const Service = mongoose.model('Service', ServiceSchema);
export const Booking = mongoose.model('Booking', BookingSchema);
export const Patient = mongoose.model('Patient', patientSchema);