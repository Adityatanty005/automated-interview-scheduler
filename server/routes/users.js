const express = require("express");
const User = require("../models/User");
const Availability = require("../models/Availability");

const router = express.Router();

// Create user
router.post("/", async (req, res) => {
  try {
    const { name, email, role } = req.body;
    const user = new User({ name, email, role });
    await user.save();
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get user by email
router.get("/:email", async (req, res) => {
  try {
    const user = await User.findOne({ email: req.params.email }).populate(
      "availability",
    );
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Submit availability
router.post("/:email/availability", async (req, res) => {
  try {
    const user = await User.findOne({ email: req.params.email });
    if (!user) return res.status(404).json({ error: "User not found" });

    const { text } = req.body;
    const { parseAvailability } = require("../utils/openaiParser");
    const slots = await parseAvailability(text);
    console.log("Parsed slots:", slots);
    const availabilities = [];
    for (const slot of slots) {
      const availability = new Availability({
        user: user._id,
        startTime: new Date(slot.startTime),
        endTime: new Date(slot.endTime),
      });
      await availability.save();
      availabilities.push(availability);
      user.availability.push(availability._id);
    }
    await user.save();

    res.status(201).json(availabilities);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
