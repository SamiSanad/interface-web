import { afficherNom } from './ui/affichage.js';

const champNom = document.querySelector('#nomJoueur');

champNom.addEventListener('change', () => {
    sessionStorage.setItem('nomJoueur', champNom.value);
    afficherNom(champNom.value);
});

window.addEventListener('load', () => {
    afficherNom(sessionStorage.getItem('nomJoueur'));
});
