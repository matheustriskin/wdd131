const produtos = [
  {
    id: "fc-1888",
    name: "Flux Capacitor",
    averagerating: 4.5,
  },
  {
    id: "fc-2050",
    name: "Power Laces",
    averagerating: 4.7,
  },
  {
    id: "fs-1987",
    name: "Time Circuits",
    averagerating: 3.5,
  },
  {
    id: "ac-2000",
    name: "Low Voltage Reactor",
    averagerating: 3.9,
  },
  {
    id: "jj-1969",
    name: "Warp Equalizer",
    averagerating: 5.0,
  },
];

const produtoSelect = document.querySelector("#produto");
const anoAtual = document.querySelector("#anoatual");
const ultimaModificacao = document.querySelector("#ultimaModificacao");

produtos.forEach((produto) => {
  const option = document.createElement("option");
  option.value = produto.id;
  option.textContent = produto.name;
  produtoSelect.appendChild(option);
});

anoAtual.textContent = new Date().getFullYear();
ultimaModificacao.textContent = `Última modificação: ${document.lastModified}`;
