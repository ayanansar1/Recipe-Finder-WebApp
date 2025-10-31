"use client"

import Image from "next/image"
import { X } from "lucide-react"

interface RecipeDetails {
  idMeal: string
  strMeal: string
  strMealThumb: string
  strInstructions: string
  strCategory: string
  strArea: string
  strTags: string
}

interface RecipeModalProps {
  recipe: RecipeDetails
  isOpen: boolean
  onClose: () => void
}

export default function RecipeModal({ recipe, isOpen, onClose }: RecipeModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-card rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="relative h-64 w-full">
          <Image src={recipe.strMealThumb || "/placeholder.svg"} alt={recipe.strMeal} fill className="object-cover" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/90 hover:bg-white rounded-full p-2 transition-colors"
          >
            <X className="w-6 h-6 text-foreground" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <h2 className="font-serif text-3xl font-bold text-card-foreground mb-2">{recipe.strMeal}</h2>

          {/* Meta Info */}
          <div className="flex flex-wrap gap-3 mb-6">
            {recipe.strCategory && (
              <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                {recipe.strCategory}
              </span>
            )}
            {recipe.strArea && (
              <span className="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-sm font-medium">
                {recipe.strArea}
              </span>
            )}
            {recipe.strTags && (
              <span className="px-3 py-1 bg-accent/20 text-card-foreground rounded-full text-sm font-medium">
                {recipe.strTags.split(",")[0]}
              </span>
            )}
          </div>

          {/* Instructions */}
          <div>
            <h3 className="font-serif text-xl font-semibold text-card-foreground mb-3">Instructions</h3>
            <p className="text-card-foreground/80 leading-relaxed whitespace-pre-wrap">{recipe.strInstructions}</p>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="mt-6 w-full px-4 py-2 bg-gradient-to-r from-primary to-secondary text-primary-foreground font-semibold rounded-lg hover:shadow-lg transition-all"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
