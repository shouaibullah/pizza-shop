"use client";

import { DndContext, DragOverlay } from "@dnd-kit/core";
import { restrictToWindowEdges } from "@dnd-kit/modifiers";
import { trpc } from "@/trpc/client";
import { PizzaBase, Ingredient } from "@/db/schema";
import { useState } from "react";
import { toast } from "sonner";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { PizzaBaseCard } from "./PizzaBaseCard";
import { IngredientCard } from "./IngredientCard";
import { PizzaCanvas } from "./PizzaCanvas";
import { OrderSummary } from "./OrderSummary";

export function PizzaBuilder() {
  const { data: bases = [], error: basesError, isLoading: basesLoading } = trpc.pizza.getBases.useQuery<PizzaBase[]>();
  const { data: ingredients = [], error: ingredientsError, isLoading: ingredientsLoading } = trpc.pizza.getIngredients.useQuery<Ingredient[]>();
  
  const [selectedBase, setSelectedBase] = useState<PizzaBase | null>(null);
  const [addedIngredients, setAddedIngredients] = useState<Ingredient[]>([]);
  const [activeIngredient, setActiveIngredient] = useState<Ingredient | null>(null);
  
  const { mutate: savePizza, isPending: isSaving } = trpc.pizza.saveCustomPizza.useMutation({
    onSuccess: () => {
      toast.success("Pizza ordered successfully");
      setSelectedBase(null);
      setAddedIngredients([]);
    },
    onError: (error) => {
      console.error("Failed to order pizza:", error);
      toast.error(`Failed to order pizza: ${error.message || 'Please try again later'}`);
    }
  });
  
  const handleOrder = () => {
    if (!selectedBase) {
      toast.error("Please select a pizza base first");
      return;
    }
    
    if (addedIngredients.length === 0) {
      toast.warning("Your pizza has no additional ingredients. Are you sure you want to order it as is?");
    }

    if (!selectedBase.id || !selectedBase.name || !selectedBase.image) {
      toast.error("Invalid pizza base selected");
      return;
    }
    
    for (const ingredient of addedIngredients) {
      if (!ingredient.id || !ingredient.name || !ingredient.image) {
        toast.error("One or more ingredients are invalid");
        return;
      }
    }
    
    savePizza({
      base: selectedBase,
      ingredients: addedIngredients,
    });
  };

  const handleDragStart = (event: any) => {
    if (event.active.data.current?.type === "ingredient") {
      const ingredient = event.active.data.current.ingredient;
      if (!ingredient.id) {
        console.error("Invalid ingredient data in drag start:", ingredient);
        toast.error("Cannot drag invalid ingredient");
        return;
      }
      setActiveIngredient(ingredient);
    }
  };

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    
    if (over?.id === "pizza-base" && active.data.current?.type === "ingredient") {
      const ingredient = active.data.current.ingredient;
      if (!ingredient.id) {
        console.error("Invalid ingredient data in drag end:", ingredient);
        toast.error("Cannot add invalid ingredient to pizza");
      } else {
        const isAlreadyAdded = addedIngredients.some(
          (ing) => ing.id === ingredient.id
        );
        
        if (!isAlreadyAdded) {
          setAddedIngredients((prev) => [...prev, ingredient]);
          toast.success(`${ingredient.name || 'Ingredient'} added to your pizza!`);
        } else {
          toast.info("This ingredient is already added to your pizza");
        }
      }
    }
    
    setActiveIngredient(null);
  };

  const handleBaseSelect = (base: PizzaBase) => {
    if (!base.id) {
      toast.error("Invalid pizza base data");
      return;
    }
    setSelectedBase(base);
    toast.success(`${base.name} selected as your pizza base!`);
  };

  return (
    <div className="container mx-auto p-6 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold text-foreground">Build Your Pizza</h1>
        <p className="text-muted-foreground">Choose your base and drag ingredients to create your perfect pizza</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Pizza Bases */}
        <Card>
          <CardHeader>
            <h2 className="text-2xl font-semibold">Choose Your Base</h2>
          </CardHeader>
          <CardContent className="space-y-4">
            {basesLoading && (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-20 w-full" />
                ))}
              </div>
            )}
            {basesError && (
              <Alert variant="destructive">
                <AlertDescription>
                  Error loading pizza bases: {basesError.message}
                </AlertDescription>
              </Alert>
            )}
            {!basesLoading && !basesError && (
              <div className="space-y-3">
                {bases.map((base) => (
                  <PizzaBaseCard
                    key={base.id}
                    base={base}
                    isSelected={selectedBase?.id === base.id}
                    onSelect={handleBaseSelect}
                  />
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Pizza Canvas */}
        <div className="flex flex-col items-center justify-start">
          <PizzaCanvas 
            selectedBase={selectedBase}
            addedIngredients={addedIngredients}
          />
        </div>

        {/* Ingredients */}
        <Card>
          <CardHeader>
            <h2 className="text-2xl font-semibold">Add Ingredients</h2>
          </CardHeader>
          <CardContent>
            {ingredientsLoading && (
              <div className="grid grid-cols-2 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Skeleton key={i} className="h-24 w-full" />
                ))}
              </div>
            )}
            {ingredientsError && (
              <Alert variant="destructive">
                <AlertDescription>
                  Error loading ingredients: {ingredientsError.message}
                </AlertDescription>
              </Alert>
            )}
            <DndContext
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
              modifiers={[restrictToWindowEdges]}
            >
              {!ingredientsLoading && !ingredientsError && (
                <div className="grid grid-cols-2 gap-3">
                  {ingredients.map((ingredient) => (
                    <IngredientCard
                      key={ingredient.id}
                      ingredient={ingredient}
                      disabled={!selectedBase}
                    />
                  ))}
                </div>
              )}
              
              <DragOverlay>
                {activeIngredient ? (
                  <div className="ingredient-card w-16 h-16 flex items-center justify-center">
                    <img 
                      src={activeIngredient.image} 
                      alt={activeIngredient.name} 
                      className="w-full h-full object-cover rounded-md"
                      style={{ width: "64px", height: "64px" }}
                    />
                  </div>
                ) : null}
              </DragOverlay>
            </DndContext>
          </CardContent>
        </Card>
      </div>
      
      {/* Order Summary */}
      {selectedBase && (
        <div className="flex justify-center">
          <OrderSummary
            selectedBase={selectedBase}
            addedIngredients={addedIngredients}
            onOrder={handleOrder}
            isOrdering={isSaving}
          />
        </div>
      )}
    </div>
  );
}
