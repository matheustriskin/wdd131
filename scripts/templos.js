const anoAtual = document.querySelector("#anoatual");
const ultimaModificacao = document.querySelector("#ultimaModificacao");
const menubutton = document.querySelector("#menubutton");
const menuitems = document.querySelector("#menuitems");

anoAtual.textContent = new Date().getFullYear();
ultimaModificacao.textContent = `Última modificação: ${document.lastModified}`;

menubutton.addEventListener("click", () => {
  menuitems.classList.toggle("abrir");
  menubutton.classList.toggle("abrir");
});