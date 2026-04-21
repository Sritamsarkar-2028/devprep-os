const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const DSAQuestion = require('../models/DSAQuestion');

// @route   GET api/dsa
// @desc    Get all DSA questions for user
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const questions = await DSAQuestion.find({ user: req.user.id }).sort({ date: -1 });
    res.json(questions);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST api/dsa
// @desc    Add new DSA question
// @access  Private
router.post('/', auth, async (req, res) => {
  const { title, link, difficulty, status, notes } = req.body;

  try {
    const newQuestion = new DSAQuestion({
      title,
      link,
      difficulty,
      status,
      notes,
      user: req.user.id,
    });

    const question = await newQuestion.save();
    res.json(question);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT api/dsa/:id
// @desc    Update DSA question
// @access  Private
router.put('/:id', auth, async (req, res) => {
  const { title, link, difficulty, status, notes } = req.body;

  // Build question object
  const questionFields = {};
  if (title) questionFields.title = title;
  if (link) questionFields.link = link;
  if (difficulty) questionFields.difficulty = difficulty;
  if (status) questionFields.status = status;
  if (notes) questionFields.notes = notes;

  try {
    let question = await DSAQuestion.findById(req.params.id);

    if (!question) return res.status(404).json({ message: 'Question not found' });

    // Make sure user owns question
    if (question.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    question = await DSAQuestion.findByIdAndUpdate(
      req.params.id,
      { $set: questionFields },
      { new: true }
    );

    res.json(question);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   DELETE api/dsa/:id
// @desc    Delete DSA question
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    let question = await DSAQuestion.findById(req.params.id);

    if (!question) return res.status(404).json({ message: 'Question not found' });

    // Make sure user owns question
    if (question.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await DSAQuestion.findByIdAndRemove(req.params.id);

    res.json({ message: 'Question removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
