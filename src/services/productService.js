import { analyzeProduct, getAlternatives } from '../data/products';
import { getDishSuggestions } from '../data/dishes';

export const analyzeProductImage = async (imageUri) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const imageName = imageUri.split('/').pop() || 'balaji-snacks';
      const product = analyzeProduct(imageName);
      resolve(product);
    }, 1500);
  });
};

export const fetchAlternatives = async (productKey) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const alternatives = getAlternatives(productKey);
      resolve(alternatives);
    }, 800);
  });
};

export const fetchDishSuggestions = async (productKey) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const dishes = getDishSuggestions(productKey);
      resolve(dishes);
    }, 1000);
  });
};
