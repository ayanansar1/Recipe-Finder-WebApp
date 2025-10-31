"use client"

import Image from "next/image"

interface Recipe {
  idMeal: string
  strMeal: string
  strMealThumb: string
}

interface RecipeCardProps {
  recipe: Recipe
  onClick: () => void
}

export default function RecipeCard({ recipe, onClick }: RecipeCardProps) {
  return (
    <button
      onClick={onClick}
      className="group bg-card rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden hover:scale-105 cursor-pointer border border-border"
    >
      <div className="relative h-48 w-full overflow-hidden bg-muted">
        <Image
          src={recipe.strMealThumb || "/placeholder.svg"}
          alt={recipe.strMeal}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      <div className="p-4">
        <h3 className="font-serif text-lg font-semibold text-card-foreground line-clamp-2 group-hover:text-primary transition-colors">
          {recipe.strMeal}
        </h3>
      </div>
    </button>
  )
}
