import { getAllRessources } from "./ressources.js";

export function loadThumbnail() {
  const loadHtml = fetch("/pages/thumbnail.html").then(function (response) {
    return response.text();
  });
  loadHtml.then(function (html) {
    document.querySelector("article").innerHTML = html;
    makeThumbnail();
  });
}

const makeThumbnail = () => {
  const baseToClone = document.querySelector("#meme-demo");
  getAllRessources().then((content) => {
    content.memes.forEach((meme) => {
      const clonedNode = baseToClone.cloneNode(true);
      clonedNode.id = "meme-" + meme.id;
      clonedNode.setAttribute("href", "/editor/" + meme.id);
      clonedNode.querySelector("h3").innerHTML = meme.titre;
      const svg = clonedNode.querySelector("svg");
      const img = content.images.find((image) => image.id === meme.imageId);
      if (img) {
        svg.setAttribute("viewBox", `0 0 ${img.w} ${img.h}`);
        svg.querySelector("image").setAttribute("href", img.url);
      } else {
        svg.setAttribute("viewBox", "0 0 1000 1000");
        svg.querySelector("image").remove();
      }
      const text = svg.querySelector("text");
      text.setAttribute("x", meme.x);
      text.setAttribute("y", meme.y);
      text.setAttribute("font-style", meme.italic?'italic':'normal');
      text.setAttribute("text-decoration", meme.underline?'underline':'none');
      text.style.fontSize = meme.fontSize;
      text.style.fontWeight = meme.fontWeight;
      text.innerHTML = meme.text;
      baseToClone.parentElement.appendChild(clonedNode);
    });
  });
};
