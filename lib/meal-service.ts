// TheMealDB API service for fetching recipes

const BASE_URL = "https://www.themealdb.com/api/json/v1/1"

interface MealResponse {
  meals: Array<{
    idMeal: string
    strMeal: string
    strMealThumb: string
  }> | null
}

interface MealDetailsResponse {
  meals: Array<{
    idMeal: string
    strMeal: string
    strMealThumb: string
    strInstructions: string
    strCategory: string
    strArea: string
    strTags: string | null
  }> | null
}

/**
 * Search for recipes by ingredient
 * @param ingredient - The ingredient to search for
 * @returns Array of recipes matching the ingredient
 */
export async function searchRecipes(ingredient: string) {
  try {
    const response = await fetch(`${BASE_URL}/filter.php?i=${encodeURIComponent(ingredient)}`)

    if (!response.ok) {
      throw new Error("Failed to fetch recipes")
    }

    const data: MealResponse = await response.json()

    return data.meals || []
  } catch (error) {
    console.error("Error searching recipes:", error)
    throw error
  }
}

/**
 * Get detailed information about a specific recipe
 * @param mealId - The ID of the meal
 * @returns Detailed recipe information
 */
export async function getRecipeDetails(mealId: string) {
  try {
    const response = await fetch(`${BASE_URL}/lookup.php?i=${mealId}`)

    if (!response.ok) {
      throw new Error("Failed to fetch recipe details")
    }

    const data: MealDetailsResponse = await response.json()

    if (!data.meals || data.meals.length === 0) {
      throw new Error("Recipe not found")
    }

    const meal = data.meals[0]

    return {
      idMeal: meal.idMeal,
      strMeal: meal.strMeal,
      strMealThumb: meal.strMealThumb,
      strInstructions: meal.strInstructions,
      strCategory: meal.strCategory,
      strArea: meal.strArea,
      strTags: meal.strTags || "",
    }
  } catch (error) {
    console.error("Error fetching recipe details:", error)
    throw error
  }
}
