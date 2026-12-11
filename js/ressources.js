
const REST_URL='http://localhost:5635'
export const emptyMeme = {
  titre: '',
  text: '',
  x: 0,
  y: 17,
  fontWeight: '500',
  fontSize: 30,
  underline: false,
  italic: false,
  imageId: 2,
  color: '#000000',
  frameSizeX: 0,
  frameSizeY: 0
}
let imagesPromise;
export function getImagesPromise() {
  if(imagesPromise!==undefined)return imagesPromise;
  else{
    imagesPromise = fetch(REST_URL+'/images').then(response=>response.json())
    return imagesPromise
  }
}

let memesPromise;
/**
 *  fonction de chargement des memes par promise 
 * @param {boolean} forceReload valeur par defaut : false, force le rechargement de la liste pour mettre a jour la liste
 * @returns {Promise<Array<Meme>>}
 */
export function getMemesPromise(forceReload=false) {
  if (memesPromise !== undefined && forceReload===false) {
    return memesPromise;
  } else {
    memesPromise= fetch(REST_URL + "/memes").then((response) =>
      response.json(),
    );
    return memesPromise;
  }
}
export const getAllRessources=()=>{
  const prMeme=getMemesPromise();
  const prImages=getImagesPromise();
  return Promise.all([prImages,prMeme]).then(prsContent=>{return {memes:prsContent[1],images:prsContent[0]}})
}
/**
 * sauv d'un meme soit nouveau (sans presence du champs id) soit deja existant (presence du champs id)
 * @param {Meme} meme meme a sauvgarder
 * @returns {Promise<Meme>} promise de suvgarde avec la version renvoyé du serveur (ajout de l'id si nouveau)
 */
export const saveMeme=(meme)=>{
  const prResponseToJson=fetch(`${REST_URL}/meme${meme.id!==0?'/'+meme.id:''}`,{
    method:meme.id!==0?'PUT':'POST',
    headers:{
      "Content-Type":'text/json'
    },
    body:JSON.stringify(meme)
  }).then(r=>r.json())
  //on met a jour toute la liste pour tous les prochain getMemesPromise en redeclenchant le fetch
  getMemesPromise(true)
  return prResponseToJson;
}

export function getAllPromises(){
  return Promise.all([getImagesPromise(),getMemesPromise()]).then(arr=>{
    return {memes:arr[1], images:arr[0]}
  })
}