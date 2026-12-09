
import { loadEditor } from "./Editor.js";
import {loadThumbnail} from "./Thumbnail.js";

let aNavsLink = document.querySelectorAll("nav a");
aNavsLink.forEach(function parcoursElement (element) {
  element.addEventListener("click", function gestionEvenement(evt) {
    evt.preventDefault();
    history.pushState(undefined, undefined, element.getAttribute("href"));
    ManageRoute();
  });
});

function ManageRoute() {
  const path = location.pathname;
  switch (path) {
    case '/editor':
        console.log('chargement /editor' );
        loadEditor();
        break;
    case '/thumbnail':
        console.log('chargement /thumbnail' );
        loadThumbnail();
        break;
  
    default:
        console.log('chargement /' );

        break;
  }
}
