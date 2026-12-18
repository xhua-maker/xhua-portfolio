for(const type of ['contextmenu','dragstart','copy']){
  document.addEventListener(type,event=>{
    if(event.target.closest?.('img, .tile, article a, #viewer')) event.preventDefault()
  })
}
