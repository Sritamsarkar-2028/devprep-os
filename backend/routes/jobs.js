const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const JobApplication = require('../models/JobApplication');

// @route   GET api/jobs
// @desc    Get all jobs
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const jobs = await JobApplication.find({ user: req.user.id }).sort({ dateApplied: -1 });
    res.json(jobs);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST api/jobs
// @desc    Add new job
// @access  Private
router.post('/', auth, async (req, res) => {
  const { company, role, link, status } = req.body;

  try {
    const newJob = new JobApplication({
      company,
      role,
      link,
      status,
      user: req.user.id,
    });

    const job = await newJob.save();
    res.json(job);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT api/jobs/:id
// @desc    Update job
// @access  Private
router.put('/:id', auth, async (req, res) => {
  const { company, role, link, status } = req.body;

  const jobFields = {};
  if (company) jobFields.company = company;
  if (role) jobFields.role = role;
  if (link) jobFields.link = link;
  if (status) jobFields.status = status;

  try {
    let job = await JobApplication.findById(req.params.id);

    if (!job) return res.status(404).json({ message: 'Job not found' });

    if (job.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    job = await JobApplication.findByIdAndUpdate(
      req.params.id,
      { $set: jobFields },
      { new: true }
    );

    res.json(job);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   DELETE api/jobs/:id
// @desc    Delete job
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    let job = await JobApplication.findById(req.params.id);

    if (!job) return res.status(404).json({ message: 'Job not found' });

    if (job.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await JobApplication.findByIdAndRemove(req.params.id);

    res.json({ message: 'Job removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
