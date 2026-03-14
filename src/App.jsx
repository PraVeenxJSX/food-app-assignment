import { useEffect, useMemo, useState } from 'react'
import './App.css'

const foodItems = [
  {
    id: 1,
    name: 'Margherita Pizza',
    category: 'Italian',
    price: 11.5,
    rating: 4.7,
    prepTime: 18,
    isVeg: true,
    image:
      'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=900&q=80',
    description:
      'Stone-baked crust topped with tomato sauce, mozzarella, and fresh basil.',
  },
  {
    id: 2,
    name: 'Paneer Tikka Bowl',
    category: 'Indian',
    price: 9.25,
    rating: 4.5,
    prepTime: 20,
    isVeg: true,
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
    description:
      'Smoky grilled paneer served over cumin rice, pickled onions, and mint yogurt.',
  },
  {
    id: 3,
    name: 'Chicken Shawarma Wrap',
    category: 'Middle Eastern',
    price: 8.75,
    rating: 4.6,
    prepTime: 14,
    isVeg: false,
    image:
      'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80',
    description:
      'Spiced chicken, garlic sauce, and crunchy salad wrapped in warm flatbread.',
  },
  {
    id: 4,
    name: 'Thai Basil Noodles',
    category: 'Thai',
    price: 10,
    rating: 4.4,
    prepTime: 16,
    isVeg: false,
    image:
      'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=900&q=80',
    description:
      'Wok-tossed noodles with basil, peppers, soy-chili glaze, and toasted sesame.',
  },
  {
    id: 5,
    name: 'Falafel Harvest Plate',
    category: 'Mediterranean',
    price: 9.5,
    rating: 4.8,
    prepTime: 12,
    isVeg: true,
    image:
      'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80',
    description:
      'Crispy falafel with hummus, tabbouleh, roasted vegetables, and tahini drizzle.',
  },
  {
    id: 6,
    name: 'Classic Cheeseburger',
    category: 'American',
    price: 10.75,
    rating: 4.3,
    prepTime: 15,
    isVeg: false,
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80',
    description:
      'Seared beef patty with cheddar, lettuce, tomato, and house burger sauce.',
  },
  {
    id: 7,
    name: 'Sushi Rainbow Set',
    category: 'Japanese',
    price: 14.25,
    rating: 4.9,
    prepTime: 22,
    isVeg: false,
    image:
      'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=900&q=80',
    description:
      'Fresh assortment of maki and nigiri with pickled ginger and wasabi.',
  },
  {
    id: 8,
    name: 'Mushroom Risotto',
    category: 'Italian',
    price: 12,
    rating: 4.6,
    prepTime: 24,
    isVeg: true,
    image:
      'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80',
    description:
      'Creamy arborio rice with sauteed mushrooms, parmesan, and herb oil.',
  },
  {
    id: 9,
    name: 'Mexican Burrito Bowl',
    category: 'Mexican',
    price: 10.25,
    rating: 4.4,
    prepTime: 14,
    isVeg: false,
    image:
      'https://images.unsplash.com/photo-1534352956036-cd81e27dd615?auto=format&fit=crop&w=900&q=80',
    description:
      'Rice, black beans, grilled chicken, corn salsa, and chipotle crema.',
  },
  {
    id: 10,
    name: 'Avocado Quinoa Salad',
    category: 'Healthy',
    price: 8.5,
    rating: 4.5,
    prepTime: 10,
    isVeg: true,
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80',
    description:
      'Protein-rich quinoa with avocado, cherry tomatoes, cucumber, and lime dressing.',
  },
  {
    id: 11,
    name: 'Butter Chicken',
    category: 'Indian',
    price: 12.25,
    rating: 4.8,
    prepTime: 21,
    isVeg: false,
    image:
      'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=80',
    description:
      'Tender chicken in a creamy tomato gravy, finished with butter and fenugreek.',
  },
  {
    id: 12,
    name: 'Tandoori Veg Platter',
    category: 'Indian',
    price: 10.5,
    rating: 4.3,
    prepTime: 19,
    isVeg: true,
    image:
      'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=900&q=80',
    description:
      'Seasonal vegetables marinated in yogurt spices and roasted in tandoori style.',
  },
  {
    id: 13,
    name: 'Korean Bibimbap',
    category: 'Korean',
    price: 11.75,
    rating: 4.7,
    prepTime: 17,
    isVeg: false,
    image:
      'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=900&q=80',
    description:
      'Steamed rice topped with vegetables, beef, gochujang, and a sunny-side egg.',
  },
  {
    id: 14,
    name: 'Tofu Teriyaki Rice',
    category: 'Japanese',
    price: 9.75,
    rating: 4.2,
    prepTime: 13,
    isVeg: true,
    image:
      'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80',
    description:
      'Pan-seared tofu glazed in teriyaki sauce with jasmine rice and greens.',
  },
  {
    id: 15,
    name: 'Lemon Herb Salmon',
    category: 'Seafood',
    price: 15,
    rating: 4.8,
    prepTime: 20,
    isVeg: false,
    image:
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80',
    description:
      'Oven-roasted salmon fillet with lemon butter, herbs, and sauteed vegetables.',
  },
  {
    id: 16,
    name: 'Pesto Pasta Primavera',
    category: 'Italian',
    price: 11,
    rating: 4.4,
    prepTime: 15,
    isVeg: true,
    image:
      'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=900&q=80',
    description:
      'Penne tossed in basil pesto with zucchini, bell peppers, and parmesan.',
  },
  {
    id: 17,
    name: 'BBQ Pulled Chicken Sandwich',
    category: 'American',
    price: 10.95,
    rating: 4.3,
    prepTime: 16,
    isVeg: false,
    image:
      'https://images.unsplash.com/photo-1550317138-10000687a72b?auto=format&fit=crop&w=900&q=80',
    description:
      'Slow-cooked pulled chicken with smoky BBQ sauce and crunchy slaw.',
  },
  {
    id: 18,
    name: 'Greek Mezze Box',
    category: 'Mediterranean',
    price: 10.2,
    rating: 4.6,
    prepTime: 11,
    isVeg: true,
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
    description:
      'Hummus, pita, olives, grilled vegetables, and feta with oregano dressing.',
  },
  {
    id: 19,
    name: 'Spicy Ramen Bowl',
    category: 'Japanese',
    price: 12.5,
    rating: 4.7,
    prepTime: 18,
    isVeg: false,
    image:
      'https://images.unsplash.com/photo-1557872943-16a5ac26437e?auto=format&fit=crop&w=900&q=80',
    description:
      'Rich broth ramen with chashu, scallions, soft egg, and chili oil.',
  },
  {
    id: 20,
    name: 'Veggie Sushi Roll',
    category: 'Japanese',
    price: 9.1,
    rating: 4.5,
    prepTime: 12,
    isVeg: true,
    image:
      'https://images.unsplash.com/photo-1617196034183-421b4917c92d?auto=format&fit=crop&w=900&q=80',
    description:
      'Nori rolls filled with avocado, cucumber, carrot, and pickled radish.',
  },
]

