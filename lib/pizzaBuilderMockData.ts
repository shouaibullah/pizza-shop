// Mock data for pizza builder
import { IngredientCategory, PizzaSize } from '@/types/enums';

export const mockStore = {};

export const mockQuery = {
  pizza: {
    getBases: [
      {
        id: "base-1",
        name: "Thin Crust",
        image: "https://images.unsplash.com/photo-1590083745251-4fdb0b285c6a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHxwaXp6YSUyMHRoaW4lMjBjcnVzdCUyMGZsYXRicmVhZHxlbnwwfDJ8fHwxNzU0NTUzMDExfDA&ixlib=rb-4.1.0&q=85",
        price: 12.99,
        size: PizzaSize.MEDIUM
      },
      {
        id: "base-2", 
        name: "Thick Crust",
        image: "https://images.unsplash.com/photo-1590083745251-4fdb0b285c6a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwzfHxwaXp6YSUyMHRoaWNrJTIwY3J1c3QlMjBicmVhZHxlbnwwfDJ8fHwxNzU0NTUzMDExfDA&ixlib=rb-4.1.0&q=85",
        price: 14.99,
        size: PizzaSize.MEDIUM
      },
      {
        id: "base-3",
        name: "Stuffed Crust",
        image: "https://images.unsplash.com/photo-1571114865113-04578cf9c438?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHxwaXp6YSUyMHN0dWZmZWQlMjBjcnVzdCUyMGNoZWVzZXxlbnwwfDJ8fHwxNzU0NTUzMDExfDA&ixlib=rb-4.1.0&q=85", 
        price: 16.99,
        size: PizzaSize.MEDIUM
      }
    ],
    getIngredients: [
      {
        id: "ing-1",
        name: "Pepperoni",
        image: "https://images.unsplash.com/photo-1636223639775-2a1b3b19379f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHxwZXBwZXJvbmklMjBtZWF0JTIwc2xpY2VzfGVufDB8Mnx8cmVkfDE3NTQ1NTMwMTF8MA&ixlib=rb-4.1.0&q=85",
        price: 2.50,
        category: IngredientCategory.MEAT
      },
      {
        id: "ing-2",
        name: "Mushrooms",
        image: "https://images.unsplash.com/photo-1572448910681-3341d74893d2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw4fHxtdXNocm9vbXMlMjB2ZWdldGFibGVzJTIwc2xpY2VzfGVufDB8Mnx8fDE3NTQ1NTMwMTF8MA&ixlib=rb-4.1.0&q=85", 
        price: 1.75,
        category: IngredientCategory.VEGETABLE
      },
      {
        id: "ing-3",
        name: "Mozzarella",
        image: "https://images.unsplash.com/photo-1587132129911-80e544e7e7b9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwzfHxtb3p6YXJlbGxhJTIwY2hlZXNlJTIwd2hpdGV8ZW58MHwyfHx3aGl0ZXwxNzU0NTUzMDExfDA&ixlib=rb-4.1.0&q=85",
        price: 2.00,
        category: IngredientCategory.CHEESE
      },
      {
        id: "ing-4",
        name: "Bell Peppers",
        image: "https://images.unsplash.com/photo-1441861539200-6208cf4a122f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw2fHxtdXNocm9vbXMlMjB2ZWdldGFibGVzJTIwc2xpY2VzfGVufDB8Mnx8fDE3NTQ1NTMwMTF8MA&ixlib=rb-4.1.0&q=85",
        price: 1.50,
        category: IngredientCategory.VEGETABLE
      },
      {
        id: "ing-5",
        name: "Italian Sausage",
        image: "https://images.unsplash.com/photo-1603239750381-f0b99171152c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxwZXBwZXJvbmklMjBtZWF0JTIwc2xpY2VzfGVufDB8Mnx8cmVkfDE3NTQ1NTMwMTF8MA&ixlib=rb-4.1.0&q=85",
        price: 3.00,
        category: IngredientCategory.MEAT
      },
      {
        id: "ing-6",
        name: "Olives",
        image: "https://images.unsplash.com/photo-1723379901916-5731a764991c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw5fHxtdXNocm9vbXMlMjB2ZWdldGFibGVzJTIwc2xpY2VzfGVufDB8Mnx8fDE3NTQ1NTUzMDExfDA&ixlib=rb-4.1.0&q=85",
        price: 1.25,
        category: IngredientCategory.VEGETABLE
      }
    ]
  }
};

export const mockRootProps = {};