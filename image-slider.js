
let imageCont = document.querySelector(".image-container")
let nextEl = document.querySelector(".fa-chevron-right")
let leftEl = document.querySelector(".fa-chevron-left")
const img = document.querySelectorAll("img")
let currentimage = 1;
let timeout;
leftEl.addEventListener("click",()=>{
    currentimage--
    clearTimeout(timeout)
    updateimage();

})
nextEl.addEventListener("click",()=>{
    currentimage++
    clearTimeout(timeout)
    updateimage();
})

function updateimage(){
    if(currentimage>img.length){
        currentimage = 1;

    }
    else if(currentimage < 1){
        currentimage = img.length
        
    }
    imageCont.style.transform = `translateX(-${(currentimage-1)*80}vw)`
    timeout = setTimeout(() => {
        currentimage++
        updateimage()
    }, 1000);
}




