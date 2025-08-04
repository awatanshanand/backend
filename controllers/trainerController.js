const Trainer = require('../models/trainer');

// Create Trainer
exports.createTrainer = async (req, res) => {
  try {
    const trainer = new Trainer(req.body);
    await trainer.save();
    res.status(201).json(trainer);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get All Trainers
exports.getTrainers = async (req, res) => {
  const trainers = await Trainer.find();
  res.json(trainers);
};

// Get Trainer by ID
exports.getTrainerById = async (req, res) => {
  const trainer = await Trainer.findById(req.params.id);
  if (!trainer) return res.status(404).json({ error: 'Trainer not found' });
  res.json(trainer);
};

// Update Trainer
exports.updateTrainer = async (req, res) => {
  try {
    const trainer = await Trainer.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!trainer) return res.status(404).json({ error: 'Trainer not found' });
    res.json(trainer);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete Trainer
exports.deleteTrainer = async (req, res) => {
  const trainer = await Trainer.findByIdAndDelete(req.params.id);
  if (!trainer) return res.status(404).json({ error: 'Trainer not found' });
  res.json({ message: 'Trainer deleted' });
};
