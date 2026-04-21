const mongoose = require('mongoose');

const DSAQuestionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  link: {
    type: String,
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    default: 'Easy',
  },
  status: {
    type: String,
    enum: ['Pending', 'Attempted', 'Solved'],
    default: 'Pending',
  },
  notes: {
    type: String,
  },
}, { timestamps: true });

module.exports = mongoose.model('DSAQuestion', DSAQuestionSchema);
