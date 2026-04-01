// ─────────────────────────────────────────────────────────────────────────────
// server/models/User.js
//
// Mongoose Schema & Model for a User document.
// This is the same resource pattern used in the REST API checkpoint — kept
// intentionally familiar so the focus stays on the deployment workflow.
// ─────────────────────────────────────────────────────────────────────────────

'use strict';

const mongoose = require('mongoose');

// Define the shape of a User document in MongoDB
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    age: {
      type: Number,
      min: [0, 'Age must be positive'],
    },
  },
  {
    // Automatically manage createdAt / updatedAt fields
    timestamps: true,
  }
);

// Compile schema → Model and export
module.exports = mongoose.model('User', userSchema);
