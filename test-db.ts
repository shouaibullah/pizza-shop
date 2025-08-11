import prisma from "@/lib/db";

async function testDb() {
  try {
    const ingredients = await prisma.ingredient.findMany();
    console.log("Ingredients:", ingredients);
    
    const pizzas = await prisma.pizza.findMany();
    console.log("Pizzas:", pizzas);
  } catch (error) {
    console.error("Database error:", error);
  } finally {
    await prisma.$disconnect();
  }
}

testDb();