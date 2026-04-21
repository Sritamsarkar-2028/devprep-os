const mongoose = require('mongoose');

const NoteSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: ['System Design', 'GATE', 'General', 'Web Dev', 'AI/ML', 'Cloud', 'DevOps'],
    default: 'General',
  },
}, { timestamps: true });

module.exports = mongoose.model('Note', NoteSchema);
