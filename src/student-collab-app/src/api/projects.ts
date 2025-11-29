import axios from 'axios';

const API_URL = 'http://localhost:5000/api/projects';

// Function to create a new project
export const createProject = async (projectData) => {
    const response = await axios.post(API_URL, projectData);
    return response.data;
};

// Function to get all projects
export const getProjects = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

// Function to get a project by ID
export const getProjectById = async (projectId) => {
    const response = await axios.get(`${API_URL}/${projectId}`);
    return response.data;
};

// Function to update a project
export const updateProject = async (projectId, projectData) => {
    const response = await axios.put(`${API_URL}/${projectId}`, projectData);
    return response.data;
};

// Function to delete a project
export const deleteProject = async (projectId) => {
    const response = await axios.delete(`${API_URL}/${projectId}`);
    return response.data;
};