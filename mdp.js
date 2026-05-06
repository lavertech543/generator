// Sélection des éléments du DOM
const passwordDisplay = document.getElementById('generatedpassword');
const charLengthInput = document.getElementById('charlengthinput');
const charLengthSpan = document.getElementById('charlengthspan');
const generateBtn = document.getElementById('generation');
const copyBtn = document.querySelector('.copy-btn');

// Sélection des options (checkboxes)
const includeUpper = document.getElementById('includeupper');
const includeLower = document.getElementById('includelower');
const includeNumber = document.getElementById('includenumber');
const includeSymbol = document.getElementById('includesymbol');
const excludeSimilar = document.getElementById('exclude');

// 1. Mise à jour du chiffre affiché pour la longueur
function charlengthchange(val) {
    charLengthSpan.innerText = val;
}

// Initialisation de la valeur au chargement
charlengthchange(charLengthInput.value);

// 2. Fonction de génération
function generatePassword() {
    const length = parseInt(charLengthInput.value);
    
    // Définition des jeux de caractères
    let characters = "";
    if (includeUpper.checked) characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (includeLower.checked) characters += "abcdefghijklmnopqrstuvwxyz";
    if (includeNumber.checked) characters += "0123456789";
    if (includeSymbol.checked) characters += "!@#$%^&*()_+~`|}{[]:;?><,./-=";

    // Option : Exclure les caractères similaires (i, L, 1, o, 0)
    if (excludeSimilar.checked) {
        characters = characters.replace(/[iL1o0]/g, '');
    }

    // Sécurité : si aucune case n'est cochée
    if (characters === "") {
        passwordDisplay.innerText = "Sélectionnez une option";
        return;
    }

    let generatedPassword = "";
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        generatedPassword += characters[randomIndex];
    }

    // Affichage du résultat
    passwordDisplay.innerText = generatedPassword;
}

// 3. Écouteur sur le bouton de génération
// Note : preventDefault() évite que la page ne se recharge car le bouton est dans un <form>
generateBtn.addEventListener('click', (e) => {
    e.preventDefault();
    generatePassword();
});

// 4. Fonction de copie
copyBtn.addEventListener('click', (e) => {
    e.preventDefault(); // Empêche toute action par défaut du formulaire
    const textToCopy = passwordDisplay.innerText;
    
    if (textToCopy === "" || textToCopy === "Sélectionnez une option") return;

    navigator.clipboard.writeText(textToCopy).then(() => {
        // Optionnel : petit retour visuel
        const originalIconColor = copyBtn.style.color;
        copyBtn.style.color = "#ffffff";
        setTimeout(() => {
            copyBtn.style.color = originalIconColor;
        }, 500);
        alert("Mot de passe copié !");
    });
});

// Générer un mot de passe automatiquement au chargement de la page
window.addEventListener('DOMContentLoaded', generatePassword);
