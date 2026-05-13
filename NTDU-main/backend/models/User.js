const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { 
    type: String, 
    required: function() { return !this.isGoogleUser; } 
  },
  isGoogleUser: { type: Boolean, default: false },
  isVerified: { type: Boolean, default: false }, // Se vuelve true al confirmar email
  verificationToken: String,
  resetPasswordToken: String,
  resetPasswordExpire: Date
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);