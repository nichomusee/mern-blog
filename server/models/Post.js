const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, minlength: 3, maxlength: 200 },
  body: { type: String, required: true, minlength: 10 },
  imageUrl: { type: String },
  tags: [{ type: String }],
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  // For Task 5 (comments), we can extend later
}, { timestamps: true });

module.exports = mongoose.model('Post', postSchema);
