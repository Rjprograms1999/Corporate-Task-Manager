import React, { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext";
import axios from "axios";
import EditTeamForm from "./EditTeamForm";

const TeamList = () => {
  const { teams, fetchTeams } = useContext(AppContext);
  const [editingTeam, setEditingTeam] = useState(null);

  const deleteTeam = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/teams/${id}`);
      fetchTeams();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow-md">
      <h2 className="text-xl font-bold mb-4">Teams</h2>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Name</th>
            <th className="border p-2">Lead</th>
            <th className="border p-2">Members</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {teams.map((team) => (
            <tr key={team._id}>
              <td className="border p-2">{team.name}</td>
              <td className="border p-2">{team.lead}</td>
              <td className="border p-2">{team.members.join(", ")}</td>
              <td className="border p-2">
                <button onClick={() => setEditingTeam(team)} className="bg-yellow-500 text-white p-1 rounded mr-2 hover:bg-yellow-600">
                  Edit
                </button>
                <button onClick={() => deleteTeam(team._id)} className="bg-red-600 text-white p-1 rounded hover:bg-red-700">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {editingTeam && <EditTeamForm team={editingTeam} onClose={() => setEditingTeam(null)} />}
    </div>
  );
};

export default TeamList;
