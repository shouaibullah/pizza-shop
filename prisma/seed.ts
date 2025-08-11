import { PrismaClient } from '../lib/generated/prisma'

const prisma = new PrismaClient()

async function main() {
  // Create sample ingredients
  const ingredients = [
    // Sauces
    { name: 'Tomato Sauce', price: 1.00, imageUrl: '/ingredients/sauce-tomato.png', category: 'sauce' },
    { name: 'BBQ Sauce', price: 1.50, imageUrl: '/ingredients/sauce-bbq.png', category: 'sauce' },
    { name: 'Pesto Sauce', price: 2.00, imageUrl: '/ingredients/sauce-pesto.png', category: 'sauce' },
    
    // Cheeses
    { name: 'Mozzarella', price: 2.00, imageUrl: '/ingredients/cheese-mozzarella.png', category: 'cheese' },
    { name: 'Cheddar', price: 2.50, imageUrl: '/ingredients/cheese-cheddar.png', category: 'cheese' },
    { name: 'Parmesan', price: 3.00, imageUrl: '/ingredients/cheese-parmesan.png', category: 'cheese' },
    
    // Meats
    { name: 'Pepperoni', price: 2.50, imageUrl: '/ingredients/meat-pepperoni.png', category: 'meat' },
    { name: 'Sausage', price: 3.00, imageUrl: '/ingredients/meat-sausage.png', category: 'meat' },
    { name: 'Ham', price: 2.75, imageUrl: '/ingredients/meat-ham.png', category: 'meat' },
    { name: 'Chicken', price: 3.25, imageUrl: '/ingredients/meat-chicken.png', category: 'meat' },
    
    // Vegetables
    { name: 'Mushrooms', price: 1.50, imageUrl: '/ingredients/veggie-mushrooms.png', category: 'vegetable' },
    { name: 'Onions', price: 1.25, imageUrl: '/ingredients/veggie-onions.png', category: 'vegetable' },
    { name: 'Bell Peppers', price: 1.75, imageUrl: '/ingredients/veggie-bell-peppers.png', category: 'vegetable' },
    { name: 'Olives', price: 2.00, imageUrl: '/ingredients/veggie-olives.png', category: 'vegetable' },
    { name: 'Tomatoes', price: 1.50, imageUrl: '/ingredients/veggie-tomatoes.png', category: 'vegetable' },
    
    // Toppings
    { name: 'Pineapple', price: 2.00, imageUrl: '/ingredients/topping-pineapple.png', category: 'topping' },
    { name: 'Jalapeños', price: 1.50, imageUrl: '/ingredients/topping-jalapenos.png', category: 'topping' },
  ]

  // Insert ingredients
  console.log('Seeding ingredients...')
  const createdIngredients = await Promise.all(
    ingredients.map(ingredient => 
      prisma.ingredient.create({
        data: ingredient
      })
    )
  )
  console.log(`Created ${createdIngredients.length} ingredients`)

  // Create a map of ingredient names to their IDs for easy lookup
  const ingredientMap = new Map(
    createdIngredients.map(ingredient => [ingredient.name, ingredient.id])
  )

  // Helper function to get ingredient IDs safely
  const getIngredientIds = (...names: string[]) => {
    return names.map(name => {
      const id = ingredientMap.get(name)
      if (!id) {
        throw new Error(`Ingredient not found: ${name}`)
      }
      return { id }
    })
  }

  // Create sample pizzas with their default ingredients
  const pizzas = [
    { 
      name: 'Margherita', 
      basePrice: 12.99,
      ingredientConnections: getIngredientIds('Tomato Sauce', 'Mozzarella')
    },
    { 
      name: 'Pepperoni Feast', 
      basePrice: 15.99,
      ingredientConnections: getIngredientIds('Tomato Sauce', 'Mozzarella', 'Pepperoni')
    },
    { 
      name: 'Vegetarian Delight', 
      basePrice: 14.99,
      ingredientConnections: getIngredientIds(
        'Tomato Sauce', 
        'Mozzarella', 
        'Mushrooms', 
        'Bell Peppers', 
        'Olives'
      )
    },
    { 
      name: 'Meat Lovers', 
      basePrice: 17.99,
      ingredientConnections: getIngredientIds(
        'Tomato Sauce', 
        'Mozzarella', 
        'Pepperoni', 
        'Sausage', 
        'Ham'
      )
    },
    { 
      name: 'Hawaiian', 
      basePrice: 16.99,
      ingredientConnections: getIngredientIds('Tomato Sauce', 'Mozzarella', 'Ham', 'Pineapple')
    },
  ]

  // Insert pizzas with their ingredients
  console.log('Seeding pizzas...')
  await Promise.all(
    pizzas.map(pizza =>
      prisma.pizza.create({
        data: {
          name: pizza.name,
          basePrice: pizza.basePrice,
          ingredients: {
            connect: pizza.ingredientConnections
          }
        }
      })
    )
  )
  console.log(`Created ${pizzas.length} pizzas with their ingredients`)

  console.log('Seeding completed!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
