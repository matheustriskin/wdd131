const anoAtual = document.querySelector("#anoatual");
const ultimaModificacao = document.querySelector("#ultimaModificacao");
const contadorAvaliacoes = document.querySelector("#contadorAvaliacoes");

let totalAvaliacoes = Number(localStorage.getItem("totalAvaliacoes")) || 0;
totalAvaliacoes += 1;

localStorage.setItem("totalAvaliacoes", totalAvaliacoes);

contadorAvaliacoes.textContent = totalAvaliacoes;
anoAtual.textContent = new Date().getFullYear();
ultimaModificacao.textContent = `Última modificação: ${document.lastModified}`;
