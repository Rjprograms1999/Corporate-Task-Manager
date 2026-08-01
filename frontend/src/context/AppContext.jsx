// frontend/src/context/AppContext.js
import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [teams, setTeams] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({ team: "", priority: "", sort: "" });

  const fetchTeams = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/teams");
      setTeams(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchTasks = async () => {
    try {
      const params = new URLSearchParams(filters).toString();
      const res = await axios.get(`http://localhost:5000/api/tasks?${params}`);
      setTasks(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchTeams();
    fetchTasks();
  }, [filters]);

  return <AppContext.Provider value={{ teams, tasks, setTasks, filters, setFilters, fetchTeams, fetchTasks }}>{children}</AppContext.Provider>;
};
