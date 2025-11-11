import axios from "axios";

const API_URL = "http://localhost:5000/api/projects";

export const getProjects = async () => {
  try {
    const res = await axios.get(API_URL);
    return res.data;
  } catch (error) {
    console.error("Error fetching projects:", error);
    return []; // return empty array instead of undefined
  }
};

export const addProject = async (project) => {
  try {
    const res = await axios.post(API_URL, project);
    return res.data;
  } catch (error) {
    console.error("Error adding project:", error);
  }
};
