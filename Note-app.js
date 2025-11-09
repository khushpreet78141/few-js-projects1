const containerEl = document.querySelector(".container")
const addbtn = document.getElementById("add")
const addEl = document.querySelector(".addBtn")
const inputBox = document.querySelector(".box")






function addNote(){


    addbtn.addEventListener("click", () => {

        const boxEl = document.createElement("div")
        boxEl.classList.add("box")
        boxEl.innerHTML = `<textarea name="note" id="input" placeholder="enter your note here"></textarea>`
        boxEl.addEventListener("dblclick", () => {
            let warning = confirm("do you really want to delete this note?")
            if (warning) {
                containerEl.removeChild(boxEl)

            }
        })
        containerEl.insertBefore(boxEl, addEl)
        

    })


}



addNote()















