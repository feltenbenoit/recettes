const recipesContainer = document.getElementById("recipes-container");

const homePage = document.getElementById("home-page");
const recipePage = document.getElementById("recipe-page");
const formPage = document.getElementById("form-page");

const recipeDetails = document.getElementById("recipe-details");

const searchInput = document.getElementById("search-input");

const recipeForm = document.getElementById("recipe-form");

const backButton = document.getElementById("back-button");
const formBackButton = document.getElementById("form-back-button");

const formTitle = document.getElementById("form-title");

let editingRecipeId = null;
const difficulteColors = {"Facile": "lightgreen", "Moyen": "orange", "Difficile": "lightred"};


// =========================
// AFFICHAGE DES RECETTES
// =========================

function displayRecipes(recipeList = recipes) {

    recipesContainer.innerHTML = "";

    // Card pour ajouter une recette
    const addCard = document.createElement("div");

    addCard.classList.add("recipe-card", "add-card");

    addCard.innerHTML = `
        <div class="add-icon">+</div>
        <h2>Ajouter une recette</h2>
    `;

    addCard.addEventListener("click", () => {
        openAddForm();
    });

    recipesContainer.appendChild(addCard);


    // Cards des recettes
    recipeList.forEach(recipe => {

        const card = document.createElement("div");

        card.classList.add("recipe-card");
        diffColor = difficulteColors[recipe.difficulte];
        
        card.innerHTML = `
            <div class="recipe-card-content">

                <span class="recipe-category">
                    ${recipe.category}
                </span>

                <span class="recipe-difficulte" style="background-color: ${diffColor};">
                    ${recipe.difficulte}
                </span>

                <h2>${recipe.name}</h2>

                <p>
                    ${recipe.description || "Aucune description"}
                </p>

                <div class="recipe-meta">
                    ${recipe.duration ? `${recipe.duration} min` : ""}
                </div>

            </div>
        `;

        card.addEventListener("click", () => {
            openRecipe(recipe.id);
        });

        recipesContainer.appendChild(card);
    });
}


// =========================
// OUVRIR UNE RECETTE
// =========================

function openRecipe(recipeId) {

    const recipe = recipes.find(recipe => recipe.id === recipeId);

    if (!recipe) {
        return;
    }

    diffColor = difficulteColors[recipe.difficulte];

    recipeDetails.innerHTML = `

        <div class="recipe-header">

            <span class="recipe-category">
                ${recipe.category}
            </span>

            <span class="recipe-difficulte" style="background-color: ${diffColor};">
                ${recipe.difficulte}
            </span>

            <h1>${recipe.name}</h1>

            ${
                recipe.duration
                    ? `<p class="recipe-duration">
                        ⏱ ${recipe.duration} minutes
                       </p>`
                    : ""
            }

        </div>


        ${
            recipe.description
                ? `
                <div class="recipe-section">
                    <h2>Description</h2>
                    <p>${recipe.description}</p>
                </div>
                `
                : ""
        }


        <div class="recipe-section">

            <h2>Ingrédients</h2>

            <ul>
                ${recipe.ingredients
                    .map(ingredient => `<li>${ingredient}</li>`)
                    .join("")
                }
            </ul>

        </div>


        <div class="recipe-section">

            <h2>Préparation</h2>

            <ol>
                ${recipe.steps
                    .map(step => `<li>${step}</li>`)
                    .join("")
                }
            </ol>

        </div>


        <div class="recipe-actions">

            <button
                class="primary-button"
                onclick="openEditForm(${recipe.id})"
            >
                Modifier
            </button>

            <button
                class="delete-button"
                onclick="deleteRecipe(${recipe.id})"
            >
                Supprimer
            </button>

        </div>
    `;

    showPage(recipePage);
}


// =========================
// FORMULAIRE AJOUT
// =========================

function openAddForm() {

    editingRecipeId = null;

    formTitle.textContent = "Ajouter une recette";

    recipeForm.reset();

    showPage(formPage);
}


// =========================
// FORMULAIRE MODIFICATION
// =========================

