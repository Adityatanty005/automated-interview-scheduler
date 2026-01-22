// Mock AI parser for demo purposes (avoids OpenAI costs)
// In production, integrate with OpenAI API

const parseAvailability = async (text) => {
  // Mock AI parser for demo purposes (avoids OpenAI costs)
  // In production, replace with actual OpenAI API call
  try {
    // Simple mock: parse basic patterns like "9 AM to 5 PM on Monday"
    const mockSlots = [
      {
        startTime: "2026-01-27T09:00:00.000Z", // Example: Monday 9 AM
        endTime: "2026-01-27T17:00:00.000Z", // Monday 5 PM
      },
      {
        startTime: "2026-01-28T09:00:00.000Z", // Tuesday 9 AM
        endTime: "2026-01-28T17:00:00.000Z", // Tuesday 5 PM
      },
    ];
    console.log("Mock parsed slots:", mockSlots);
    return mockSlots;
  } catch (error) {
    console.error("Error in mock parsing:", error);
    return [];
  }
};

module.exports = { parseAvailability };
