// Le script de tout le site, chargé par chaque page avec defer.
// Sélection du bouton mode sombre
const themeButton = document.querySelector("#theme-button");

// Vérifie que le bouton existe
if (themeButton) {

    // Ajout d'un événement lors du clic
    themeButton.addEventListener("click", function () {

        // Ajoute ou retire la classe dark-mode au body
        document.body.classList.toggle("dark-mode");

    });

}


/* ==========================================
   RECHERCHE DES ÉQUIPES
========================================== */

// Récupérer le formulaire de recherche
const formulaireFiltres = document.querySelector("#formulaire-filtres");

// Vérifier que le formulaire existe sur la page
if (formulaireFiltres) {

    // Récupérer les trois filtres
    const filtreEntrainements = document.querySelector("#entrainements");
    const filtreRegion = document.querySelector("#region");
    const filtreCategorie = document.querySelector("#categorie");

    // Récupérer toutes les cartes des équipes
    const cartesEquipes = document.querySelectorAll(".carte-equipe");

    // Récupérer les éléments qui affichent les résultats
    const nombreResultats = document.querySelector("#nombre-resultats");
    const aucunResultat = document.querySelector("#aucun-resultat");


    /* ==========================================
       FONCTION DE RECHERCHE
    ========================================== */

    function rechercherEquipes() {

        // Récupérer les valeurs sélectionnées
        const entrainements = filtreEntrainements.value;
        const region = filtreRegion.value;
        const categorie = filtreCategorie.value;

        // Initialiser le compteur
        let compteur = 0;


        // Parcourir toutes les équipes
        cartesEquipes.forEach(function(carte) {

            // Récupérer les informations de l'équipe
            const entrainementsEquipe = carte.dataset.entrainements;
            const regionEquipe = carte.dataset.region;
            const categorieEquipe = carte.dataset.categorie;


            // Vérifier le nombre d'entraînements
            const correspondEntrainements =
                entrainements === "" ||
                entrainementsEquipe === entrainements;


            // Vérifier la région
            const correspondRegion =
                region === "" ||
                regionEquipe === region;


            // Vérifier la catégorie
            // La comparaison ignore les majuscules et minuscules
            const correspondCategorie =
                categorie === "" ||
                categorieEquipe.toLowerCase() === categorie.toLowerCase();


            // Vérifier si les trois critères correspondent
            if (
                correspondEntrainements &&
                correspondRegion &&
                correspondCategorie
            ) {

                // Afficher la carte
                carte.style.display = "";

                // Ajouter une équipe au compteur
                compteur++;

            } else {

                // Masquer la carte
                carte.style.display = "none";

            }

        });


        /* ==========================================
           AFFICHAGE DU NOMBRE DE RÉSULTATS
        ========================================== */

        if (compteur === 0) {

            nombreResultats.textContent = "0 équipe trouvée";

        } else if (compteur === 1) {

            nombreResultats.textContent = "1 équipe trouvée";

        } else {

            nombreResultats.textContent = compteur + " équipes trouvées";

        }


        /* ==========================================
           MESSAGE SI AUCUN RÉSULTAT
        ========================================== */

        if (aucunResultat) {

            // Afficher le message uniquement si aucun résultat
            aucunResultat.hidden = compteur !== 0;

        }

    }


    /* ==========================================
       BOUTON RECHERCHER
    ========================================== */

    formulaireFiltres.addEventListener("submit", function(event) {

        // Empêcher le rechargement de la page
        event.preventDefault();

        // Lancer la recherche
        rechercherEquipes();

    });


    /* ==========================================
       AFFICHAGE INITIAL
    ========================================== */

    // Afficher toutes les équipes et leur nombre
    // dès l'ouverture de la page
    rechercherEquipes();

}
    /* =========================
    MODIFICATION TAILLE DU TEXTE
    ========================= */

    // Récupérer le curseur
    const curseurTaille = document.querySelector("#taille-police");

    // Récupérer le texte du pourcentage
    const valeurTaille = document.querySelector("#valeur-taille");

    // Vérifier que le curseur existe
    if (curseurTaille && valeurTaille) {

        // Fonction pour modifier la taille du texte
        function modifierTailleTexte() {

            // Récupérer la valeur du curseur
            const taille = Number(curseurTaille.value);

            // Modifier la taille de base du texte
            document.documentElement.style.fontSize = taille + "%";

            // Afficher le pourcentage sélectionné
            valeurTaille.textContent = taille + " %";

        }

        // Modifier la taille lorsque le curseur bouge
        curseurTaille.addEventListener("input", modifierTailleTexte);

        // Appliquer la taille initiale
        modifierTailleTexte();

    }