console.log("--Jeu de combat--")

let Couscous = {
    nom: "Couscous",
    pv: 100,
    attaque: 10,
    precision: 0.8
};//définit le personnage "couscous" et sa variable

let Madame = {
    nom: "Madame",
    pv: 80,
    attaque: 15,
    precision: 0.6
};//de même avec "madame"

function precision(personnage) {//fonction qui définit si l'attaque touche grâce à la précision du personnage attaquant

    let hasard = Math.random();

    if (hasard < personnage.precision) {
        return true;
    } else {
        return false;
    }

}//génère un nombre aléatoire et si celui-ci est situé entre 0 et la stat de précision de l'attaquant, l'attaque touche

function attaquer(attaquant, defenseur) {//fonction qui définit le tour d'attaque d'un personnage

    console.log(attaquant.nom + " attaque " + defenseur.nom);//

    if (precision(attaquant)) { //il reprend la fonction de précision pour savoir si l'attaque touche ou non

        defenseur.pv = defenseur.pv - attaquant.attaque; // les PVs restant de la cible correspondent à la différence entre ses PVs avant le tour et la stat d'attaque de l'attaquant

        console.log("L'attaque touche !");
        console.log(defenseur.nom + " perd " + attaquant.attaque + " PV");
    //si l'attaque touche, la console affiche la phrase indiquant que l'attaque a touché et combien la cible a perdu de PVs
    } else {

        console.log("L'attaque est ratee !");
    //si l'attaque rate, la console affiche que l'attaque a raté
    }

    console.log("PV restants de " + defenseur.nom + " : " + defenseur.pv);
    //affiche à la fin du tour combien il reste de PVs à la cible, même si elle n'en a pas perdu
}

for (let tour = 1; Couscous.pv > 0 && Madame.pv > 0; tour++) { //définit le tour auquel on est tant que les 2 joueurs ont des PVs restant

    console.log("----- TOUR " + tour + " -----");

    attaquer(Couscous, Madame);

    if (Madame.pv > 0) {
        attaquer(Madame, Couscous);
    }
//la console affiche le tour auquel on est et si il est encore en vie, l'attaquant recommence le tour, Couscous attaque donc Madame ou l'inverse
//elle s'arrête lorsque les PVs de l'un des 2 tombe à zéro
}

console.log("----- FIN DU COMBAT -----");// s'active alors ensuite, annonçant la fin du combat

if (Couscous.pv > 0) {
    console.log("Couscous a gagné !");
} else {
    console.log("Madame a gagné !");
}
console.log("Bravo à tous et n'oubliez pas : Couscous Madame !")
//La console affiche le vainqueur ainsi qu'un message de remerciement