import { afficherNom } from './ui/affichage.js';
import { validerCasesCocher } from './services/validation.js';
import { Joueur } from './models/classes.js';

const champNom = document.querySelector('#nomJoueur');

champNom.addEventListener('change', () => {
    sessionStorage.setItem('nomJoueur', champNom.value);
    afficherNom(champNom.value);
});

window.addEventListener('load', () => {
    if (sessionStorage.getItem('nomJoueur') !== null) {
        afficherNom(sessionStorage.getItem('nomJoueur'));
    }
});
// Demander si je peux avoir un script par page HTML
// Aussi, si je dois vérifier qu' un nom est saisi pour le formulaire
// C'est quoi le DOM dynamique?

const radioFacile = document.querySelector('#facile');
const radioDifficile = document.querySelector('#difficile');
const opAdSou = document.querySelector('#opAdSou');
const opMulDiv = document.querySelector('#opMulDiv');
const lblUn = document.querySelector('#lblUn');
const lblDeux = document.querySelector('#lblDeux');

radioFacile.addEventListener('change', () => {
    opAdSou.hidden = false;
    opMulDiv.hidden = false;
    lblUn.hidden = false;
    lblDeux.hidden = false;

    opAdSou.disabled = false;
    opMulDiv.disabled = false;
});

radioDifficile.addEventListener('change', () => {
    opAdSou.hidden = false;
    opMulDiv.hidden = false;
    lblUn.hidden = false;
    lblDeux.hidden = false;

    opAdSou.disabled = false;
    opMulDiv.disabled = false;
});

const formulaire = document.querySelector('form');
const btnSubmit = document.querySelector('button');

formulaire.addEventListener('input', () => {
    if (formulaire.checkValidity() && validerCasesCocher(opAdSou, opMulDiv, radioDifficile)) {
        btnSubmit.disabled = false;
    } else {
        btnSubmit.disabled = true;
    }
});

btnSubmit.addEventListener('click', () => {
    const joueur = new Joueur(sessionStorage.getItem('nomJoueur'), null);
    localStorage.setItem('joueur-actif', JSON.stringify(joueur)); // VOIR POUR LES JOUEURS AUX NOMS IDENTIQUES QUI VONT Être ÉCRASÉS, GÉRER DANS INPUT SI POSSIBLE

    //vider les zones (value) et les champs
    chargerOperations();
});

async function chargerOperations() {
    try {
        const reponse = await fetch('http://127.0.0.1:5500/TP3/assets/data.json');
        if (!reponse.ok) throw new Error('Erreur HTTP ' + reponse.status);

        const data = await reponse.json();
        //console.log(data[0].operations[0].reponse); // À SUPPRIMER!!!!!!!!!!!!!!!

        if (radioFacile.checked) {
            //FAIRE LES FETCH ICI!!!!!
            if (opAdSou.checked && opMulDiv.checked) {
                const operations = data[2];
                sessionStorage.setItem('choixOperations', JSON.stringify(operations));
            } else if (opAdSou.checked) {
                const operations = data[0];
                sessionStorage.setItem('choixOperations', JSON.stringify(operations));
            } else {
                const operations = data[1];
                sessionStorage.setItem('choixOperations', JSON.stringify(operations));
            }
        } else {
            if (
                (opAdSou.checked && opMulDiv.checked) ||
                (opAdSou.checked === false && opMulDiv.checked === false)
            ) {
                const operations = data[5];
                sessionStorage.setItem('choixOperations', JSON.stringify(operations));
            } else if (opAdSou.checked) {
                const operations = data[3];
                sessionStorage.setItem('choixOperations', JSON.stringify(operations));
            } else {
                const operations = data[4];
                sessionStorage.setItem('choixOperations', JSON.stringify(operations));
            }
        }
    } catch (error) {
        //message.textContent = "Impossible de charger la carte."; METTRE UN TRUC COMME cela"!!!!!!!!!!!!!
        console.error(error.message);
    }
}