function openEditForm(recipeId) {

    const recipe = recipes.find(recipe => recipe.id === recipeId);

    if (!recipe) {
        return;
    }

    editingRecipeId = recipeId;

    formTitle.textContent = "Modifier la recette";


    document.getElementById("recipe-name").value =
        recipe.name;

    document.getElementById("recipe-category").value =
        recipe.category;

    document.getElementById("recipe-difficulte").value =
        recipe.difficulte;

    document.getElementById("recipe-duration").value =
        recipe.duration || "";

    document.getElementById("recipe-description").value =
        recipe.description || "";

    document.getElementById("recipe-ingredients").value =
        recipe.ingredients.join("\n");

    document.getElementById("recipe-steps").value =
        recipe.steps.join("\n");


    showPage(formPage);
}


// =========================
// ENREGISTREMENT
// =========================

recipeForm.addEventListener("submit", (event) => {

    event.preventDefault();


    const name =
        document.getElementById("recipe-name").value.trim();

    const category =
        document.getElementById("recipe-category").value;

    const difficulte =
        document.getElementById("recipe-difficulte").value;

    const duration =
        document.getElementById("recipe-duration").value;

    const description =
        document.getElementById("recipe-description").value.trim();

    const ingredients =
        document.getElementById("recipe-ingredients").value
            .split("\n")
            .map(item => item.trim())
            .filter(item => item !== "");

    const steps =
        document.getElementById("recipe-steps").value
            .split("\n")
            .map(item => item.trim())
            .filter(item => item !== "");


    // MODIFICATION
    if (editingRecipeId !== null) {

        const recipe = recipes.find(
            recipe => recipe.id === editingRecipeId
        );

        recipe.name = name;
        recipe.category = category;
        recipe.duration = duration;
        recipe.difficulte = difficulte;
        recipe.description = description;
        recipe.ingredients = ingredients;
        recipe.steps = steps;

        editingRecipeId = null;

    }

    // AJOUT
    else {

        const newRecipe = {

            id: Date.now(),

            name,
            category,
            duration,
            description,
            ingredients,
            steps

        };

        recipes.push(newRecipe);
    }


    saveRecipes();

    displayRecipes();

    showPage(homePage);
});


// =========================
// SUPPRESSION
// =========================

function deleteRecipe(recipeId) {

    const recipe = recipes.find(
        recipe => recipe.id === recipeId
    );

    if (!recipe) {
        return;
    }


    const confirmation = confirm(
        `Supprimer "${recipe.name}" ?`
    );


    if (!confirmation) {
        return;
    }


    recipes = recipes.filter(
        recipe => recipe.id !== recipeId
    );


    saveRecipes();

    displayRecipes();

    showPage(homePage);
}


// =========================
// RECHERCHE
// =========================

searchInput.addEventListener("input", () => {

    const search = searchInput.value
        .toLowerCase()
        .trim();


    const filteredRecipes = recipes.filter(recipe => {

        return (
            recipe.name.toLowerCase().includes(search) ||
            recipe.category.toLowerCase().includes(search) ||
            recipe.description.toLowerCase().includes(search)
        );

    });


    displayRecipes(filteredRecipes);
});


// =========================
// NAVIGATION
// =========================

function showPage(page) {

    homePage.classList.add("hidden");
    recipePage.classList.add("hidden");
    formPage.classList.add("hidden");

    page.classList.remove("hidden");

    window.scrollTo(0, 0);
}


backButton.addEventListener("click", () => {

    showPage(homePage);

});


formBackButton.addEventListener("click", () => {

    showPage(homePage);

});


// =========================
// LOCAL STORAGE
// =========================

function saveRecipes() {

    localStorage.setItem(
        "recipes",
        JSON.stringify(recipes)
    );

}


function loadRecipes() {

    const savedRecipes =
        localStorage.getItem("recipes");


    if (savedRecipes) {

        recipes = JSON.parse(savedRecipes);

    }

}


// =========================
// INITIALISATION
// =========================

loadRecipes();

displayRecipes();