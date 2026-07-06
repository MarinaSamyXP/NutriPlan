/**
 * NutriPlan - Main Entry Point
 *
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */

let mobileMenuOpen = document.querySelector("#header-menu-btn");
const sidebarOverlay = document.querySelector("#sidebar-overlay");
const sidebar = document.querySelector("#sidebar");
mobileMenuOpen.addEventListener("click", function () {
  sidebar.classList.add("open");
  sidebarOverlay.classList.add("active");
});
const closeSidebarBtn = document.querySelector("#sidebar-close-btn");
closeSidebarBtn.addEventListener("click", function () {
  sidebar.classList.remove("open");
  sidebarOverlay.classList.remove("active");
});

async function getAreas() {
  const response = await fetch(
    "https://nutriplan-api.vercel.app/api/meals/areas",
    {
      headers: {
        "Content-Type": "application/json",
      },
    },
  );
  const data = await response.json();

  displayAreas(data);
}
getAreas();

function displayAreas(data) {
  let areasContainer = "";
  for (let i = 0; i < 10; i++) {
    if (!data.results[i]) break;
    areasContainer += `  <button
    data-area="${data.results[i].name}"
              class="px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all"
            >
              ${data.results[i].name}
            </button>`;
  }
  let areasSection = document.querySelector(".areas");
  areasSection.innerHTML += areasContainer;
  let allAreaButtons = document.querySelectorAll(".areas button");
  allAreaButtons.forEach((button) => {
    button.addEventListener("click", function () {
      allAreaButtons.forEach((btn) => {
        btn.classList.remove("bg-emerald-600", "text-white"); // شيل الأخضر تماماً بـ رقمه الصح
        btn.classList.add("bg-gray-100", "text-gray-700"); // رجع الرمادي الافتراضي
      });

      // 2. الزرار اللي اتضغط عليه حالاً.. حولي لونه للأخضر
      this.classList.remove("bg-gray-100", "text-gray-700"); // شيل الرمادي منه
      this.classList.add("bg-emerald-600", "text-white");
      const selectedArea = this.getAttribute("data-area");
      if (
        !selectedArea ||
        selectedArea === "all" ||
        this.textContent.trim() === "All Recipes"
      ) {
        filtering(null, null, null, null, 25);
      } else {
        filtering(null, selectedArea, null, null, 25);
      }
    });
  });
}

async function getAllCategories() {
  const response = await fetch(
    "https://nutriplan-api.vercel.app/api/meals/categories",
    {
      headers: {
        "content-type": "application/json",
      },
    },
  );
  const data = await response.json();
  displayCategories(data);
}

