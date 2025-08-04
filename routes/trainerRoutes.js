const express = require('express');
const router = express.Router();
const trainerController = require('../controllers/trainerController');
const { trainerSchema } = require('../validations/trainer');
const validate = require('../middlewares/validate');

// Create Trainer (with validation)
router.post('/', validate(trainerSchema), trainerController.createTrainer);

// Update Trainer (with validation)
router.put('/:id', validate(trainerSchema), trainerController.updateTrainer);

// The rest as before
router.get('/', trainerController.getTrainers);
router.get('/:id', trainerController.getTrainerById);
router.delete('/:id', trainerController.deleteTrainer);

module.exports = router;

