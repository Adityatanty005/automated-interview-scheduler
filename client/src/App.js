import "./App.css";
import AvailabilityForm from "./components/AvailabilityForm";
import ScheduleProposal from "./components/ScheduleProposal";

function App() {
  return (
    <div className="App">
      <h1>Interview Scheduler</h1>
      <AvailabilityForm />
      <ScheduleProposal />
    </div>
  );
}

export default App;
