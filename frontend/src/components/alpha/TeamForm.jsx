import React, { useState, useContext } from "react";
import { AppContext } from "../../context/AppContext";
import axios from "axios";

const TeamForm = () => {
  const { fetchTeams } = useContext(AppContext);
  const [formData, setFormData] = useState({ name: "", lead: "", members: "", isAlpha: false });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/teams", {
        ...formData,
        members: formData.members.split(",").map((m) => m.trim()),
      });
      fetchTeams();
      setFormData({ name: "", lead: "", members: "", isAlpha: false });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md">
      <h2 className="text-xl font-bold mb-4">Create Team</h2>
      <input type="text" placeholder="Team Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="border p-2 mb-2 w-full rounded" />
      <input type="text" placeholder="Team Lead" value={formData.lead} onChange={(e) => setFormData({ ...formData, lead: e.target.value })} className="border p-2 mb-2 w-full rounded" />
      <input type="text" placeholder="Members (comma-separated)" value={formData.members} onChange={(e) => setFormData({ ...formData, members: e.target.value })} className="border p-2 mb-2 w-full rounded" />
      <label className="flex items-center mb-4">
        <input type="checkbox" checked={formData.isAlpha} onChange={(e) => setFormData({ ...formData, isAlpha: e.target.checked })} className="mr-2" />
        Is Alpha Team
      </label>
      <button type="submit" className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
        Create Team
      </button>
    </form>
  );
};

export default TeamForm;
