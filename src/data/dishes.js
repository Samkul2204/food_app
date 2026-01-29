export const dishSuggestions = {
  'balaji-snacks': {
    zomato: [
      {
        name: 'Pav Bhaji',
        restaurant: 'Sardar Pav Bhaji',
        description: 'Spicy vegetable curry served with butter-toasted bread rolls',
        priceRange: '₹80-150',
        rating: 4.5,
        image: '🍛',
        complement: 'Pairs well with crunchy snacks as a side'
      },
      {
        name: 'Vada Pav',
        restaurant: 'Ashok Vada Pav',
        description: 'Mumbai street food - spiced potato fritter in a bread bun',
        priceRange: '₹30-60',
        rating: 4.3,
        image: '🥪',
        complement: 'Classic combination with wafers'
      },
      {
        name: 'Masala Dosa',
        restaurant: 'Saravana Bhavan',
        description: 'Crispy rice crepe filled with spiced potato mixture',
        priceRange: '₹100-180',
        rating: 4.6,
        image: '🫓',
        complement: 'Enjoy with chips for extra crunch'
      },
      {
        name: 'Chole Bhature',
        restaurant: 'Haldiram\'s',
        description: 'Spicy chickpea curry with fluffy fried bread',
        priceRange: '₹120-200',
        rating: 4.4,
        image: '🍛',
        complement: 'Wafers add a nice texture contrast'
      }
    ],
    swiggy: [
      {
        name: 'Paneer Tikka Sandwich',
        restaurant: 'Cafe Coffee Day',
        description: 'Grilled sandwich with spiced cottage cheese',
        priceRange: '₹140-200',
        rating: 4.2,
        image: '🥪',
        complement: 'Snacks make a great side with sandwiches'
      },
      {
        name: 'Mexican Nachos',
        restaurant: 'Taco Bell',
        description: 'Crispy nachos with cheese, salsa, and jalapeños',
        priceRange: '₹180-250',
        rating: 4.4,
        image: '🌮',
        complement: 'Similar crunchy texture to your snack'
      },
      {
        name: 'Loaded Fries',
        restaurant: 'McDonald\'s',
        description: 'Crispy fries topped with cheese and spices',
        priceRange: '₹120-180',
        rating: 4.3,
        image: '🍟',
        complement: 'Great with additional crunchy snacks'
      },
      {
        name: 'Veggie Burger Combo',
        restaurant: 'Burger King',
        description: 'Crispy veggie patty burger with fries and drink',
        priceRange: '₹150-220',
        rating: 4.2,
        image: '🍔',
        complement: 'Chips complement burger meals perfectly'
      },
      {
        name: 'Peri Peri Chicken Wrap',
        restaurant: 'KFC',
        description: 'Spicy grilled chicken wrapped in soft tortilla',
        priceRange: '₹180-240',
        rating: 4.5,
        image: '🌯',
        complement: 'Wafers add crunch to your meal'
      }
    ]
  }
};

export const getDishSuggestions = (productKey) => {
  return dishSuggestions[productKey] || dishSuggestions['balaji-snacks'];
};
