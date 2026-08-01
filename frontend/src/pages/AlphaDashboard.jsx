import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import TeamForm from "../components/alpha/TeamForm";
import TaskForm from "../components/alpha/TaskForm";
import TaskList from "../components/alpha/TaskList";
import TeamList from "../components/alpha/TeamList";

const AlphaDashboard = () => {
  const { setFilters, teams } = useContext(AppContext);

  const handleFilterChange = (e) => {
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="container mx-auto p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <TeamForm />
        <TaskForm />
      </div>
      <div>
        <div className="mb-4 flex gap-4">
          <select name="team" onChange={handleFilterChange} className="border p-2 rounded">
            <option value="">All Teams</option>
            {teams.map((team) => (
              <option key={team._id} value={team._id}>
                {team.name}
              </option>
            ))}
          </select>
          <select name="priority" onChange={handleFilterChange} className="border p-2 rounded">
            <option value="">All Priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
          <select name="sort" onChange={handleFilterChange} className="border p-2 rounded">
            <option value="">Sort By</option>
            <option value="priority">Priority</option>
            <option value="deadline">Deadline</option>
          </select>
        </div>
        <TaskList />
        <TeamList />
      </div>
    </div>
  );
};

export default AlphaDashboard;
