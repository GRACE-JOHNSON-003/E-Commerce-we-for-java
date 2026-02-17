// Currency conversion utility
// 1 USD = 83 INR (approximate conversion rate)
const USD_TO_INR_RATE = 83;

/**
 * Convert USD price to INR
 * @param {number} usdPrice - Price in USD
 * @returns {number} Price in INR
 */
export const convertToINR = (usdPrice) => {
  if (typeof usdPrice !== 'number' || isNaN(usdPrice)) {
    return 0;
  }
  return usdPrice * USD_TO_INR_RATE;
};

/**
 * Format price in INR currency
 * @param {number} price - Price in INR
 * @returns {string} Formatted price string (e.g., "₹1,234.56")
 */
export const formatINR = (price) => {
  if (typeof price !== 'number' || isNaN(price)) {
    return '₹0.00';
  }
  return `₹${price.toLocaleString('en-IN', { 
    minimumFractionDigits: 2, 
    maximumFractionDigits: 2 
  })}`;
};

/**
 * Format USD price and convert to INR
 * @param {number} usdPrice - Price in USD
 * @returns {string} Formatted price string in INR (e.g., "₹1,234.56")
 */
export const formatPrice = (usdPrice) => {
  const inrPrice = convertToINR(usdPrice);
  return formatINR(inrPrice);
};
