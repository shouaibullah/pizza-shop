"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PizzaBase, Ingredient } from "@/db/schema";
import { formatPrice } from "@/lib/stringFormatters";

interface OrderSummaryProps {
  selectedBase: PizzaBase | null;
  addedIngredients: Ingredient[];
  onOrder: () => void;
  isOrdering: boolean;
}

export function OrderSummary({ 
  selectedBase, 
  addedIngredients, 
  onOrder, 
  isOrdering 
}: OrderSummaryProps) {
  if (!selectedBase) return null;

  const basePrice = selectedBase.price;
  const ingredientsPrice = addedIngredients.reduce((sum, ingredient) => sum + ingredient.price, 0);
  const totalPrice = basePrice + ingredientsPrice;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-md mx-auto"
    >
      <Card className="p-6 space-y-4">
        <h3 className="text-xl font-semibold text-center">Order Summary</h3>
        
        <div className="space-y-2">
          <div className="flex justify-between">
            <span>{selectedBase.name}</span>
            <span>{formatPrice(basePrice)}</span>
          </div>
          
          {addedIngredients.length > 0 && (
            <>
              <div className="border-t pt-2">
                <p className="text-sm font-medium mb-2">Ingredients:</p>
                {addedIngredients.map((ingredient, index) => (
                  <div key={`${ingredient.id}-${index}`} className="flex justify-between text-sm">
                    <span>{ingredient.name}</span>
                    <span>{formatPrice(ingredient.price)}</span>
                  </div>
                ))}
              </div>
            </>
          )}
          
          <div className="border-t pt-2 flex justify-between font-semibold text-lg">
            <span>Total</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
        </div>

        <motion.div
          whileHover={{ scale: isOrdering ? 1 : 1.02 }}
          whileTap={{ scale: isOrdering ? 1 : 0.98 }}
        >
          <Button
            onClick={onOrder}
            disabled={isOrdering}
            className="w-full pizza-button hover:pizza-button-hover"
            size="lg"
          >
            {isOrdering ? "Ordering..." : `Order Your Pizza (${formatPrice(totalPrice)})`}
          </Button>
        </motion.div>
      </Card>
    </motion.div>
  );
}