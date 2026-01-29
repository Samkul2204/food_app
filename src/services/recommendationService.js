import api from './api';

/**
 * Get food recommendations with optional price filter
 * @param {number|null} price - Maximum price filter (null for all)
 * @returns {Promise} API response with recommendations
 */
export const getRecommendations = async (price = null) => {
  try {
    const params = {};
    if (price !== null) {
      params.price = price;
    }

    const response = await api.get('/recommendations', { params });
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.message || 'Failed to fetch recommendations');
    } else if (error.request) {
      throw new Error('No response from server. Please check your connection.');
    } else {
      throw new Error('An error occurred while fetching recommendations');
    }
  }
};

/**
 * Get recommendation by ID
 * @param {string} id - Recommendation ID
 * @returns {Promise} API response with recommendation details
 */
export const getRecommendationById = async (id) => {
  try {
    const response = await api.get(`/recommendations/${id}`);
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch recommendation details');
  }
};
