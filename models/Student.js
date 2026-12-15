const mongoose = require('mongoose');

// Schema defines the structure of a Student document in MongoDB
const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    age: { type: Number, required: true, min: 1 },
    major: { type: String, required: true },
    gpa: { type: Number, min: 0, max: 4, default: 0 }
  },
  { timestamps: true }
);

// Model represents the "students" collection
module.exports = mongoose.model('Student', studentSchema);
