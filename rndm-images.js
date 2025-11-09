let imageholder = document.querySelector(".images")
let buttonEl = document.getElementById("btn")


function randomNumber() {
    for (let index = 0; index < 10; index++) {
        let newImg = document.createElement("img");
        let rndm = Math.floor(Math.random() * 200);
        let path = `https://picsum.photos/300?random=${rndm}`;
        newImg.src = path;
        imageholder.appendChild(newImg);

    }
   


}
buttonEl.addEventListener("click", () => {
    randomNumber()

})