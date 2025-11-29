import axios from 'axios';

const API_URL = 'http://localhost:5000/api/reviews';

// Function to submit a review
export const submitReview = async (reviewData) => {
    try {
        const response = await axios.post(`${API_URL}/submit`, reviewData);
        return response.data;
    } catch (error) {
        throw new Error('Error submitting review: ' + error.message);
    }
};

// Function to get reviews for a specific project
export const getReviewsByProjectId = async (projectId) => {
    try {
        const response = await axios.get(`${API_URL}/project/${projectId}`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching reviews: ' + error.message);
    }
};

// Function to get a specific review by its ID
export const getReviewById = async (reviewId) => {
    try {
        const response = await axios.get(`${API_URL}/${reviewId}`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching review: ' + error.message);
    }
};

// Function to update a review
export const updateReview = async (reviewId, updatedData) => {
    try {
        const response = await axios.put(`${API_URL}/${reviewId}`, updatedData);
        return response.data;
    } catch (error) {
        throw new Error('Error updating review: ' + error.message);
    }
};

// Function to delete a review
export const deleteReview = async (reviewId) => {
    try {
        const response = await axios.delete(`${API_URL}/${reviewId}`);
        return response.data;
    } catch (error) {
        throw new Error('Error deleting review: ' + error.message);
    }
};