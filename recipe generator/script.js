const recipes = [
  {
    name: "Biryani",
    ingredients: ["Basmati rice", "Chicken", "Onions", "Tomatoes", "Yogurt", "Biryani spices", "Cilantro"],
    instructions: "Marinate chicken with yogurt and spices. Fry onions, cook chicken, layer with rice and cook on low heat. Garnish with cilantro."
  },
  {
    name: "Haleem",
    ingredients: ["Wheat", "Lentils", "Beef or Chicken", "Ginger & Garlic", "Spices", "Fried onions"],
    instructions: "Cook wheat, lentils, and meat slowly until mushy. Blend for smooth consistency, season with spices, garnish with fried onions."
  },
  {
    name: "Chicken Karahi",
    ingredients: ["Chicken", "Tomatoes", "Green chilies", "Ginger & Garlic", "Coriander", "Spices"],
    instructions: "Cook chicken with tomatoes, chilies, and spices in a karahi. Stir until cooked. Garnish with coriander."
  },
  {
    name: "Seekh Kebabs",
    ingredients: ["Minced beef or lamb", "Onion", "Ginger & Garlic", "Green chilies", "Spices", "Skewers"],
    instructions: "Mix meat with spices and onions. Shape onto skewers, grill or bake until cooked."
  },
  {
    name: "Chapli Kebab",
    ingredients: ["Minced beef", "Tomatoes", "Onions", "Green chilies", "Coriander", "Spices", "Egg"],
    instructions: "Mix ingredients, form patties, and shallow fry until golden brown."
  },
  {
    name: "Aloo Keema",
    ingredients: ["Minced meat", "Potatoes", "Onion", "Tomato paste", "Spices"],
    instructions: "Cook onions and meat, add tomatoes and spices. Add potatoes and simmer until tender."
  },
  {
    name: "Nihari",
    ingredients: ["Beef shank", "Onions", "Ginger & Garlic", "Nihari spices", "Flour for thickening"],
    instructions: "Cook beef with spices slowly for hours. Thicken with flour paste, serve hot with naan."
  },
  {
    name: "Gulab Jamun",
    ingredients: ["Milk powder", "Flour", "Sugar syrup", "Cardamom", "Ghee"],
    instructions: "Make dough from milk powder and flour, form balls, fry, then soak in sugar syrup flavored with cardamom."
  }
];

const recipeName = document.getElementById("recipe-name");
const recipeIngredients = document.getElementById("recipe-ingredients");
const recipeInstructions = document.getElementById("recipe-instructions");
const generateBtn = document.getElementById("generateBtn");

generateBtn.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * recipes.length);
  const recipe = recipes[randomIndex];

  recipeName.textContent = recipe.name;
  recipeIngredients.textContent = "Ingredients: " + recipe.ingredients.join(", ");
  recipeInstructions.textContent = "Instructions: " + recipe.instructions;
});