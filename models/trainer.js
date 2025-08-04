const { required } = require('joi');
const mongoose = require('mongoose');

const trainerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
    phone: { 
    type: String, 
    required: true,
    validate: {
      validator: function(v) {
        return /^\d{10}$/.test(v);   // Regex: exactly 10 digits
      },
      message: props => `${props.value} is not a valid 10-digit phone number!`
    }
  },
  expertise: { type: String, required: true },
  experience: { type: Number, required: true, min:0.1 }
});

module.exports = mongoose.model('Trainer', trainerSchema);
