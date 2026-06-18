async function searchRecipes() {
  const query = document.getElementById("searchInput").value;

  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
  );

  const data = await res.json();

  displayRecipes(data.meals);
}

function displayRecipes(meals) {
  const results = document.getElementById("results");
  results.innerHTML = "";

  if (!meals) {
    results.innerHTML = "<p>No recipes found</p>";
    return;
  }

  meals.forEach(meal => {
    results.innerHTML += `
      <div class="card">
        <h3>${meal.strMeal}</h3>
        <img src="${meal.strMealThumb}" width="200" />
        <p><b>Instructions:</b> ${meal.strInstructions.slice(0, 100)}...</p>
        <button onclick='saveFavorite("${meal.idMeal}")'>
          Save ⭐
        </button>
      </div>
    `;
  });
}

function saveFavorite(id) {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  if (!favorites.includes(id)) {
    favorites.push(id);
  }

  localStorage.setItem("favorites", JSON.stringify(favorites));

  loadFavorites();
}
async function loadFavorites() {
  const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  const container = document.getElementById("favorites");
  container.innerHTML = "";

  for (let id of favorites) {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
    );

    const data = await res.json();
    const meal = data.meals[0];

    container.innerHTML += `
      <div class="card">
        <h3>${meal.strMeal}</h3>
        <img src="${meal.strMealThumb}" width="150"/>
      </div>
    `;
  }
}
async function loadFavorites() {
  const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  const container = document.getElementById("favorites");
  container.innerHTML = "";

  for (let id of favorites) {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
    );

    const data = await res.json();
    const meal = data.meals[0];

    container.innerHTML += `
      <div class="card">
        <h3>${meal.strMeal}</h3>
        <img src="${meal.strMealThumb}" width="150"/>
      </div>
    `;
  }
}

async function loadFavorites() {
  const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  const container = document.getElementById("favorites");
  container.innerHTML = "";

  for (let id of favorites) {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
    );

    const data = await res.json();
    const meal = data.meals[0];

    container.innerHTML += `
      <div class="card">
        <h3>${meal.strMeal}</h3>
        <img src="${meal.strMealThumb}" width="150"/>
      </div>
    `;
  }
}

