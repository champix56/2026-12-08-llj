import { loadEditor } from "./Editor.js";
import { loadThumbnail } from "./Thumbnail.js";
export const toto='kugfkugfvlujh'
export function ManageRoute() {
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