// src/db/schema.ts
import { z } from "zod";
import { IngredientCategory, PizzaSize } from "@/types/enums";

export const IngredientSchema = z.object({
  id: z.string(),
  name: z.string(),
  image: z.string(),
  price: z.number(),
  category: z.nativeEnum(IngredientCategory),
});

export const PizzaBaseSchema = z.object({
  id: z.string(),
  name: z.string(),
  image: z.string(),
  price: z.number(),
  size: z.nativeEnum(PizzaSize),
});

export const CustomPizzaSchema = z.object({
  id: z.string(),
  userId: z.string(),
  base: PizzaBaseSchema,
  ingredients: z.array(IngredientSchema),
  createdAt: z.date(),
});

export type Ingredient = z.infer<typeof IngredientSchema>;
export type PizzaBase = z.infer<typeof PizzaBaseSchema>;
export type CustomPizza = z.infer<typeof CustomPizzaSchema>;