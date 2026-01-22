const express = require("express");
const User = require("../models/User");
const Availability = require("../models/Availability");

const router = express.Router();

// Propose interview slots
router.post("/propose", async (req, res) => {
  try {
    const { candidateEmail, interviewerEmail } = req.body;

    const candidate = await User.findOne({ email: candidateEmail }).populate(
      "availability",
    );
    const interviewer = await User.findOne({
      email: interviewerEmail,
    }).populate("availability");

    if (!candidate || !interviewer)
      return res.status(404).json({ error: "User not found" });

    // Simple matching: find overlapping slots
    const candidateSlots = candidate.availability.filter((a) => a.isAvailable);
    const interviewerSlots = interviewer.availability.filter(
      (a) => a.isAvailable,
    );

    const proposedSlots = [];
    for (const cSlot of candidateSlots) {
      for (const iSlot of interviewerSlots) {
        if (
          cSlot.startTime < iSlot.endTime &&
          iSlot.startTime < cSlot.endTime
        ) {
          // Overlap
          const start = new Date(Math.max(cSlot.startTime, iSlot.startTime));
          const end = new Date(Math.min(cSlot.endTime, iSlot.endTime));
          if (start < end) {
            proposedSlots.push({ startTime: start, endTime: end });
          }
        }
      }
    }

    // Sort and take up to 3
    proposedSlots.sort((a, b) => a.startTime - b.startTime);
    const topSlots = proposedSlots.slice(0, 3);
    console.log("Proposed slots:", topSlots);

    // Send invites for the top slot if available
    if (topSlots.length > 0) {
      const { sendInterviewInvite } = require("../utils/emailSender");
      const topSlot = topSlots[0];
      await sendInterviewInvite(
        candidate.email,
        "Interview Scheduled",
        topSlot.startTime,
        topSlot.endTime,
        "Your interview is scheduled.",
      );
      await sendInterviewInvite(
        interviewer.email,
        "Interview Scheduled",
        topSlot.startTime,
        topSlot.endTime,
        "You have an interview scheduled.",
      );
    }

    res.json({ proposedSlots: topSlots });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
