const input = document.getElementById("input")
const bottone = document.getElementById("btn-agg")
const lista = document.getElementById("lista")

bottone.addEventListener("click", function (e) {
  e.preventDefault()

  if (input.value === "") {
    alert("inserisci qualcosa")
    return
  }

  const li = document.createElement("li")
  li.innerText = input.value
  lista.appendChild(li)
  input.value = ""

  const bottoneDelete = document.createElement("button")
  li.appendChild(bottoneDelete)
  bottoneDelete.innerText = "X"
  bottoneDelete.classList.add("elimina")
  bottoneDelete.addEventListener("click", function () {
    lista.removeChild(li)
  })

  li.addEventListener("click", function () {
    li.classList.add("completato")
  })
})
