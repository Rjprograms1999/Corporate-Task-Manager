// frontend/src/components/beta/BetaTaskList.js
import React, { useContext } from "react";
import { AppContext } from "../../context/AppContext";
import axios from "axios";

const BetaTaskList = () => {
  const { tasks, fetchTasks } = useContext(AppContext);

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/api/tasks/${id}`, { status });
      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow-md">
      <h2 className="text-xl font-bold mb-4">Your Tasks</h2>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Title</th>
            <th className="border p-2">Priority</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Deadline</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task._id}>
              <td className="border p-2">{task.title}</td>
              <td className="border p-2">{task.priority}</td>
              <td className="border p-2">{task.status}</td>
              <td className="border p-2">{new Date(task.deadline).toLocaleDateString()}</td>
              <td className="border p-2">
                <select value={task.status} onChange={(e) => updateStatus(task._id, e.target.value)} className="border p-1 rounded">
                  <option value="Pending">Pending</option>
                  <option value="Completed">Completed</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BetaTaskList;
