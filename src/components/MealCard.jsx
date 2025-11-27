import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function MealCard({ meal, onFavorite }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/meal/${meal.idMeal}`);
  };

  return (
    <div className="text" onClick={handleClick}>
      <img src={meal.strMealThumb} alt={meal.strMeal} className="images" />
      <h3 className="input-text">{meal.strMeal}</h3>
      <button onClick={(e) => { e.stopPropagation(); onFavorite(meal); }} className="buttonG">
        Add to Favorites
      </button>
    </div>
  );
}
