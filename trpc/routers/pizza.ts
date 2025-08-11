// src/trpc/routers/pizza.ts
import { createTRPCRouter, publicProcedure, protectedProcedure } from "../init";
import { z } from "zod";
import prisma from "@/lib/db";
import { IngredientCategory, PizzaSize } from "@/types/enums";

const IngredientSchema = z.object({
  id: z.string(),
  name: z.string(),
  image: z.string(),
  price: z.number(),
  category: z.nativeEnum(IngredientCategory),
});

const PizzaBaseSchema = z.object({
  id: z.string(),
  name: z.string(),
  image: z.string(),
  price: z.number(),
  size: z.nativeEnum(PizzaSize),
});

const CustomPizzaSchema = z.object({
  id: z.string(),
  userId: z.string(),
  base: PizzaBaseSchema,
  ingredients: z.array(IngredientSchema),
  createdAt: z.date(),
});

export type Ingredient = z.infer<typeof IngredientSchema>;
export type PizzaBase = z.infer<typeof PizzaBaseSchema>;
export type CustomPizza = z.infer<typeof CustomPizzaSchema>;


export const pizzaRouter = createTRPCRouter({
  getBases: publicProcedure.query(async () => {
    try {
      // Fetch pizza bases from database
      // Since we don't have a separate PizzaBase model, we'll create bases from Pizza data
      const pizzas = await prisma.pizza.findMany({
        include: {
          ingredients: true
        }
      });
      
      // Transform Pizza data to PizzaBase format
      const bases: PizzaBase[] = pizzas.map((pizza: any) => ({
        id: pizza.id,
        name: pizza.name,
        image: "/images/pizza-base.png", // Default image, would be stored in DB in real app
        price: pizza.basePrice,
        size: PizzaSize.MEDIUM // Default size, would be stored in DB in real app
      }));
      
      return bases;
    } catch (error) {
      console.error("Error fetching pizza bases:", error);
      throw new Error("Failed to fetch pizza bases");
    }
  }),

  getIngredients: publicProcedure.query(async () => {
    try {
      // Fetch ingredients from database
      const dbIngredients = await prisma.ingredient.findMany();
      
      // Transform Ingredient data to match our schema
      const ingredients: Ingredient[] = dbIngredients.map((ingredient: any) => ({
        id: ingredient.id,
        name: ingredient.name,
        image: ingredient.imageUrl, // Map imageUrl to image
        price: ingredient.price,
        category: (() => {
          switch (ingredient.category) {
            case "sauce":
              return IngredientCategory.SAUCE;
            case "cheese":
              return IngredientCategory.CHEESE;
            case "meat":
              return IngredientCategory.MEAT;
            case "vegetable":
              return IngredientCategory.VEGETABLE;
            case "topping":
              return IngredientCategory.TOPPING;
            default:
              return IngredientCategory.TOPPING; // Default to topping for unknown categories
          }
        })()
      }));
      
      return ingredients;
    } catch (error) {
      console.error("Error fetching ingredients:", error);
      throw new Error("Failed to fetch ingredients");
    }
  }),

  saveCustomPizza: protectedProcedure
    .input(
      z.object({
        base: PizzaBaseSchema,
        ingredients: z.array(IngredientSchema),
      })
    )
    .mutation(async ({ ctx, input }) => {
      if (!ctx.userId) {
        throw new Error('User ID not found in context');
      }
      
      try {
        // Create a new pizza in the database
        const newPizza = await prisma.pizza.create({
          data: {
            name: `${input.base.name} with ${input.ingredients.length} toppings`,
            basePrice: input.base.price,
            ingredients: {
              connect: input.ingredients.map(ing => ({ id: ing.id }))
            }
          }
        });
        
        // Transform to our CustomPizza type
        const customPizza: CustomPizza = {
          id: newPizza.id,
          userId: ctx.userId,
          base: input.base,
          ingredients: input.ingredients,
          createdAt: newPizza.createdAt,
        };
        
        return customPizza;
      } catch (error) {
        console.error("Error saving custom pizza:", error);
        throw new Error("Failed to save custom pizza");
      }
    }),
});
