let botão = document.querySelector(".botaozin")


function aoclicar(input1, input2) {

    let min = Math.ceil(document.querySelector("#input1").value)
    let max = Math.floor(document.querySelector("#input2").value)

   const result = Math.floor(Math.random()*(max - min+1))+min;

   const showResult= document.querySelector (".paragrafo-vazio")
   showResult.textContent = result
}