const buttonEl = document.getElementById("btn")
const crossEl = document.querySelector(".fa-xmark")
const backBox = document.querySelector(".back")
const containerEl = document.querySelector(".background")


buttonEl.addEventListener("click",()=>{
    backBox.classList.add("active");
    containerEl.classList.add("active");

    
})
crossEl.addEventListener("click",()=>{
    backBox.classList.remove("active");
    containerEl.classList.remove("active");
})


