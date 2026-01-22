import React, { useState } from "react";

const ScheduleProposal = () => {
  const [candidateEmail, setCandidateEmail] = useState("");
  const [interviewerEmail, setInterviewerEmail] = useState("");
  const [proposedSlots, setProposedSlots] = useState([]);
  const [message, setMessage] = useState("");

  const handlePropose = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/schedule/propose",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ candidateEmail, interviewerEmail }),
        },
      );
      if (!response.ok) throw new Error("Failed to propose slots");
      const data = await response.json();
      setProposedSlots(data.proposedSlots);
      setMessage("Slots proposed and emails sent!");
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div>
      <h2>Propose Interview Slots</h2>
      <div>
        <label>Candidate Email:</label>
        <input
          type="email"
          value={candidateEmail}
          onChange={(e) => setCandidateEmail(e.target.value)}
        />
      </div>
      <div>
        <label>Interviewer Email:</label>
        <input
          type="email"
          value={interviewerEmail}
          onChange={(e) => setInterviewerEmail(e.target.value)}
        />
      </div>
      <button onClick={handlePropose}>Propose Slots</button>
      {message && <p>{message}</p>}
      {proposedSlots.length > 0 && (
        <div>
          <h3>Proposed Slots:</h3>
          <ul>
            {proposedSlots.map((slot, index) => (
              <li key={index}>
                {new Date(slot.startTime).toLocaleString()} -{" "}
                {new Date(slot.endTime).toLocaleString()}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ScheduleProposal;
