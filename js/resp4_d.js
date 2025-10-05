const frm = document.querySelector("form"); // obtém elementos da página
const resp1 = document.querySelector("#outSimNao");
const resp2 = document.querySelector("#outTipo");

frm.addEventListener("submit", function(event) {
  event.preventDefault(); // evita envio do form e recarregamento

  // lê os valores e converte para número
  const ladoA = Number(document.querySelector("#inLadoA").value);
  const ladoB = Number(document.querySelector("#inLadoB").value);
  const ladoC = Number(document.querySelector("#inLadoC").value);

  // verifica se forma triângulo
  if (ladoA < ladoB + ladoC && ladoB < ladoA + ladoC && ladoC < ladoA + ladoB) {
    resp1.textContent = "Sim, forma um triângulo";

    // verifica o tipo
    if (ladoA === ladoB && ladoB === ladoC) {
      resp2.textContent = "Tipo: Equilátero";
    } else if (ladoA === ladoB || ladoB === ladoC || ladoA === ladoC) {
      resp2.textContent = "Tipo: Isósceles";
    } else {
      resp2.textContent = "Tipo: Escaleno";
    }

  } else {
    resp1.textContent = "Não forma um triângulo";
    resp2.textContent = "";
  }
});
