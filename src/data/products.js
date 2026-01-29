export const productsDatabase = {
  'balaji-snacks': {
    name: 'Balaji Wafers',
    category: 'Snacks',
    healthScore: 4.5,
    popularityScore: 8.5,
    overallRating: 6.5,
    nutritionInfo: {
      calories: 520,
      fat: '30g',
      carbs: '58g',
      protein: '6g',
      sodium: '850mg'
    },
    pros: ['Popular brand', 'Great taste', 'Affordable'],
    cons: ['High in calories', 'High sodium content', 'Contains preservatives']
  },
  'lays-chips': {
    name: 'Lays Chips',
    category: 'Snacks',
    healthScore: 4.2,
    popularityScore: 9.0,
    overallRating: 6.6,
    nutritionInfo: {
      calories: 540,
      fat: '32g',
      carbs: '55g',
      protein: '7g',
      sodium: '900mg'
    },
    pros: ['World-renowned brand', 'Multiple flavors', 'Crispy texture'],
    cons: ['High calories', 'High sodium', 'Processed food']
  },
  'kurkure': {
    name: 'Kurkure',
    category: 'Snacks',
    healthScore: 4.0,
    popularityScore: 8.8,
    overallRating: 6.4,
    nutritionInfo: {
      calories: 510,
      fat: '28g',
      carbs: '60g',
      protein: '5g',
      sodium: '820mg'
    },
    pros: ['Unique texture', 'Popular in India', 'Variety of flavors'],
    cons: ['High calories', 'Contains MSG', 'High sodium']
  },
  'healthy-snack': {
    name: 'Roasted Makhana',
    category: 'Healthy Snacks',
    healthScore: 8.5,
    popularityScore: 7.0,
    overallRating: 7.8,
    nutritionInfo: {
      calories: 180,
      fat: '8g',
      carbs: '25g',
      protein: '8g',
      sodium: '200mg'
    },
    pros: ['Low calorie', 'High protein', 'Natural ingredients', 'Gluten-free'],
    cons: ['More expensive', 'Less crunchy than chips']
  }
};

export const getAlternatives = (productKey) => {
  const alternatives = {
    'balaji-snacks': [
      {
        name: 'Roasted Makhana (Fox Nuts)',
        healthScore: 8.5,
        reason: 'Much healthier alternative with lower calories and natural ingredients',
        price: '₹150-200',
        availability: 'Available on BigBasket, Amazon'
      },
      {
        name: 'Baked Veggie Chips',
        healthScore: 7.5,
        reason: 'Baked instead of fried, contains real vegetables',
        price: '₹120-180',
        availability: 'Available on Swiggy Instamart, Blinkit'
      },
      {
        name: 'Roasted Chickpeas',
        healthScore: 8.0,
        reason: 'High protein, high fiber, low fat snack',
        price: '₹100-150',
        availability: 'Available in local stores and online'
      },
      {
        name: 'Popcorn (Air-popped)',
        healthScore: 7.8,
        reason: 'Low calorie whole grain snack',
        price: '₹80-120',
        availability: 'Available everywhere'
      }
    ]
  };

  return alternatives[productKey] || alternatives['balaji-snacks'];
};

export const analyzeProduct = (imageName) => {
  const keywords = imageName.toLowerCase();
  
  if (keywords.includes('balaji') || keywords.includes('wafer')) {
    return { key: 'balaji-snacks', ...productsDatabase['balaji-snacks'] };
  } else if (keywords.includes('lays') || keywords.includes('chip')) {
    return { key: 'lays-chips', ...productsDatabase['lays-chips'] };
  } else if (keywords.includes('kurkure')) {
    return { key: 'kurkure', ...productsDatabase['kurkure'] };
  } else if (keywords.includes('makhana') || keywords.includes('healthy')) {
    return { key: 'healthy-snack', ...productsDatabase['healthy-snack'] };
  }
  
  return { key: 'balaji-snacks', ...productsDatabase['balaji-snacks'] };
};
