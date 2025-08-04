const Joi = require('joi');

const trainerSchema = Joi.object({
  name: Joi.string().min(2).max(50).required(),
  email: Joi.string().email().required()
   .messages({
      'string.email': 'Email must be a valid email address',
      'any.required': 'Email is required',
    }),
  phone: Joi.string()
    .pattern(/^\d{10}$/)
    .length(10)
    .required()
    .messages({
      'string.pattern.base': 'Phone number must contain exactly 10 digits',
      'string.length': 'Phone number must be exactly 10 digits',
      'any.required': 'Phone number is required',
    }),
  expertise: Joi.string().required(),
  experience: Joi.number().min(0.1).required()
   .messages({
      'number.min': 'Experience must be at least 0.1 years (no zero allowed)',
      'any.required': 'Experience is required',
    }),
  
});

module.exports = { trainerSchema };
