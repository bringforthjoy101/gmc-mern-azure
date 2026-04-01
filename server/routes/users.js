// ─────────────────────────────────────────────────────────────────────────────
// server/routes/users.js
//
// Express Router — /api/users
//
// Exposes four CRUD endpoints for the User resource:
//   GET    /api/users          → return all users
//   POST   /api/users          → create a new user
//   PUT    /api/users/:id      → update a user by _id
//   DELETE /api/users/:id      → remove a user by _id
// ─────────────────────────────────────────────────────────────────────────────

'use strict';

const express = require('express');
const router  = express.Router();
const User    = require('../models/User');

// ── GET /api/users ───────────────────────────────────────────────────────────
// Returns every user document in the collection.
router.get('/', async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json({ success: true, count: users.length, data: users });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── POST /api/users ──────────────────────────────────────────────────────────
// Creates a new user from the JSON body.
// Expected body: { "name": "Alice", "email": "alice@example.com", "age": 28 }
router.post('/', async (req, res) => {
  try {
    const { name, email, age } = req.body;
    const user = await new User({ name, email, age }).save();
    res.status(201).json({ success: true, message: 'User created', data: user });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// ── PUT /api/users/:id ───────────────────────────────────────────────────────
// Updates a user by MongoDB _id. Only the fields included in the body change.
router.put('/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.status(200).json({ success: true, message: 'User updated', data: user });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// ── DELETE /api/users/:id ────────────────────────────────────────────────────
// Removes a user by MongoDB _id and returns the deleted document.
router.delete('/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.status(200).json({ success: true, message: 'User deleted', data: user });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

module.exports = router;
