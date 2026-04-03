import React from "react";
import JobList from "./components/JobList";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>Job Board</h1>
      <JobList />
    </div>
  );
}

export default App;