getAllCategories();
const cardColors = [
  {
    bgClass: "bg-gradient-to-br from-emerald-50 to-teal-50",
    borderClass: "border-emerald-200 hover:border-emerald-400",
    iconBgClass: "bg-gradient-to-br from-emerald-400 to-green-500",
    icon: "fa-drumstick-bite",
  },
  {
    bgClass: "bg-gradient-to-br from-red-50 to-rose-50",
    borderClass: "border-red-200 hover:border-red-400",
    iconBgClass: "bg-gradient-to-br from-red-400 to-rose-500",
    icon: "fa-leaf",
  },
  {
    bgClass: "bg-gradient-to-br from-amber-50 to-yellow-50",
    borderClass: "border-amber-200 hover:border-amber-400",
    iconBgClass: "bg-gradient-to-br from-amber-400 to-yellow-500",
    icon: "fa-pizza-slice",
  },
  {
    bgClass: "bg-gradient-to-br from-sky-50 to-blue-50",
    borderClass: "border-sky-200 hover:border-sky-400",
    iconBgClass: "bg-gradient-to-br from-sky-400 to-blue-500",
    icon: "fa-fish",
  },
  {
    bgClass: "bg-gradient-to-br from-purple-50 to-violet-50",
    borderClass: "border-purple-200 hover:border-purple-400",
    iconBgClass: "bg-gradient-to-br from-purple-400 to-violet-500",
    icon: "fa-cookie",
  },
  {
    bgClass: "bg-gradient-to-br from-pink-50 to-fuchsia-50",
    borderClass: "border-pink-200 hover:border-pink-400",
    iconBgClass: "bg-gradient-to-br from-pink-400 to-fuchsia-500",
    icon: "fa-cake-candles",
  },
];
function displayCategories(data) {
  let categoriesContainer = "";
  data.results.forEach((category, index) => {
    const colorIndex = index % cardColors.length;
    const currentColor = cardColors[colorIndex];
    categoriesContainer += ` <div
              class="category-card ${currentColor.bgClass} rounded-xl p-3 border ${currentColor.borderClass} hover:shadow-md cursor-pointer transition-all group"
              data-category="${category.name}"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 ${currentColor.iconBgClass} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  <i class="fa-solid ${currentColor.icon}"></i>
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${category.name}</h3>
                </div>
              </div>
            </div>`;
  });
  let categoriesGrid = document.querySelector("#categories-grid");
  categoriesGrid.innerHTML = categoriesContainer;
  document.querySelectorAll(".category-card").forEach((card) => {
    card.addEventListener("click", function () {
      const selectedCategory = this.getAttribute("data-category");
      filtering(selectedCategory, null, null, null, 25);
    });
  });
}
async function getRecipes() {
  const exploreView = document.getElementById("recipes-explore-view");

  const appOverlay = document.querySelector(".loading");

  try {
    if (appOverlay) {
      appOverlay.classList.remove("hidden");
    }
    if (exploreView) exploreView.classList.add("hidden");

    const response = await fetch(
      `https://nutriplan-api.vercel.app/api/meals/search?q=chicken`,
      {
        headers: {
          "content-type": "application/json",
        },
      },
    );
    const data = await response.json();

    displayRecipes(data);

    if (appOverlay) {
      appOverlay.classList.add("hidden");
    }
    if (exploreView) exploreView.classList.remove("hidden");
  } catch (error) {
    console.error("Error fetching all meals:", error);
    if (appOverlay) {
      appOverlay.classList.add("hidden");
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  getRecipes();
});
function displayRecipes(data) {
  let recipesCount = document.querySelector("#recipes-count");
  let recipesGrid = document.querySelector("#recipes-grid");
  if (data.results.length === 0) {
    recipesGrid.innerHTML = `<div class="flex flex-col items-center justify-center py-12 text-center">
    <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
    </div>
    <p class="text-gray-500 text-lg">No recipes found</p>
    <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
</div>`;
    recipesCount.textContent = `showing 0 recipes`;
    return;
  }
  let recipesContainer = "";
  data.results.forEach((recipe) => {
    recipesContainer += ` <div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="${recipe.id}"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${recipe.thumbnail}"
                  alt="Teriyaki Chicken Casserole"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                    ${recipe.category}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                    ${recipe.area}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                  ${recipe.name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  ${recipe.instructions}
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                     ${recipe.category}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${recipe.area}
                  </span>
                </div>
              </div>
            </div>`;
  });

  recipesGrid.innerHTML = recipesContainer;
  recipesCount.textContent = `showing ${data.results.length} recipes`;
  document.querySelectorAll(".recipe-card").forEach((card) => {
    card.addEventListener("click", function () {
      const mealId = this.getAttribute("data-meal-id"); // هياخد الـ id بتاع الوجبة
      getMealDetails(mealId); // هيشغل الدالة اللي فوق ويجيب تفاصيلها بالملي!
    });
  });
}

const pageTitles = {
  recipes: {
    title: "Meals & Recipes",
    subtitle: "Discover delicious and nutritious recipes tailored for you",
  },
  productscanner: {
    title: "Product Scanner",
    subtitle: "Search packaged foods by name or barcode",
  },
  foodlog: {
    title: "Food Log",
    subtitle: "Track your daily nutrition and food intake",
  },
};
async function loadPage(pageName) {
  try {
    const response = await fetch(`./${pageName}.html`);
    if (!response.ok) {
      throw new Error("Page not found");
    }
    const htmlContent = await response.text();
    let dynamicBody = document.querySelector("#page-dynamic-content");
    dynamicBody.innerHTML = htmlContent;
    updateActiveLink(pageName);

    if (pageTitles[pageName]) {
      document.querySelector("#page-title").textContent =
        pageTitles[pageName].title;
      document.querySelector("#page-subtitle").textContent =
        pageTitles[pageName].subtitle;
    }
  } catch (error) {
    console.error("Error fetching page:", error);
  }
}

loadPage("recipes");

document.querySelector(".recipes").addEventListener("click", (e) => {
  e.preventDefault();
  loadPage("recipes");
  getRecipes();
  getAreas();
  getAllCategories();
});
document.querySelector(".productscanner").addEventListener("click", (e) => {
  e.preventDefault();
  loadPage("productscanner");
});
document.querySelector(".foodlog").addEventListener("click", (e) => {
  e.preventDefault();
  loadPage("foodlog");
});

function updateActiveLink(activePageName) {
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    const parent = link.parentElement;
    if (parent.classList.contains(activePageName)) {
      link.classList.add("bg-emerald-50", "text-emerald-700");
      link.classList.remove("hover:bg-gray-50", "text-gray-600");
      link.querySelector("span").classList.add("font-semibold");
      link.querySelector("span").classList.remove("font-medium");
    } else {
      link.classList.add("hover:bg-gray-50", "text-gray-600");
      link.classList.remove("bg-emerald-50", "text-emerald-700");
      link.querySelector("span").classList.add("font-medium");
      link.querySelector("span").classList.remove("font-semibold");
    }
  });
}

