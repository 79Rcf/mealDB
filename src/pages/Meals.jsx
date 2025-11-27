import React, { useState, use, Suspense } from 'react'; // Added Suspense
import MealCard from '../components/MealCard';
import { ErrorBoundary } from 'react-error-boundary';

function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div className="p-4 text-red-600">
      <h2>Something went wrong:</h2>
      <pre className="text-sm">{error.message}</pre>
      <button onClick={resetErrorBoundary} className="mt-2 px-4 py-2 bg-red-500 text-white rounded">
        Try again
      </button>
    </div>
  );
}

// A helper function to create a fetch promise
const fetchMealsPromise = async (searchQuery) => {
  const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchQuery}`);
  const data = await res.json();
  return data.meals || [];
};

function MealsContent({ initialSearch }) {
  const [search, setSearch] = useState(initialSearch);
  const [favorites, setFavorites] = useState(() => JSON.parse(localStorage.getItem('favorites')) || []);
  const [displayCount, setDisplayCount] = useState(9);

  // This is the problematic part: 'use' will only run once with the initial promise
  // It will not react to changes in 'search' unless a new promise is provided
  // from a parent component that re-renders.
  const meals = use(fetchMealsPromise(search)); // This line attempts to use 'use'

  // This part would still require a side effect to save to local storage
  // which 'use' cannot do.
  const addToFavorites = (meal) => {
    if (!favorites.find(fav => fav.idMeal === meal.idMeal)) {
      const newFavorites = [...favorites, meal];
      setFavorites(newFavorites);
      localStorage.setItem('favorites', JSON.stringify(newFavorites)); // Direct update
    }
  };

  return (
    <div className="flex">
      <div className="w-3/4 p-4">
        <input
          type="text"
          placeholder="Search meals"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="mb-4 p-2 border rounded w-full"
        />
        <div className="grid grid-cols-3 gap-4">
          {meals.slice(0, displayCount).map(meal => (
            <MealCard key={meal.idMeal} meal={meal} onFavorite={addToFavorites} />
          ))}
        </div>
        {meals.length > displayCount && (
          <div className="text-center mt-4">
            <button onClick={() => setDisplayCount(prev => prev + 6)} className="px-4 py-2 bg-blue-500 text-white rounded">
              Load More
            </button>
          </div>
        )}
      </div>
      <div className="w-1/4 p-4 border-l">
        <h2 className="font-bold text-xl mb-2">Favorites</h2>
        <ul>
          {favorites.map(fav => (
            <li key={fav.idMeal}>{fav.strMeal}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Meals() {
  // You would need to manage the search state higher up and pass
  // a *new* promise to MealsContent every time search changes.
  // This is not how a typical search input works in React.
  const initialSearch = '';

  return (
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      onReset={() => {}} // Can't easily reset search without useEffect
    >
      <Suspense fallback={<div>Loading meals...</div>}>
        <MealsContent initialSearch={initialSearch} />
      </Suspense>
    </ErrorBoundary>
  );
}