import { ManageRoute } from "./Router.js";
let aNavsLink = document.querySelectorAll("nav a");
aNavsLink.forEach(function parcoursElement (element) {
  element.addEventListener("click", function gestionEvenement(evt) {
    evt.preventDefault();
    history.pushState(undefined, undefined, element.getAttribute("href"));
    ManageRoute();
  });
});

document.addEventListener('DOMContentLoaded',ManageRoute)