import { loadEditor } from "./Editor.js";
import { loadThumbnail } from "./Thumbnail.js";

export function ManageRoute() {
  const path = location.pathname;
  if (path.startsWith("/editor")) 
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
