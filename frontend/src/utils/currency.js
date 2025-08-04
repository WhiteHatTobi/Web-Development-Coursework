// Format price in Nepali Rupees
export const formatPrice = (price) => {
  if (!price && price !== 0) return 'NPR 0';
  
  return new Intl.NumberFormat('en-NP', {
    style: 'currency',
    currency: 'NPR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

// Format price without currency symbol (just the number)
export const formatPriceNumber = (price) => {
  if (!price && price !== 0) return '0';
  
  return new Intl.NumberFormat('en-NP', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

// Get currency symbol
export const getCurrencySymbol = () => 'NPR'; 