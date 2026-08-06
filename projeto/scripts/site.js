const anoAtual = document.querySelector("#anoatual");
const ultimaModificacao = document.querySelector("#ultimaModificacao");
const menuButton = document.querySelector("#menuButton");
const nav = document.querySelector("nav");

const curiosidades = [
  {
    categoria: "ingredientes",
    titulo: "Guaraná também contribui com cafeína",
    texto: "O guaraná é uma planta brasileira usada em alguns energéticos e pode ser outra fonte de cafeína no rótulo.",
  },
  {
    categoria: "ingredientes",
    titulo: "Taurina não é cafeína",
    texto: "A taurina é um composto diferente da cafeína e aparece em muitas fórmulas de bebidas energéticas.",
  },
  {
    categoria: "mercado",
    titulo: "Sabores cítricos são populares",
    texto: "Muitas marcas usam sabores cítricos porque eles combinam com a sensação refrescante e intensa do produto.",
  },
  {
    categoria: "consumo",
    titulo: "Atenção ao rótulo",
    texto: "Ler a quantidade de cafeína e açúcar ajuda a comparar produtos de forma mais consciente.",
  },
  {
    categoria: "consumo",
    titulo: "Zero açúcar não significa sem cafeína",
    texto: "Uma versão zero açúcar pode continuar tendo cafeína e outros estimulantes.",
  },
];

const ingredientes = [
  {
    nome: "Cafeína",
    descricao: "Ingrediente estimulante comum em energéticos. A quantidade varia conforme a lata, porção ou produto.",
  },
  {
    nome: "Taurina",
    descricao: "Composto presente em várias fórmulas. Ele não é açúcar e não é a mesma coisa que cafeína.",
  },
  {
    nome: "Vitaminas do complexo B",
    descricao: "Aparecem em muitos rótulos e são usadas na comunicação sobre metabolismo energético.",
  },
  {
    nome: "Guaraná",
    descricao: "Ingrediente de origem vegetal associado ao Brasil e também relacionado à presença de cafeína.",
  },
  {
    nome: "Açúcares ou adoçantes",
    descricao: "Versões tradicionais podem ter açúcar; versões zero normalmente usam adoçantes.",
  },
  {
    nome: "Aromas e acidulantes",
    descricao: "Ajudam a construir o sabor, principalmente em bebidas gaseificadas e cítricas.",
  },
];

function atualizarRodape() {
  if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
  }

  if (ultimaModificacao) {
    ultimaModificacao.textContent = `Última modificação: ${document.lastModified}`;
  }
}

function configurarMenu() {
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      nav.classList.toggle("open");
      menuButton.classList.toggle("open");
    });
  }

  document.querySelectorAll("nav a").forEach((link) => {
    if (link.getAttribute("href") === window.location.pathname.split("/").pop()) {
      link.classList.add("active");
    }
  });
}

function mostrarCuriosidadeRapida() {
  const alvo = document.querySelector("#curiosidadeRapida");
  const botao = document.querySelector("#novaCuriosidade");

  if (!alvo || !botao) {
    return;
  }

  function renderizarCuriosidade() {
    const indice = Math.floor(Math.random() * curiosidades.length);
    const item = curiosidades[indice];
    alvo.textContent = `${item.titulo}: ${item.texto}`;
  }

  botao.addEventListener("click", renderizarCuriosidade);
  renderizarCuriosidade();
}

function renderizarIngredientes() {
  const container = document.querySelector("#ingredientesContainer");

  if (!container) {
    return;
  }

  container.innerHTML = ingredientes
    .map((item) => `<article class="ingredient-card"><h2>${item.nome}</h2><p>${item.descricao}</p></article>`)
    .join("");
}

function avaliarCafeina() {
  const input = document.querySelector("#cafeinaInput");
  const botao = document.querySelector("#avaliarCafeina");
  const resultado = document.querySelector("#resultadoCafeina");

  if (!input || !botao || !resultado) {
    return;
  }

  botao.addEventListener("click", () => {
    const valor = Number(input.value);

    if (!valor) {
      resultado.textContent = "Digite um valor válido para avaliar.";
    } else if (valor <= 80) {
      resultado.textContent = `${valor} mg: quantidade moderada em comparação com muitos energéticos.`;
    } else if (valor <= 200) {
      resultado.textContent = `${valor} mg: quantidade comum em vários produtos; vale observar o consumo total no dia.`;
    } else {
      resultado.textContent = `${valor} mg: quantidade alta; confira o rótulo e evite somar muitas fontes de cafeína.`;
    }
  });
}

function renderizarCuriosidades(filtro = "todos") {
  const lista = document.querySelector("#listaCuriosidades");

  if (!lista) {
    return;
  }

  const itens = filtro === "todos" ? curiosidades : curiosidades.filter((item) => item.categoria === filtro);

  lista.innerHTML = itens
    .map((item) => `<article class="curiosity-card"><h2>${item.titulo}</h2><p>${item.texto}</p><small>Categoria: ${item.categoria}</small></article>`)
    .join("");

  localStorage.setItem("categoriaFavorita", filtro);
  atualizarPreferencia();
}

function configurarFiltros() {
  const botoes = document.querySelectorAll(".filter-btn");

  if (!botoes.length) {
    return;
  }

  botoes.forEach((botao) => {
    botao.addEventListener("click", () => {
      botoes.forEach((item) => item.classList.remove("active-filter"));
      botao.classList.add("active-filter");
      renderizarCuriosidades(botao.dataset.filter);
    });
  });

  const salvo = localStorage.getItem("categoriaFavorita") || "todos";
  const botaoInicial = document.querySelector(`[data-filter="${salvo}"]`) || document.querySelector('[data-filter="todos"]');
  botaoInicial.classList.add("active-filter");
  renderizarCuriosidades(salvo);
}

function atualizarPreferencia() {
  const preferenciaTexto = document.querySelector("#preferenciaTexto");

  if (!preferenciaTexto) {
    return;
  }

  const preferencia = localStorage.getItem("categoriaFavorita") || "todos";
  preferenciaTexto.textContent = `Categoria salva neste navegador: ${preferencia}.`;
}

function configurarFormulario() {
  const form = document.querySelector("#contatoForm");
  const confirmacao = document.querySelector("#confirmacaoContato");

  if (!form || !confirmacao) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const dados = {
      nome: document.querySelector("#nome").value,
      email: document.querySelector("#email").value,
      interesse: document.querySelector("#interesse").value,
      tipo: document.querySelector('input[name="tipo"]:checked').value,
      mensagem: document.querySelector("#mensagem").value,
    };

    const total = Number(localStorage.getItem("mensagensEnviadas")) || 0;
    localStorage.setItem("mensagensEnviadas", total + 1);
    localStorage.setItem("ultimoContato", JSON.stringify(dados));

    confirmacao.hidden = false;
    confirmacao.innerHTML = `<h2>Mensagem registrada!</h2><p>Obrigado, ${dados.nome}. Seu interesse em ${dados.interesse} foi salvo neste navegador.</p><p>Total de mensagens enviadas: ${total + 1}.</p>`;
    form.reset();
  });
}

atualizarRodape();
configurarMenu();
mostrarCuriosidadeRapida();
renderizarIngredientes();
avaliarCafeina();
configurarFiltros();
configurarFormulario();
