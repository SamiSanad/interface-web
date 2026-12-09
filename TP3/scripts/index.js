import { afficherNom } from './ui/affichage.js';
import { validerCasesCocher } from './services/validation.js';
import { Joueur } from './models/classes.js';

const champNom = document.querySelector('#nomJoueur');

champNom.addEventListener('change', () => {
    sessionStorage.setItem('nomJoueur', champNom.value);
    afficherNom(champNom.value);
});

window.addEventListener('load', () => {
    let compteur = 0;

    if (sessionStorage.getItem('nomJoueur') !== null) {
        afficherNom(sessionStorage.getItem('nomJoueur'));
    }

    const meilleursScores = JSON.parse(localStorage.getItem('leaderboard'));

    for (const joueur of meilleursScores) {
        compteur++;
    }

    if (compteur >= 1) {
        const jUn = document.querySelector('#joueurUn');
        const scoreUn = document.querySelector('#scoreUn');

        jUn.textContent = meilleursScores[0].nom;
        scoreUn.textContent = meilleursScores[0].score;
    }

    if (compteur >= 2) {
        const jDeux = document.querySelector('#joueurDeux');
        const scoreDeux = document.querySelector('#scoreDeux');

        jDeux.textContent = meilleursScores[1].nom;
        scoreDeux.textContent = meilleursScores[1].score;
    }

    if (compteur >= 3) {
        const jTrois = document.querySelector('#joueurTrois');
        const scoreTrois = document.querySelector('#scoreTrois');

        jTrois.textContent = meilleursScores[2].nom;
        scoreTrois.textContent = meilleursScores[2].score;
    }

    if (compteur >= 4) {
        const jQuatre = document.querySelector('#joueurQuatre');
        const scoreQuatre = document.querySelector('#scoreQuatre');

        jQuatre.textContent = meilleursScores[3].nom;
        scoreQuatre.textContent = meilleursScores[3].score;
    }

    if (compteur >= 5) {
        const jCinq = document.querySelector('#joueurCinq');
        const scoreCinq = document.querySelector('#scoreCinq');

        jCinq.textContent = meilleursScores[4].nom;
        scoreCinq.textContent = meilleursScores[4].score;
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
    champNom.value = '';
    radioFacile.checked = false;
    radioDifficile.checked = false;
    opAdSou.checked = false;
    opMulDiv.checked = false;
    opAdSou.hidden = true;
    opMulDiv.hidden = true;
    lblUn.hidden = true;
    lblDeux.hidden = true;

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
