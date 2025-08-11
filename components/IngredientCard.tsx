"use client";

import { useDraggable } from "@dnd-kit/core";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Ingredient } from "@/db/schema";
import { formatPrice } from "@/lib/stringFormatters";

interface IngredientCardProps {
  ingredient: Ingredient;
  disabled: boolean;
}

export function IngredientCard({ ingredient, disabled }: IngredientCardProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: ingredient.id,
    data: {
      type: "ingredient",
      ingredient,
    },
    disabled,
  });

  if (!ingredient.id) {
    return (
      <Card className="p-3 bg-destructive/10 border-destructive/20">
        <div className="text-center">
          <span className="text-destructive text-sm">Invalid ingredient</span>
        </div>
      </Card>
    );
  }

  return (
    <motion.div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      animate={{
        opacity: isDragging ? 0.5 : disabled ? 0.5 : 1,
        scale: isDragging ? 1.1 : 1,
      }}
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      className={`cursor-${disabled ? "not-allowed" : "grab"}`}
    >
      <Card className="p-3 ingredient-card hover:ingredient-card-hover">
        <div className="flex flex-col items-center space-y-2">
          <div className="relative w-12 h-12">
            <img 
              src={ingredient.image} 
              alt={`${ingredient.name} - Shamblen Studios on Unsplash`}
              className="w-full h-full object-cover rounded-md"
              style={{ width: "48px", height: "48px" }}
              onError={(e) => {
                console.error("Error loading image for ingredient:", ingredient.name);
              }}
            />
          </div>
          <div className="text-center space-y-1">
            <h4 className="text-sm font-medium text-foreground">{ingredient.name}</h4>
            <p className="text-xs text-muted-foreground">{formatPrice(ingredient.price)}</p>
            <Badge variant="secondary" className="text-xs">
              {ingredient.category}
            </Badge>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}