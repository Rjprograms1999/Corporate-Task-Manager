import React, { useState, useContext } from "react";
import { AppContext } from "../../context/AppContext";
import axios from "axios";

const EditTeamForm = ({ team, onClose }) => {
  const { fetchTeams, setError } = useContext(AppContext);
  const [formData, setFormData] = useState({
    name: team.name || "",
    lead: team.lead || "",
    members: team.members.join(", ") || "",
    isAlpha: team.isAlpha || false,
  });
  const [formError, setFormError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/teams/${team._id}`, {
        ...formData,
        members: formData.members.split(",").map((m) => m.trim()),
      });
      fetchTeams();
      setFormError(null);
      setError(null);
      onClose(); // Close the form after successful update
    } catch (error) {
      setFormError(error.response?.data?.error || "Failed to update team.");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Edit Team</h2>
        {formError && <p className="text-red-600 mb-4">{formError}</p>}
        <input type="text" placeholder="Team Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="border p-2 mb-2 w-full rounded" required />
        <input type="text" placeholder="Team Lead" value={formData.lead} onChange={(e) => setFormData({ ...formData, lead: e.target.value })} className="border p-2 mb-2 w-full rounded" required />
        <input type="text" placeholder="Members (comma-separated)" value={formData.members} onChange={(e) => setFormData({ ...formData, members: e.target.value })} className="border p-2 mb-2 w-full rounded" />
        <label className="flex items-center mb-4">
          <input type="checkbox" checked={formData.isAlpha} onChange={(e) => setFormData({ ...formData, isAlpha: e.target.checked })} className="mr-2" />
          Is Alpha Team
        </label>
        <div className="flex gap-2">
          <button type="submit" className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
            Update Team
          </button>
          <button type="button" onClick={onClose} className="bg-gray-600 text-white p-2 rounded hover:bg-gray-700">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditTeamForm;
