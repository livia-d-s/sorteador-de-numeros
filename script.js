let botão = document.querySelector(".botaozin")


function aoclicar(input1, input2) {

    let min = Math.ceil(document.querySelector("#input1").value)
    let max = Math.floor(document.querySelector("#input2").value)

   const result = Math.floor(Math.random()*(max - min+1))+min;

   const showResult= document.querySelector (".paragrafo-vazio")
   showResult.textContent = result

   if (result >0) {
    const botaoSortearNovamente = document.querySelector(".botaozin")

   botaoSortearNovamente.innerHTML = (`Sortear novamente`)
   }

   if (min===0 && max === 0) {
    showResult.innerHTML = (`Digite um valor válido`)
    showResult.style.color = "#ff0000ff";

    return
   }
}