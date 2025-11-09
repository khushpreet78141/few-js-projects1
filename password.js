const inputEl = document.querySelector("input")
const copyEl = document.querySelector(".fa-solid.fa-copy")
const buttonEl = document.getElementById("btn")
const alertcontainerEl = document.querySelector(".alert-container")

copyEl.addEventListener("click",()=>{
    copypassword()
    if(inputEl.value){
        alertcontainerEl.classList.remove("active")
        setTimeout(() => {
            alertcontainerEl.classList.add("active")
            
        }, 2000);
    }

})
buttonEl.addEventListener("click",()=>{
    random();
})
function random(){
    const upperalphas = "0123456789abcdefghijklmnopqrstuvwxtz!@#$%^&*()_+?:{}[]ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let password = "";
    const passwordLength = 14;
    for (let index = 0; index < passwordLength; index++) {
        let rndmnum = Math.floor(Math.random() * upperalphas.length)
        password+=upperalphas.substring(rndmnum,rndmnum+1)
            
    }
    inputEl.value = password;
    alertcontainerEl.textContent = password + 'copied'   
}
function copypassword(){
    inputEl.select();
    inputEl.setSelectionRange(0,9999);
    navigator.clipboard.writeText(inputEl.value);
    alertcontainerEl.textContent = "Password copied!";
}
