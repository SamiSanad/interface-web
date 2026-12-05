export function validerCasesCocher(caseUne, caseDeux, radio) {
    let valide = false;

    if (
        caseUne.checked ||
        caseDeux.checked ||
        (caseUne.checked === false && caseDeux.checked === false && radio.checked)
    ) {
        valide = true;
    }
    return valide;
}

