import React, { useState, useContext } from "react";
import { AppContext } from "../../context/AppContext";
import axios from "axios";

const TaskForm = () => {
  const { teams, fetchTasks } = useContext(AppContext);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    team: "",
    priority: "Medium",
    deadline: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/tasks", formData);
      fetchTasks();
      setFormData({ title: "", description: "", team: "", priority: "Medium", deadline: "" });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md">
      <h2 className="text-xl font-bold mb-4">Create Task</h2>
      <input type="text" placeholder="Task Title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="border p-2 mb-2 w-full rounded" />
      <textarea placeholder="Description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="border p-2 mb-2 w-full rounded" />
      <select value={formData.team} onChange={(e) => setFormData({ ...formData, team: e.target.value })} className="border p-2 mb-2 w-full rounded">
        <option value="">Select Team</option>
        {teams.map((team) => (
          <option key={team._id} value={team._id}>
            {team.name}
          </option>
        ))}
      </select>
      <select value={formData.priority} onChange={(e) => setFormData({ ...formData, priority: e.target.value })} className="border p-2 mb-2 w-full rounded">
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>
      <input type="date" value={formData.deadline} onChange={(e) => setFormData({ ...formData, deadline: e.target.value })} className="border p-2 mb-2 w-full rounded" />
      <button type="submit" className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
        Create Task
      </button>
    </form>
  );
};

export default TaskForm;
