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

        /* =========================
    DARK PATTERN 
    ========================= */

    // Récupérer les éléments de la fenêtre
    const popup = document.querySelector("#popup-notifications");
    const fermerPopup = document.querySelector("#fermer-popup");

    const boutonOui = document.querySelector("#notifications-oui");
    const boutonImportantes = document.querySelector("#notifications-importantes");
    const boutonNon = document.querySelector("#notifications-non");

    // Vérifier que la fenêtre existe sur la page
    if (popup && fermerPopup && boutonOui && boutonImportantes && boutonNon) {

    // Vérifier si la fenêtre a déjà été affichée
        const popupDejaAffiche = sessionStorage.getItem("popupAffiche");

        // Afficher la fenêtre uniquement lors de la première visite
        if (!popupDejaAffiche) {

            // Attendre 1,5 seconde avant l'affichage
            setTimeout(function () {

                // Afficher la fenêtre
                popup.hidden = false;

                // Placer le curseur sur le bouton de fermeture
                fermerPopup.focus();

                // Mémoriser que la fenêtre a été affichée
                sessionStorage.setItem("popupAffiche", "oui");

            }, 1500);

}

        // Fonction pour fermer la fenêtre
        function fermerFenetre() {
            popup.hidden = true;
        }

        // Fermer avec la croix
        fermerPopup.addEventListener("click", fermerFenetre);

        // Choix : toutes les notifications
        boutonOui.addEventListener("click", function () {
            console.log("Choix : toutes les notifications");
            fermerFenetre();
        });

        // Choix : changements importants
        boutonImportantes.addEventListener("click", function () {
            console.log("Choix : changements importants");
            fermerFenetre();
        });

        // Choix : aucune notification
        boutonNon.addEventListener("click", function () {
            console.log("Choix : aucune notification");
            fermerFenetre();
        });

        // Fermer avec la touche Échap
        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && !popup.hidden) {
                fermerFenetre();
            }
        });

    }


    /* =========================
        CHANGEMENT DE LANGUE
        ========================= */

// Récupérer le sélecteur de langue
const selectLangue = document.querySelector("#langue");

// Vérifier que le sélecteur existe
if (selectLangue) {

    // Identifier la langue actuelle
    const langueActuelle = document.documentElement.lang;

    // Afficher la bonne langue dans le menu
    selectLangue.value = langueActuelle === "en" ? "en" : "fr";

    // Détecter le changement de langue
    selectLangue.addEventListener("change", function () {

        // Récupérer la langue choisie
        const nouvelleLangue = selectLangue.value;

        // Récupérer le nom de la page actuelle
        const pageActuelle = window.location.pathname.split("/").pop();

        // Retirer le suffixe anglais et l'extension HTML
        const nomPage = (pageActuelle || "index.html")
            .replace(/-en\.html$/, ".html")
            .replace(/\.html$/, "");

        // Construire le nom du fichier dans la langue choisie
        if (nouvelleLangue === "en") {

            window.location.href = nomPage + "-en.html";

        } else {

            window.location.href = nomPage + ".html";

        }

    });

}