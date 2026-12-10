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