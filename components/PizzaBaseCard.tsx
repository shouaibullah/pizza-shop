"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { PizzaBase } from "@/db/schema";
import { formatPrice } from "@/lib/stringFormatters";

interface PizzaBaseCardProps {
  base: PizzaBase;
  isSelected: boolean;
  onSelect: (base: PizzaBase) => void;
}

export function PizzaBaseCard({ base, isSelected, onSelect }: PizzaBaseCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(base)}
    >
      <Card 
        className={`p-4 cursor-pointer transition-all duration-200 ${
          isSelected 
            ? "border-pizza-primary bg-pizza-primary/5 shadow-lg" 
            : "border-border hover:border-pizza-primary/50 hover:shadow-md"
        }`}
      >
        <div className="flex items-center gap-4">
          <div className="relative w-16 h-16 flex-shrink-0">
            <img
              src={base.image}
              alt={`${base.name} - Dylan Sauerwein on Unsplash`}
              className="w-full h-full object-cover rounded-lg"
              style={{ width: "64px", height: "64px" }}
              onError={(e) => {
                console.error("Error loading image for base:", base.name);
              }}
            />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-foreground">{base.name}</h3>
            <p className="text-muted-foreground">{formatPrice(base.price)}</p>
            <p className="text-xs text-muted-foreground capitalize">{base.size}</p>
          </div>
          {isSelected && (
            <div className="w-4 h-4 bg-pizza-primary rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full" />
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
}