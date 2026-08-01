import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const [selectedTeam, setSelectedTeam] = useState("Alpha");

  const handleTeamChange = (e) => {
    const team = e.target.value;
    setSelectedTeam(team);
    if (team === "Alpha") {
      navigate("/alpha");
    } else {
      navigate(`/beta/${team}`);
    }
  };

  return (
    <nav className="bg-slate-800 p-4 text-white">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">Corporate Task Manager</h1>
        <div className="flex gap-4">
          <Link to="/alpha" className="hover:underline">
            Team Alpha
          </Link>
          <select className="p-2 rounded bg-slate-600" value={selectedTeam} onChange={handleTeamChange}>
            <option value="Alpha">Team Alpha</option>
            <option value="BetaB">Team BetaB</option>
            <option value="BetaC">Team BetaC</option>
          </select>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
