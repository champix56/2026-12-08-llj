/**
 * fonction de chargement initial du contenu
 * @returns undefined aucun retour
 */
function domLoaded() {
    /*
        fonction de chargement initial du dom
    */
  var balise = document.getElementById("js-work");
  //manipulation de la  balise
  balise.innerHTML = "JS chargé";
}

document.addEventListener("DOMContentLoaded",domLoaded);