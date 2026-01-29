import api from './api';

/**
 * Analyze food product by barcode
 * @param {string} barcode - The product barcode
 * @returns {Promise} API response with product analysis
 */
export const analyzeFoodByBarcode = async (barcode) => {
  try {
    const response = await api.post('/foods/analyze-food', { barcode });
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.message || 'Failed to analyze product');
    } else if (error.request) {
      throw new Error('No response from server. Please check your connection.');
    } else {
      throw new Error('An error occurred while analyzing the product');
    }
  }
};

/**
 * Get all foods (for reference)
 * @returns {Promise} API response with all foods
 */
export const getAllFoods = async () => {
  try {
    const response = await api.get('/foods');
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch foods list');
  }
};
