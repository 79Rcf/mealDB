import React, { use, useState } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { useParams } from 'react-router-dom';

export default function MealDetail() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  use(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then(res => res.json())
      .then(data => {
        const mealData = data.meals[0];
        setMeal(mealData);
        setLoading(false);
        const favs = JSON.parse(localStorage.getItem('favorites')) || [];
        setIsFavorite(favs.some(f => f.idMeal === mealData.idMeal));
      });
  }, [id]);
   <ErrorBoundary>
  if (loading) return <div className="p-4">Loading meal details...</div>;
  </ErrorBoundary>
  return (
    <div className="p-4 max-w-2xl mx-auto">
      <img src={meal.strMealThumb} alt={meal.strMeal} className="w-full rounded" />
      <h1 className="text-3xl font-bold mt-4">{meal.strMeal}</h1>
      <p className="mt-2 italic">{meal.strArea} - {meal.strCategory}</p>
      <p className="mt-4">{meal.strInstructions}</p>
      {isFavorite && <p className="mt-4 text-green-500 font-semibold">This meal is in your favorites.</p>}
    </div>
    
  );
}
