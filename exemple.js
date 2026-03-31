// --------------------
// LISTE DES MOTS DU JEU 
// --------------------
const mots = ["football","ligne","vertical","ballon", "terrain", "coach", "joueur","italie","spaghetti","russie","table","voyage","jouer","voiture","montre","agenda","logo","tapis","lunette","ananas"];
// --------------------
// SELECTION D'UN MOT ALÉATOIRE 
// --------------------
// Math.random() - nombre entre 0 et 1
// * mots.length - adapte au nombre de mots
// Math.floor - arrondit pour obtenir un index valide
let motSecret = mots[Math.floor(Math.random() * mots.length)];
// -----------------------------
// TRANSFORMER LE MOT EN TABLEAU DE LETTRES
// ex : "ananas" → ["a","n","a","n","a","s"]
// -----------------------------
let motTableau = motSecret.split("");
// -----------------------------
// ELEMENTS HTML
// -----------------------------
const imagePendu = document.getElementById("imagePendu");
const fenetreFin = document.getElementById("fenetreFin");
const iconeFin = document.getElementById("iconeFin");
const titreFin = document.getElementById("titreFin");
const texteFin = document.getElementById("texteFin");
const motFin = document.getElementById("motFin");
const btnRejouerModal = document.getElementById("btnRejouerModal");

// =============================
// VARIABLES DE JEU (ETAT DU JEU)
// =============================

// Tableau qui contient les lettres trouvées par le joueur
// Exemple : ["a", "n"]
let lettresTrouvees = [];
// Nombre d'erreurs du joueur
// Incrémente à chaque mauvaise lettre
let erreurs = 0;
// Nombre maximum d'erreurs autorisées (avant défaite)
const maxErreurs = 6;
// =============================
// RECUPERATION DES BOUTONS (CLAVIER)
// =============================

// Sélectionne TOUS les boutons ayant la classe "touche"
// Retourne une liste (NodeList)
const touches = document.querySelectorAll(".touche");


// =============================
// VERIFIER LA LETTRE CHOISIE
// =============================
function verifierLettre(lettre, bouton) {
    bouton.disabled = true;

    if (motTableau.includes(lettre)) {
        lettresTrouvees.push(lettre);
        afficherMotAvecLettres();
        verifierVictoire();
    } else {
        erreurs++;
        imagePendu.src = "images/pendu" +(erreurs+1)+".png";
        console.log("Erreur :", erreurs);

        if (erreurs === maxErreurs) {
            finDuJeu("perdu");
        }
    }
}

// =============================
// AFFICHER LE MOT AVEC LES LETTRES TROUVÉES
// =============================
function afficherMotAvecLettres() {
    let affichage = "";

    for (let i = 0; i < motTableau.length; i++) {
        if (lettresTrouvees.includes(motTableau[i])) {
            affichage += motTableau[i] + " ";
        } else {
            affichage += "_ ";
        }
    }

    document.getElementById("motAffiche").textContent = affichage;
}
// =============================
// GESTION DES CLICS SUR LE CLAVIER
// =============================
touches.forEach(function(bouton) {
    bouton.addEventListener("click", function() {
        let lettre = bouton.textContent.toLowerCase();
        verifierLettre(lettre, bouton);
    });
});

// =============================
// VERIFIER SI LE JOUEUR A GAGNÉ
// =============================
function verifierVictoire() {
    let motComplet = true;

    for (let i = 0; i < motTableau.length; i++) {
        if (!lettresTrouvees.includes(motTableau[i])) {
            motComplet = false;
        }
    }

    if (motComplet) {
        finDuJeu("gagne");
    }
}

// =============================
// LANCER UNE NOUVELLE PARTIE
// =============================
function nouvellePartie() {
    motSecret = mots[Math.floor(Math.random() * mots.length)];
    motTableau = motSecret.split("");

    lettresTrouvees = [];
    erreurs = 0;

    imagePendu.src = "images/pendu1.png";
    fenetreFin.classList.remove("modal-visible");
    fenetreFin.classList.add("modal-cachee");

    afficherMotAvecLettres();

    touches.forEach(function(bouton) {
        bouton.disabled = false;
    });
}
// =============================
// GESTION DE LA FIN DE PARTIE
// =============================
function finDuJeu(resultat) {
    touches.forEach(function(bouton) {
        bouton.disabled = true;
    });

    fenetreFin.classList.remove("modal-cachee");
    fenetreFin.classList.add("modal-visible");

    motFin.textContent = motSecret.toUpperCase();

    if (resultat === "gagne") {
        iconeFin.textContent = "🏆";
        iconeFin.style.backgroundColor = "rgba(20, 120, 60, 0.5)";
        titreFin.textContent = "BRAVO !";
        titreFin.style.color = "#4ade80";
        texteFin.textContent = "Tu as trouvé le bon mot.";
    } else if (resultat === "perdu") {
        iconeFin.textContent = "💀";
        iconeFin.style.backgroundColor = "rgba(120, 20, 40, 0.5)";
        titreFin.textContent = "DOMMAGE...";
        titreFin.style.color = "#ff4d6d";
        texteFin.textContent = "L'ordinateur a gagné.";
    }
}

btnRejouer.addEventListener("click", function() {
    nouvellePartie();
});

btnRejouerModal.addEventListener("click", function() {
    nouvellePartie();
});

afficherMotAvecLettres();