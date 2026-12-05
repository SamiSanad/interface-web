import { afficherNom } from './ui/affichage.js';

window.addEventListener('load', () => {
    if (sessionStorage.getItem('nomJoueur') !== null) {
        afficherNom(sessionStorage.getItem('nomJoueur'));
    }
});
