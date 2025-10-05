const resp = document.getElementById("resp");
const btResultado = document.getElementById("btResultado");

function verificarVelocidade() {
  // pega os elementos input
  var inVelPermitida = document.getElementById("inVelPermitida");
  var inVelCondutor = document.getElementById("inVelCondutor");

  // converte os valores para número
  var velocidadePerm = Number(inVelPermitida.value);
  var velocidadeCond = Number(inVelCondutor.value);

  // validação simples
  if (isNaN(velocidadePerm) || isNaN(velocidadeCond)) {
    resp.innerText = "Por favor, preencha as velocidades corretamente.";
    return;
  }

  // verifica velocidade
  if (velocidadeCond >= velocidadePerm) {
    resp.innerText = `${velocidadeCond} km/h está acima do permitido!`;
  } else {
    resp.innerText = `${velocidadeCond} km/h está dentro do limite, pode continuar.`;
  }
}

// associa o evento de click fora da função
btResultado.addEventListener("click", verificarVelocidade);
