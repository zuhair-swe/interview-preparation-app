const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: [true, 'Please provide a question'],
      trim: true,
    },
    answer: {
      type: String,
      required: [true, 'Please provide an answer'],
    },
    category: {
      type: String,
      required: [true, 'Please provide a category'],
      enum: [
        'JavaScript',
        'React',
        'Node.js',
        'CSS',
        'HTML',
        'TypeScript',
        'Databases',
        'System Design',
        'DSA',        // Data Structures & Algorithms
        'General',
      ],
    },
    difficulty: {
      type: String,
      required: true,
      enum: ['Easy', 'Medium', 'Hard'],
      default: 'Medium',
    },
    tags: [
      {
        type: String,
        trim: true,
      },
    ],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

// ─── Text index for search functionality ─────────────────────────────────────
// This allows MongoDB's $text operator for full-text search
questionSchema.index({ question: 'text', answer: 'text', tags: 'text' });

module.exports = mongoose.model('Question', questionSchema);