import { afficherNom } from './ui/affichage.js';

window.addEventListener('load', () => {
    if (sessionStorage.getItem('nomJoueur') !== null) {
        afficherNom(sessionStorage.getItem('nomJoueur'));
    }
});

const bouton = document.querySelector('button');
const entree = document.querySelector('input');
const minuterie = document.querySelector('#minuterie');

const operations = JSON.parse(sessionStorage.getItem('choixOperations'));
let compteurQuestions = 0;

bouton.addEventListener('click', () => {
    jouerPartie();
});

function jouerPartie() {
    let min = 1;
    let sec = 0;

    minuterie.textContent = min + ' : ' + sec;
    const intervalId = setInterval(() => {
        if (min === 1) {
            min--;
            sec = 59;
            minuterie.textContent = min + ' : ' + sec;
        } else {
            if (sec === 1) {
                compteurQuestions++;
                clearInterval(intervalId);
                jouerPartie();
            } else {
                sec--;
            }
            minuterie.textContent = min + ' : ' + sec;
        }
    }, 1000);

    entree.addEventListener(
        'change',
        () => {
            if (entree.value === operations.operations[compteurQuestions].reponse) {
                compteurQuestions++;
                clearInterval(intervalId);
                bouton.textContent = 'Réussi!!!' + compteurQuestions;
                jouerPartie();
            }
        },
        { once: true }
    );
}
