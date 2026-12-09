import { afficherNom } from './ui/affichage.js';

window.addEventListener('load', () => {
    if (sessionStorage.getItem('nomJoueur') !== null) {
        afficherNom(sessionStorage.getItem('nomJoueur'));
    }
});

const bouton = document.querySelector('button');

const boutonDeux = document.querySelector('#deuxBtn');
const entree = document.querySelector('input');
const minuterie = document.querySelector('#minuterie');

const operations = JSON.parse(sessionStorage.getItem('choixOperations'));
console.log(operations);
let compteurQuestions = 0;
let nbPoints = 0;

bouton.addEventListener('click', () => {
    compteurQuestions = 0;
    nbPoints = 0;
    bouton.disabled = true;
    boutonDeux.disabled = false;

    jouerQuestion();
});

function jouerQuestion() {
    let min = 1;
    let sec = 0;
    const parOp = document.querySelector('#operation');

    entree.hidden = false;
    minuterie.textContent = min + ' : ' + sec;
    parOp.textContent = operations.operations[compteurQuestions].operation;

    const intervalId = setInterval(() => {
        if (min === 1) {
            min--;
            sec = 59;
            minuterie.textContent = min + ' : ' + sec;
        } else {
            if (sec <= 1) {
                if (sec > 0) {
                    sec--;
                }
                compteurQuestions++;
                clearInterval(intervalId);
                entree.removeEventListener('change', changeEntree);
                if (!siFinPartie()) {
                    jouerQuestion();
                }
            } else {
                sec--;
            }
            minuterie.textContent = min + ' : ' + sec;
        }
    }, 1000);

    entree.addEventListener('change', changeEntree);

    boutonDeux.addEventListener('click', () => {
        bouton.disabled = false;
        boutonDeux.disabled = true;

        clearInterval(intervalId);
        entree.removeEventListener('change', changeEntree);
        parOp.textContent = 'Aucun calcul pour le moment';
    });

    function changeEntree() {
        if (entree.value === operations.operations[compteurQuestions].reponse) {
            clearInterval(intervalId);
            entree.removeEventListener('change', changeEntree);

            nbPoints += min * 60 + sec;
            compteurQuestions++;

            if (!siFinPartie()) {
                jouerQuestion();
            }
        } else {
            if (min === 1) {
                min = 0;
                sec = 55;
            } else {
                sec -= 5;
            }
            minuterie.textContent = min + ' : ' + sec;
        }
    }
}

function siFinPartie() {
    const parCalculez = document.querySelector('#calculez');
    const parOp = document.querySelector('#operation');
    let fin = false;
    let index = 999;
    let compteur = 0;

    if (compteurQuestions === 5) {
        fin = true;
        entree.hidden = true;

        if (sessionStorage.getItem('difficulte') === 'difficile') {
        }
        nbPoints *= 1.5;
        parCalculez.textContent = 'PARTIE TERMINEE';
        parOp.textContent = 'Votre score : ' + nbPoints + ' points';

        const joueur = JSON.parse(localStorage.getItem('joueur-actif'));
        joueur.score = nbPoints;

        if (localStorage.getItem('leaderboard') === null) {
            const meilleursScores = [joueur];
            console.log(meilleursScores);
            localStorage.setItem('leaderboard', JSON.stringify(meilleursScores));
        } else {
            const meilleursScores = JSON.parse(localStorage.getItem('leaderboard'));

            for (const jou of meilleursScores) {
                if (joueur.score > jou.score && index === 999) {
                    index = compteur;
                } else {
                    compteur++;
                }
            }

            if (index === 999) {
                meilleursScores.push(joueur);
            } else if (index === -1) {
                meilleursScores.unshift(joueur);
            } else {
                meilleursScores.splice(index, 0, joueur);
            }
            localStorage.setItem('leaderboard', JSON.stringify(meilleursScores));
        }
    }
    return fin;
}
