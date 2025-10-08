const input = document.getElementById("input")
const bottone = document.getElementById("btn-agg")
const lista = document.getElementById("lista")

const aggiungi = function () {
  bottone.addEventListener("click", function (e) {
    e.preventDefault()

    const li = document.createElement("li")
    li.innerText = input.value

    const bottoneElimina = document.createElement("button")
    bottoneElimina.innerText = "X"
    bottoneElimina.classList.add("elimina")

    bottoneElimina.addEventListener("click", function () {
      lista.removeChild(li)
    })

    li.appendChild(bottoneElimina)
    lista.appendChild(li)

    input.value = ""

    li.addEventListener("click", function () {
      li.classList.add("completato")
    })
  })
}

aggiungi()
