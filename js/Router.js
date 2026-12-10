import { loadEditor, routeRegex } from "./Editor.js";
import { loadThumbnail } from "./Thumbnail.js";

export function ManageRoute() {
  const path = location.pathname;
  if (routeRegex.exec(path)) 
  {
    console.log("chargement /editor");
    loadEditor();
  } 
  else if (path === "/thumbnail") 
  {
    console.log("chargement /thumbnail");
    loadThumbnail();
  } 
  else 
  {
    console.log("chargement /");
  }
}
