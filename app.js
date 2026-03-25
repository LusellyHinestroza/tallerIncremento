let muestra = document.getElementById("muestras");
let incremento = document.getElementById("incremento");
let decremento = document.getElementById("decremento");

incremento.addEventListener("click", function(){
  let valor_1 = parseInt(muestra.textContent);
  valor_1 = valor_1 + 1;
  muestra.textContent = valor_1; 

  if (valor_1 == 10) {
        muestra.classList.add("color");
  } else {
       muestra.classList.remove("color");
  }
})

decremento.addEventListener("click", function(){
    let valor_2 = parseInt(muestra.textContent);
    valor_2 = valor_2 - 1;
    muestra.textContent = valor_2;

    if (valor_2 == 10) {
        muestra.classList.add("color");
    } else {
       muestra.classList.remove("color");
    }
})





    
