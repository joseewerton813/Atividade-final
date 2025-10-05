const frm = document.querySelector("form"); // obtém elementos da página
const resp1 = document.querySelector("#outTempo");
const resp2 = document.querySelector("#outTroco");

frm.addEventListener("submit", (e) => {
  e.preventDefault();

  const inValor = document.querySelector("#inValor");
  const valor = Number(inValor.value);

  if (valor === 0 || isNaN(valor)) {
    resp1.textContent = "Informe um valor válido!";
    resp2.textContent = "";
    inValor.focus();
    return;
  }

  let tempo = 0;
  let troco = 0;

  // Regras de cálculo conforme faixas de valor
  if (valor >= 1 && valor < 1.75) {
    tempo = 30;
    troco = valor - 1.00;
  } else if (valor >= 1.75 && valor < 3.00) {
    tempo = 60;
    troco = valor - 1.75;
  } else if (valor === 3.00) {
    tempo = 120;
    troco = valor - 3.00;
  } else {
    resp1.textContent = "Valor inválido (máximo R$ 3,00)";
    resp2.textContent = "";
    return;
  }

  resp1.textContent = `Tempo: ${tempo} minutos`;
  resp2.textContent = `Troco R$: ${troco.toFixed(2)}`;
});
