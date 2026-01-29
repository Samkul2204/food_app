const fs = require('fs').promises;
const path = require('path');

// This script validates the data files
const validateData = async () => {
  try {
    console.log('Validating data files...');

    // Validate foods.json
    const foodsPath = path.join(__dirname, 'foods.json');
    const foodsData = await fs.readFile(foodsPath, 'utf8');
    const foods = JSON.parse(foodsData);

    console.log(`✓ Foods database: ${foods.length} products`);

    // Validate recommendations.json
    const recsPath = path.join(__dirname, 'recommendations.json');
    const recsData = await fs.readFile(recsPath, 'utf8');
    const recommendations = JSON.parse(recsData);

    console.log(`✓ Recommendations database: ${recommendations.length} dishes`);

    console.log('\n✅ Data validation completed successfully!');
  } catch (error) {
    console.error('❌ Error validating data:', error.message);
    process.exit(1);
  }
};

validateData();
