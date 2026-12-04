

//selectionner le bouton

const bouton = document.querySelector("#boutonexplication");

//selection le texte

const explication = document.querySelector("#explication");

//detecter le clic

bouton.addEventListener("click", function () {

    explication.classList.toggle("information-visible");

    //changer le texte du bouton

    if (explication.classList.contains("information-visible")) {
        bouton.textContent = "Masquer les explications"; 0
        explication.classList.remove("information-invisible");

    } else {
        bouton.textContent = "Voir les explications";
        explication.classList.add("information-invisible");
    }

});