const sortOptions = [
  { value: 'name-asc', label: 'Name (A to Z)' },
  { value: 'price-asc', label: 'Price (Low to High)' },
  { value: 'price-desc', label: 'Price (High to Low)' },
  { value: 'rating-desc', label: 'Top Rated' },
]

function App() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [sortBy, setSortBy] = useState('name-asc')
  const [vegOnly, setVegOnly] = useState(false)
  const [selectedFood, setSelectedFood] = useState(null)

  const categories = useMemo(
    () => ['All', ...new Set(foodItems.map((item) => item.category))],
    [],
  )

  const filteredFoods = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()

    const filtered = foodItems.filter((item) => {
      const matchesName = item.name.toLowerCase().includes(searchTerm)
      const matchesCategory = category === 'All' || item.category === category
      const matchesVeg = !vegOnly || item.isVeg

      return matchesName && matchesCategory && matchesVeg
    })

    return filtered.sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price
      if (sortBy === 'price-desc') return b.price - a.price
      if (sortBy === 'rating-desc') return b.rating - a.rating
      return a.name.localeCompare(b.name)
    })
  }, [query, category, sortBy, vegOnly])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedFood(null)
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  const hasActiveFilters = query || category !== 'All' || vegOnly || sortBy !== 'name-asc'

  const clearFilters = () => {
    setQuery('')
    setCategory('All')
    setSortBy('name-asc')
    setVegOnly(false)
  }

  return (
    <div className="app-shell">
      <header className="page-header">
        <p className="eyebrow">Food Listing Application</p>
        <h1>Discover your next favorite meal</h1>
        <p className="subtitle">
          Search by name, filter by category, and sort by price or rating.
        </p>

        <div className="controls" aria-label="Food filters">
          <label className="control search-control" htmlFor="food-search">
            Search food
            <input
              id="food-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try pizza, sushi, risotto..."
            />
          </label>

          <label className="control" htmlFor="category-filter">
            Category
            <select
              id="category-filter"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {categories.map((itemCategory) => (
                <option key={itemCategory} value={itemCategory}>
                  {itemCategory}
                </option>
              ))}
            </select>
          </label>

          <label className="control" htmlFor="sort-filter">
            Sort by
            <select
              id="sort-filter"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="veg-toggle" htmlFor="veg-only">
            <input
              id="veg-only"
              type="checkbox"
              checked={vegOnly}
              onChange={(event) => setVegOnly(event.target.checked)}
            />
            Vegetarian only
          </label>
        </div>

        <div className="results-bar">
          <p>
            Showing <strong>{filteredFoods.length}</strong> of{' '}
            <strong>{foodItems.length}</strong> foods
          </p>
          <button
            type="button"
            className="clear-btn"
            onClick={clearFilters}
            disabled={!hasActiveFilters}
          >
            Clear filters
          </button>
        </div>
      </header>

      <main>
        {filteredFoods.length > 0 ? (
          <section className="food-grid" aria-live="polite">
            {filteredFoods.map((food) => (
              <article key={food.id} className="food-card">
                <button
                  type="button"
                  className="image-button"
                  onClick={() => setSelectedFood(food)}
                  aria-label={`View details for ${food.name}`}
                >
                  <img src={food.image} alt={food.name} loading="lazy" />
                  <span className="quick-view">Quick view</span>
                </button>
                <div className="food-content">
                  <div className="food-top-row">
                    <h2>{food.name}</h2>
                    <span className="price">${food.price.toFixed(2)}</span>
                  </div>

                  <p className="desc">{food.description}</p>

                  <div className="meta-row">
                    <span>{food.category}</span>
                    <span>{food.prepTime} min</span>
                    <span>{food.rating.toFixed(1)} / 5</span>
                    <span className={food.isVeg ? 'badge veg' : 'badge'}>
                      {food.isVeg ? 'Veg' : 'Non-veg'}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="details-btn"
                    onClick={() => setSelectedFood(food)}
                  >
                    View details
                  </button>
                </div>
              </article>
            ))}
          </section>
        ) : (
          <section className="empty-state" aria-live="polite">
            <h2>No matching foods found</h2>
            <p>Try another search term or clear your filters.</p>
            <button type="button" className="details-btn" onClick={clearFilters}>
              Reset filters
            </button>
          </section>
        )}
      </main>

      {selectedFood && (
        <div
          className="modal-overlay"
          role="presentation"
          onClick={() => setSelectedFood(null)}
        >
          <section
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="food-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <img src={selectedFood.image} alt={selectedFood.name} />
            <div className="modal-body">
              <h2 id="food-modal-title">{selectedFood.name}</h2>
              <p>{selectedFood.description}</p>
              <ul>
                <li>Category: {selectedFood.category}</li>
                <li>Price: ${selectedFood.price.toFixed(2)}</li>
                <li>Rating: {selectedFood.rating.toFixed(1)} / 5</li>
                <li>Preparation time: {selectedFood.prepTime} minutes</li>
                <li>Type: {selectedFood.isVeg ? 'Vegetarian' : 'Non-vegetarian'}</li>
              </ul>
              <button
                type="button"
                className="details-btn close-btn"
                onClick={() => setSelectedFood(null)}
              >
                Close
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}

export default App
