const recettes = [
{
    titre: "Carbonara",
    categorie: "Pâtes",
    temps: "Rapide",
    ingredients: [
        "Pâtes",
        "Guanciale",
        "Jaunes d'œufs",
        "Parmesan",
        "Poivre"
    ],
    description: "La vraie carbonara italienne, sans crème.",
    preparation: [
        "Faire cuire les pâtes.",
        "Faire revenir le guanciale.",
        "Mélanger les jaunes et le parmesan.",
        "Ajouter un peu d'eau de cuisson.",
        "Mélanger hors du feu."
    ]
},
{
    titre: "Poulet coréen",
    categorie: "Poulet",
    temps: "Moyen",
    ingredients: [
        "Poulet",
        "Farine",
        "Epices",
        "Sauce soja",
        "Sauce huitre",
        "Herbes (persil ou autre)"
    ],
    description: "Poulet à la coréenne sans friture",
    preparation: [
        "Préchauffer le four à 180",
        "Emincer le poulet",
        "Dans un bol mélanger le poulet avec la farine et les épices puis enfourner environ 15 minutes",
        "Quand le poulet est quasi prêt mettre dans une poêle 1 pour 1 de soja et d'eau avec un peu de sauce huitre",
        "Une fois que la sauce est chaude et a épaissi verser le poulet et remuer, ajoute des herbes"
    ]
}
];

const container=document.getElementById("recipes");
const search=document.getElementById("search");

const overlay=document.getElementById("overlay");
const modal=document.getElementById("modal");

const title=document.getElementById("title");
const content=document.getElementById("content");
const listePreparation=document.getElementById("liste-preparation");
const listeIngredients=document.getElementById("liste-ingredients");



function afficher(liste){
    container.innerHTML="";
    liste.forEach(recette=>{
        const card=document.createElement("div");
        card.className="card";
        card.innerHTML=`<h3>${recette.titre}</h3>`;
        card.onclick=()=>{
            title.textContent=recette.titre;
            listePreparation.innerHTML = "";
            listeIngredients.innerHTML = "";
            recette.ingredients.forEach(i => {
                li = document.createElement('li');
                li.textContent = i
                listeIngredients.appendChild(li);
            })
            content.appendChild(listePreparation);
            recette.preparation.forEach(p => {
                li = document.createElement('li');
                li.textContent = p
                listePreparation.appendChild(li);
            })
            content.appendChild(listePreparation);
            hideCards();
            modal.classList.remove("hidden");
        };
        container.appendChild(card);
    });
}


function hideCards() {
    cards = document.querySelectorAll(".card");
    cards.forEach(c=>{
        c.classList.add('hidden')
    })
};

function displayCards() {
    cards = document.querySelectorAll(".card");
    cards.forEach(c=>{
        c.classList.remove('hidden')
    })
};

search.addEventListener("input",()=>{
    const texte=search.value.toLowerCase();
    afficher(
        recettes.filter(r=>
            r.titre.toLowerCase().includes(texte)
        )
    );
});

document.getElementById("close").onclick=()=>{
    modal.classList.add("hidden");
    displayCards();
};

overlay.onclick=(e)=>{
    if(e.target===overlay)
        overlay.classList.add("hidden");
        displayCards();
};

afficher(recettes);