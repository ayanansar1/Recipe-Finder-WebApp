"use client"

import { useState } from "react"
import SearchBar from "@/components/search-bar"
import RecipeCard from "@/components/recipe-card"
import RecipeModal from "@/components/recipe-modal"
import { searchRecipes, getRecipeDetails } from "@/lib/meal-service"

interface Recipe {
  idMeal: string
  strMeal: string
  strMealThumb: string
}

interface RecipeDetails extends Recipe {
  strInstructions: string
  strCategory: string
  strArea: string
  strTags: string
}

export default function HomePage() {
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [selectedRecipe, setSelectedRecipe] = useState<RecipeDetails | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleSearch = async (ingredient: string) => {
    if (!ingredient.trim()) {
      setRecipes([])
      setError(null)
      return
    }

    setLoading(true)
    setError(null)

    try {
      const results = await searchRecipes(ingredient)
      if (results.length === 0) {
        setError(`No recipes found for "${ingredient}". Try another ingredient!`)
        setRecipes([])
      } else {
        setRecipes(results)
      }
    } catch (err) {
      setError("Failed to fetch recipes. Please try again.")
      setRecipes([])
    } finally {
      setLoading(false)
    }
  }

  const handleRecipeClick = async (recipe: Recipe) => {
    try {
      const details = await getRecipeDetails(recipe.idMeal)
      setSelectedRecipe(details)
      setIsModalOpen(true)
    } catch (err) {
      setError("Failed to load recipe details.")
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-accent to-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-secondary py-12 px-4 text-center shadow-lg">
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary-foreground mb-2">Recipe Ideas Finder</h1>
        <p className="text-primary-foreground/80 text-lg">Discover delicious recipes by ingredient</p>
      </div>

      {/* Search Section */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <SearchBar onSearch={handleSearch} isLoading={loading} />
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-4 pb-12">
        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <p className="text-red-700 font-medium">{error}</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && recipes.length === 0 && !error && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">Start by searching for an ingredient to discover recipes!</p>
          </div>
        )}

        {/* Recipes Grid */}
        {recipes.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.idMeal} recipe={recipe} onClick={() => handleRecipeClick(recipe)} />
            ))}
          </div>
        )}
      </div>

      {/* Recipe Modal */}
      {selectedRecipe && (
        <RecipeModal
          recipe={selectedRecipe}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false)
            setSelectedRecipe(null)
          }}
        />
      )}
    </main>
  )
}
