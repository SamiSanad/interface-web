import { afficherNom } from './ui/affichage.js';

window.addEventListener('load', () => {
    if (sessionStorage.getItem('nomJoueur') !== null) {
        afficherNom(sessionStorage.getItem('nomJoueur'));
    }
});

const bouton = document.querySelector("button");

bouton.addEventListener('click', () => {
    debut
});

function debutMinuterie() {
    let min = 5;
    let sec = 0;

    const intervalId = setInterval(() => {
        console.log("Encore là?");
    }, 3000);

    setTimeout(() => {
        clearInterval(intervalId);
    }, 10000);
    
}