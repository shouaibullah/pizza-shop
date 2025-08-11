// Type definitions for pizza builder data
import { IngredientCategory, PizzaSize } from './enums';

// Props types (data passed to components)
export interface PizzaBuilderProps {
  initialBase?: PizzaBase;
  onOrderComplete?: (pizza: CustomPizza) => void;
}

export interface IngredientItemProps {
  ingredient: Ingredient;
  disabled: boolean;
}

// Store types (global state data)
export interface PizzaBuilderState {
  selectedBase: PizzaBase | null;
  addedIngredients: Ingredient[];
  activeIngredient: Ingredient | null;
  isOrdering: boolean;
}

// Query types (API response data)
export interface PizzaBase {
  id: string;
  name: string;
  image: string;
  price: number;
  size: PizzaSize;
}

export interface Ingredient {
  id: string;
  name: string;
  image: string;
  price: number;
  category: IngredientCategory;
}

export interface CustomPizza {
  id: string;
  userId: string;
  base: PizzaBase;
  ingredients: Ingredient[];
  createdAt: Date;
}

export interface DragData {
  type: string;
  ingredient: Ingredient;
}