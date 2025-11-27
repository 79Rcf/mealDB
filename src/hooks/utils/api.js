export const fetchMealsBySearch = async (query) => {
    try {
      const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
      if (!response.ok) throw new Error('Failed to fetch meals');
      const data = await response.json();
      return data;
    } catch (error) {
      throw new Error(`fetchMealsBySearch error: ${error.message}`);
    }
  };
  
  export const fetchMealById = async (id) => {
    try {
      const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
      if (!response.ok) throw new Error('Failed to fetch meal by ID');
      const data = await response.json();
      return data;
    } catch (error) {
      throw new Error(`fetchMealById error: ${error.message}`);
    }
  };
  