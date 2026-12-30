//mets automatiquement le mode dark
let mode = "dark";

function changeMode() {//fonction qui définit le changement entre dark et light mode

    if (mode == "dark") {// verifie si le mode actuel est dark ou light
        document.body.style.backgroundColor = "white";// changement du décor en blanc

        let textes = document.querySelectorAll(".image-box"); //le programme sélectionne tout le contenu de la catégorie "image-box"

        for (let i = 0; i < textes.length; i++) {
            textes[i].style.color = "black";
        }//si le mode actuel est dark, il change les textes concerné (de la partie "image-box") en noir

        mode = "light"; //change la variable du mode en "light"
    }
    else {
        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";

        let textes = document.querySelectorAll(".image-box");

        for (let i = 0; i < textes.length; i++) {
            textes[i].style.color = "white";
        }

        mode = "dark";
    }//fais l'inverse et mets le mode en dark si le mode actuel était light

}

let visible = true;
function afficherImage() { // fonction qui permet au bouton en-dessous de la première image de cacher celle-ci

    if (visible == true) {//vérifie si cette image est cachée ou non
        document.getElementById("Hollow knight.webp").style.visibility = "hidden";//recherche l'image dans le code par son Id "Hollow knight.webp" et change sa visibility pour la cacher
        visible = false;
    } //si la photo est visible avant qu'on appuie sur le bouton, elle le cache
    else {
        document.getElementById("Hollow knight.webp").style.visibility = "visible";
        visible = true;
    }//la rend visible si elle était cachée

}
