const anoAtual = document.querySelector("#anoatual");
const ultimaModificacao = document.querySelector("#ultimaModificacao");
const sensacaoTermica = document.querySelector("#sensacaoTermica");

const temperatura = 8;
const velocidadeVento = 10;

anoAtual.textContent = new Date().getFullYear();
ultimaModificacao.textContent = `Última modificação: ${document.lastModified}`;

function calcularSensacaoTermica(temperatura, velocidadeVento) {
  return 13.12 + 0.6215 * temperatura - 11.37 * velocidadeVento ** 0.16 + 0.3965 * temperatura * velocidadeVento ** 0.16;
}

if (temperatura <= 10 && velocidadeVento > 4.8) {
  sensacaoTermica.textContent = `${calcularSensacaoTermica(temperatura, velocidadeVento).toFixed(1)} °C`;
} else {
  sensacaoTermica.textContent = "N/A";
}
