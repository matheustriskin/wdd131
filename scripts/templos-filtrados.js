const anoAtual = document.querySelector("#anoatual");
const ultimaModificacao = document.querySelector("#ultimaModificacao");
const menubutton = document.querySelector("#menubutton");
const menuitems = document.querySelector("#menuitems");
const templeContainer = document.querySelector("#templeContainer");
const pageTitle = document.querySelector("#page-title");
const navLinks = document.querySelectorAll("nav a[data-filter]");

anoAtual.textContent = new Date().getFullYear();
ultimaModificacao.textContent = `Última modificação: ${document.lastModified}`;

menubutton.addEventListener("click", () => {
  menuitems.classList.toggle("abrir");
  menubutton.classList.toggle("abrir");
});

function createTempleCard(temple) {
  const card = document.createElement("section");
  card.classList.add("temple-card");

  const name = document.createElement("h2");
  name.textContent = temple.templeName;

  const location = document.createElement("p");
  location.innerHTML = `<strong>Localização:</strong> ${temple.location}`;

  const dedicated = document.createElement("p");
  dedicated.innerHTML = `<strong>Consagrado:</strong> ${temple.dedicated}`;

  const area = document.createElement("p");
  area.innerHTML = `<strong>Área:</strong> ${temple.area.toLocaleString("en-US")} ft²`;

  const image = document.createElement("img");
  image.src = temple.imageUrl;
  image.alt = temple.templeName;
  image.loading = "lazy";
  image.width = 400;
  image.height = 260;

  card.appendChild(name);
  card.appendChild(location);
  card.appendChild(dedicated);
  card.appendChild(area);
  card.appendChild(image);

  return card;
}

function displayTemples(templeList) {
  templeContainer.innerHTML = "";
  templeList.forEach((temple) => {
    templeContainer.appendChild(createTempleCard(temple));
  });
}

function getDedicatedYear(temple) {
  return Number(temple.dedicated.split(",")[0]);
}

function filterTemples(filter) {
  let filteredTemples = templos;
  let title = "Todos os Templos";

  if (filter === "old") {
    filteredTemples = templos.filter((temple) => getDedicatedYear(temple) < 1900);
    title = "Templos Antigos";
  } else if (filter === "new") {
    filteredTemples = templos.filter((temple) => getDedicatedYear(temple) > 2000);
    title = "Templos Novos";
  } else if (filter === "large") {
    filteredTemples = templos.filter((temple) => temple.area > 90000);
    title = "Templos Grandes";
  } else if (filter === "small") {
    filteredTemples = templos.filter((temple) => temple.area < 10000);
    title = "Templos Pequenos";
  }

  pageTitle.textContent = title;
  displayTemples(filteredTemples);
}

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();

    navLinks.forEach((navLink) => navLink.classList.remove("active"));
    link.classList.add("active");

    filterTemples(link.dataset.filter);
    menuitems.classList.remove("abrir");
    menubutton.classList.remove("abrir");
  });
});

displayTemples(templos);
