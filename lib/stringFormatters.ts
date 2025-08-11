// String formatting functions for pizza builder
export const formatPrice = (price: number): string => {
  return `$${price.toFixed(2)}`;
};

export const formatIngredientCount = (count: number): string => {
  return `${count} ingredient${count !== 1 ? 's' : ''} added`;
};

export const formatOrderTotal = (basePrice: number, ingredientsPrice: number): string => {
  return `Order Your Pizza (${formatPrice(basePrice + ingredientsPrice)})`;
};

export const formatErrorMessage = (error: string): string => {
  return `Failed to order pizza: ${error || 'Please try again later'}`;
};