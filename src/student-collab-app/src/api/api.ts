import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api'; // Replace with your backend URL

// Function to get all projects
export const getProjects = async () => {
    const response = await axios.get(`${API_BASE_URL}/projects`);
    return response.data;
};

// Function to create a new project
export const createProject = async (projectData) => {
    const response = await axios.post(`${API_BASE_URL}/projects`, projectData);
    return response.data;
};

// Function to update a project
export const updateProject = async (projectId, projectData) => {
    const response = await axios.put(`${API_BASE_URL}/projects/${projectId}`, projectData);
    return response.data;
};

// Function to delete a project
export const deleteProject = async (projectId) => {
    const response = await axios.delete(`${API_BASE_URL}/projects/${projectId}`);
    return response.data;
};

// Function to get reviews for a project
export const getReviews = async (projectId) => {
    const response = await axios.get(`${API_BASE_URL}/projects/${projectId}/reviews`);
    return response.data;
};

// Function to submit a review
export const submitReview = async (projectId, reviewData) => {
    const response = await axios.post(`${API_BASE_URL}/projects/${projectId}/reviews`, reviewData);
    return response.data;
};