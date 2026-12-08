function loadThumbnail() {
    const loadHtml=fetch('/pages/thumbnail.html').then(function (response) {
        return response.text()
    })
    loadHtml.then(function (html) {
        document.querySelector('article').innerHTML=html
    })
}

function makeMemeFromModel(modelId, memeDatas) {
    const initialModel=document.getElementById(modelId)
    const model=initialModel.cloneNode(true)
    const svg=model.querySelector('svg')
    model.querySelector('h3').innerHTML=memeDatas.titre
    if(memeDatas.imageId===-1){
        svg.querySelector('image').remove()
        svg.setAttribute('viewBox','0 0 1000 1000')
    }
    else{
        debugger;
        svg.querySelector('image').remove()
        svg.setAttribute('viewBox','0 0 1000 1000')
    }
    const text=svg.querySelector('text')
    text.textContent=memeDatas.text
    text.setAttribute('x',memeDatas.x)
    text.setAttribute('y',memeDatas.y)
    model.id="meme-"+memeDatas.id

    initialModel.parentElement.append(model)
    
}