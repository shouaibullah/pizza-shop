"use client";

import { useDroppable } from "@dnd-kit/core";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { PizzaBase, Ingredient } from "@/db/schema";
import { formatPrice, formatIngredientCount } from "@/lib/stringFormatters";

interface PizzaCanvasProps {
  selectedBase: PizzaBase | null;
  addedIngredients: Ingredient[];
}

export function PizzaCanvas({ selectedBase, addedIngredients }: PizzaCanvasProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: "pizza-base",
  });

  return (
    <div className="flex flex-col items-center space-y-6">
      <Card className="p-6">
        <div
          ref={setNodeRef}
          className={`relative w-64 h-64 rounded-full flex items-center justify-center transition-all duration-300 ${
            isOver 
              ? "pizza-canvas-active border-4 border-dashed" 
              : "pizza-canvas border-2 border-dashed"
          }`}
        >
          {selectedBase ? (
            <>
              <img 
                src={selectedBase.image} 
                alt={`${selectedBase.name} - Dylan Sauerwein on Unsplash`}
                className="absolute w-full h-full object-cover rounded-full"
                style={{ width: "256px", height: "256px" }}
              />
              {addedIngredients.map((ingredient, index) => {
                if (!ingredient.id) {
                  console.error("Invalid ingredient in addedIngredients:", ingredient);
                  return null;
                }
                
                // Generate consistent random positions based on ingredient id and index
                const seed = ingredient.id.charCodeAt(0) + index;
                const left = 20 + (seed * 7) % 60;
                const top = 20 + (seed * 11) % 60;
                
                return (
                  <motion.img
                    key={`${ingredient.id}-${index}`}
                    src={ingredient.image}
                    alt={`${ingredient.name} topping`}
                    className="absolute w-12 h-12 object-cover rounded-full z-10"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ 
                      type: "spring", 
                      stiffness: 300, 
                      damping: 20,
                      delay: index * 0.1 
                    }}
                    style={{
                      left: `${left}%`,
                      top: `${top}%`,
                      width: "48px",
                      height: "48px"
                    }}
                    onError={(e) => {
                      console.error("Error loading image for ingredient:", ingredient.name);
                    }}
                  />
                );
              })}
            </>
          ) : (
            <div className="text-center">
              <p className="text-muted-foreground text-lg">Select a base first</p>
              <p className="text-muted-foreground text-sm mt-2">Choose your pizza base to start building</p>
            </div>
          )}
        </div>
      </Card>
      
      {selectedBase && (
        <Card className="p-4 w-full max-w-sm">
          <div className="text-center space-y-2">
            <h3 className="font-semibold text-lg">{selectedBase.name}</h3>
            <p className="text-muted-foreground">{formatPrice(selectedBase.price)}</p>
            <p className="text-sm text-muted-foreground">
              {formatIngredientCount(addedIngredients.length)}
            </p>
            {addedIngredients.length > 0 && (
              <div className="pt-2 border-t">
                <p className="text-xs text-muted-foreground mb-1">Ingredients:</p>
                <div className="flex flex-wrap gap-1 justify-center">
                  {addedIngredients.map((ingredient, index) => (
                    <span 
                      key={`${ingredient.id}-${index}`}
                      className="text-xs bg-secondary px-2 py-1 rounded-full"
                    >
                      {ingredient.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}