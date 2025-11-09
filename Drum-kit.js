let boxEl = document.querySelector(".box")
const kits = ["crash", "kick", "snare", "tom"];
kits.forEach((kit) => {
    const btnEl = document.createElement("button")
    btnEl.innerText = kit
    boxEl.appendChild(btnEl)
    const img = document.createElement("img")
    img.src = "Drum-kit/"+kit+".png"
    btnEl.appendChild(img)
    const audioplayEl = document.createElement("audio")
    audioplayEl.src = "Drum-kit/"+kit+".mp3"
    boxEl.appendChild(audioplayEl)
    btnEl.addEventListener("click",()=>{
        audioplayEl.play()
    })
    window.addEventListener("keydown",(e)=>{
    if(e.key == kit.slice(0,1)){
        audioplayEl.play()
        btnEl.style.transform = "scale(0.9)"
        setTimeout(() => {
            btnEl.style.transform = "scale(1)"
        }, 100);
    }
    

})

});



