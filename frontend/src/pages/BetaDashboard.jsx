import React, { useContext, useEffect } from "react";
import { useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import BetaTaskList from "../components/beta/BetaTaskList";

const BetaDashboard = () => {
  const { setFilters, teams } = useContext(AppContext);
  const { teamName } = useParams();

  useEffect(() => {
    // Find team ID based on teamName
    const team = teams.find((t) => t.name === teamName);
    if (team) {
      setFilters((prev) => ({ ...prev, team: team._id }));
    }
  }, [teamName, teams, setFilters]);

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">{teamName} Dashboard</h2>
      <BetaTaskList />
    </div>
  );
};

export default BetaDashboard;
