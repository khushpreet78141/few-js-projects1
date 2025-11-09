let boxLeft = document.querySelector(".boxLeft")
let rightLeft = document.querySelector(".boxRight")
let image1 = document.querySelectorAll("img")[0]
let image2 = document.querySelectorAll("img")[1]




boxLeft.addEventListener("click",()=>{
    boxLeft.classList.add("activeLeft")
    rightLeft.classList.remove("activeLeft")
    image2.classList.add("img")
    
})
rightLeft.addEventListener("click",()=>{
    rightLeft.classList.add("activeLeft")
    boxLeft.classList.remove("activeLeft")
    image1.classList.add("img")
    
})