async function filtering(category, area, search, ingredient, limit) {
  let finalUrl = "";

  if (!category && !area && !search && !ingredient) {
    finalUrl = `https://nutriplan-api.vercel.app/api/meals/search?q=`;
  } else if (search) {
    finalUrl = `https://nutriplan-api.vercel.app/api/meals/search?q=${search}`;
    console.log("رايحين لـ رابط السيرش الذكي:", finalUrl);
  } else {
    const baseUrl = `https://nutriplan-api.vercel.app/api/meals/filter`;
    const params = new URLSearchParams();

    if (category) params.append("category", category);
    if (area) params.append("area", area);
    if (ingredient) params.append("ingredient", ingredient);
    params.append("limit", limit || 25);

    finalUrl = `${baseUrl}?${params.toString()}`;
  }

  try {
    const response = await fetch(finalUrl, {
      headers: {
        "content-type": "application/json",
      },
    });

    const data = await response.json();

    if (!data || !data.results || data.results.length === 0) {
      displayRecipes({ results: [] });
    } else {
      displayRecipes(data);
    }
  } catch (error) {
    console.error("Error during fetch:", error);
    displayRecipes({ results: [] });
  }
}

// document.addEventListener("DOMContentLoaded", function () {
//   const searchInput = document.querySelector("#search-input");

//   if (searchInput) {
//     searchInput.addEventListener("input", function () {
//       const searchTerm = searchInput.value.trim();
//
//       if (searchTerm === "") {
//         filtering(null, null, null, null, 25);
//       } else {
//
//         filtering(null, null, searchTerm, null, 25);
//       }
//     });
//   }
// });
async function getMealDetails(mealId) {
  try {
    const response = await fetch(
      `https://nutriplan-api.vercel.app/api/meals/${mealId}`,
    );
    const data = await response.json();
    const meal = data.result;

    const exploreView = document.getElementById("recipes-explore-view");
    const detailsView = document.getElementById("meal-details");
    const pageTitle = document.getElementById("page-title");
    const pageSubtitle = document.getElementById("page-subtitle");

    const mealImg = detailsView.querySelector("img");
    if (mealImg) {
      mealImg.src = meal.thumbnail;
      mealImg.alt = meal.name;
    }

    const mealNameHeading = detailsView.querySelector("h1");
    if (mealNameHeading) {
      mealNameHeading.textContent = meal.name;
    }

    const badgesContainer = mealNameHeading?.previousElementSibling;
    if (badgesContainer) {
      badgesContainer.innerHTML = `
        <span class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full">${meal.category}</span>
        <span class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full">${meal.area}</span>
      `;
    }

    const ingredientsGrid = detailsView.querySelector(
      ".grid.grid-cols-1.md\\:grid-cols-2",
    );
    const ingredientsCount = detailsView.querySelector("h2 span.text-sm");

    if (ingredientsGrid && meal.ingredients) {
      if (ingredientsCount)
        ingredientsCount.textContent = `${meal.ingredients.length} items`;

      let ingredientsHTML = "";
      meal.ingredients.forEach((ing) => {
        const name = ing.ingredient;
        const measure = ing.measure || "";

        ingredientsHTML += `
          <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
            <input type="checkbox" class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300" />
            <span class="text-gray-700">
              ${measure ? `<span class="font-medium text-gray-900">${measure}</span>` : ""} ${name}
            </span>
          </div>
        `;
      });
      ingredientsGrid.innerHTML = ingredientsHTML;
    }

    const instructionsContainer = detailsView.querySelector(".space-y-4");
    if (instructionsContainer && meal.instructions) {
      let instructionsHTML = "";
      meal.instructions.forEach((step, index) => {
        if (step.trim() !== "") {
          instructionsHTML += `
            <div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
              <div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">
                ${index + 1}
              </div>
              <p class="text-gray-700 leading-relaxed pt-2">${step}</p>
            </div>
          `;
        }
      });
      instructionsContainer.innerHTML = instructionsHTML;
    }

    const videoSection = detailsView
      .querySelector("iframe")
      ?.closest(".bg-white");
    const iframe = detailsView.querySelector("iframe");
    if (meal.youtube && meal.youtube.trim() !== "") {
      if (videoSection) videoSection.style.display = "block";
      let videoSrc = meal.youtube.replace("watch?v=", "embed/");
      if (iframe) iframe.src = videoSrc;
    } else {
      if (videoSection) videoSection.style.display = "none";
    }

    if (exploreView && detailsView) {
      exploreView.classList.add("hidden");
      detailsView.classList.remove("hidden");
    }

    if (pageTitle && pageSubtitle) {
      pageTitle.textContent = "Recipe Details";
      pageSubtitle.textContent =
        "View full recipe information and nutrition facts";
    }

    // 9. تشغيل زرار الرجوع (Back Button)
    const backBtn = document.getElementById("back-to-meals-btn");
    if (backBtn) {
      backBtn.onclick = function () {
        if (exploreView && detailsView) {
          exploreView.classList.remove("hidden");
          detailsView.classList.add("hidden");
        }
        if (pageTitle && pageSubtitle) {
          pageTitle.textContent = "Meals & Recipes";
          pageSubtitle.textContent =
            "Discover delicious and nutritious recipes tailored for you";
        }
      };
    }
  } catch (error) {
    console.error("Error fetching meal details:", error);
  }
}
