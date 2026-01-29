const { HEALTH_THRESHOLDS, RATINGS } = require('./constants');

/**
 * Calculate health status based on nutrition values
 * @param {Object} nutrition - Nutrition object with fat, sodium, fiber, sugar, additives
 * @returns {Object} Health analysis result
 */
function analyzeHealth(nutrition) {
  let unhealthyFactors = 0;
  let messages = [];

  // Check fat content
  if (nutrition.fat > HEALTH_THRESHOLDS.FAT) {
    unhealthyFactors++;
    messages.push(`High fat content (${nutrition.fat}g)`);
  }

  // Check sodium content
  if (nutrition.sodium > HEALTH_THRESHOLDS.SODIUM) {
    unhealthyFactors++;
    messages.push(`High sodium content (${nutrition.sodium}mg)`);
  }

  // Check fiber content
  if (nutrition.fiber < HEALTH_THRESHOLDS.FIBER) {
    unhealthyFactors++;
    messages.push(`Low fiber content (${nutrition.fiber}g)`);
  }

  // Check sugar content
  if (nutrition.sugar > HEALTH_THRESHOLDS.SUGAR) {
    messages.push(`High sugar content (${nutrition.sugar}g)`);
  }

  // Determine health status and rating
  let healthyStatus;
  let rating;

  if (unhealthyFactors === 0) {
    healthyStatus = 'Healthy';
    rating = RATINGS.EXCELLENT;
  } else if (unhealthyFactors === 1) {
    healthyStatus = 'Moderately Healthy';
    rating = RATINGS.GOOD;
  } else if (unhealthyFactors === 2) {
    healthyStatus = 'Moderately Unhealthy';
    rating = nutrition.additives > 5 ? RATINGS.POOR : RATINGS.MODERATE;
  } else {
    healthyStatus = 'Unhealthy';
    rating = unhealthyFactors >= 3 ? RATINGS.BAD : RATINGS.POOR;
  }

  // Adjust rating based on additives
  if (nutrition.additives > 5 && rating > 1) {
    rating = Math.max(1, rating - 1);
    messages.push('High number of additives');
  }

  // Create message
  const message = messages.length > 0
    ? `This product has ${messages.join(', ').toLowerCase()}`
    : 'This product has good nutritional values';

  return {
    healthyStatus,
    rating,
    message,
  };
}

module.exports = { analyzeHealth };
