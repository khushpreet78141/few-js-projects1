const plusEl = document.querySelectorAll(".fa-plus")
const questionDiv = document.querySelectorAll(".question")
let paras = document.querySelectorAll("p")
const minusEl = document.querySelectorAll(".minus-icon")
//const ques1 = document.querySelector(".ques1")





plusEl.forEach((plus,indx)=> {
    plus.addEventListener("click",()=>{
        
        questionDiv[indx].classList.toggle("show-text")


        

    })
    
});
minusEl.forEach((minus,indx)=> {
    minus.addEventListener("click",()=>{
        
        questionDiv[indx].classList.toggle("show-text")


        

    })
    
});

