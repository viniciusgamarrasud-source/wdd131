const especiesPeixes = [
  {
    nome: "Jundiá",
    cientifico: "Rhamdia quelen",
    modalidade: "barranca",
    modalidadeTexto: "Barranca e Embarcado",
    isca: "Minhoca, coração de boi, massa e fígado de frango",
    tamanhoMinimo: "25 cm",
    imagem: "image/jundia.svg",
    descricao: "Peixe de couro muito ativo ao entardecer e à noite nos remansos e poços fundos do Rio Gravataí."
  },
  {
    nome: "Traíra",
    cientifico: "Hoplias malabaricus",
    modalidade: "barranca",
    modalidadeTexto: "Barranca (Vegetação Marginal)",
    isca: "Frog (sapinho), spinner, lambari vivo e filé de peixe",
    tamanhoMinimo: "30 cm",
    imagem: "image/traira.svg",
    descricao: "Predadora de emboscada encontrada junto aos aguapés e margens rasas próximas ao Banhado Grande."
  },
  {
    nome: "Pintado",
    cientifico: "Pseudoplatystoma corruscans",
    modalidade: "embarcado",
    modalidadeTexto: "Embarcado (Canal Principal)",
    isca: "Tuvira viva, mussum e iscas de fundo pesadas",
    tamanhoMinimo: "85 cm",
    imagem: "image/pintado.svg",
    descricao: "Peixe nobre de grande porte que busca os canais mais profundos e estruturados do leito do rio."
  },
  {
    nome: "Piava",
    cientifico: "Megaleporinus obtusidens",
    modalidade: "embarcado",
    modalidadeTexto: "Embarcado e Barranca Funda",
    isca: "Milho azedo, massa de farinha, caramujo e minhoca",
    tamanhoMinimo: "30 cm",
    imagem: "image/piava.svg",
    descricao: "Espécie brigadora que exige ceva leve e anzóis pequenos encastoados com linha fina."
  }
];

const equipamentosComparativos = [
  {
    modalidade: "Pesca de Barranca",
    vara: "1,80 m a 2,40 m (ação média)",
    linha: "Monofilamento 0,30 mm a 0,35 mm",
    anzol: "Maruseigo nº 12 a 16 ou Chinu nº 6",
    alvo: "Jundiá, Traíra e Lambari"
  },
  {
    modalidade: "Pesca Embarcada",
    vara: "1,65 m a 2,10 m (ação média-pesada)",
    linha: "Multifilamento 20 lb a 30 lb com líder",
    anzol: "Circle Hook 3/0 a 5/0 ou encastoado",
    alvo: "Pintado, Piava e Traíra grande"
  },
  {
    modalidade: "Baitcasting (Artificial)",
    vara: "1,68 m a 1,83 m (ação rápida)",
    linha: "Multifilamento 0,20 mm + líder fluorcarbono",
    anzol: "Anti-enrosco (frogs e soft baits)",
    alvo: "Traíra em áreas de aguapé"
  }
];

function configurarMenuMobile() {
  const botaoMenu = document.querySelector("#menu-toggle");
  const navegacao = document.querySelector("#primary-nav");

  if (botaoMenu && navegacao) {
    botaoMenu.addEventListener("click", () => {
      navegacao.classList.toggle("open");
      const aberto = navegacao.classList.contains("open");
      botaoMenu.textContent = aberto ? "✕" : "☰";
      botaoMenu.setAttribute("aria-expanded", `${aberto}`);
    });
  }
}

function verificarStatusPiracema() {
  const alertaEl = document.querySelector("#piracema-status");
  if (!alertaEl) return;

  const mesAtual = new Date().getMonth() + 1;

  if (mesAtual >= 11 || mesAtual <= 1) {
    alertaEl.innerHTML = `
      <strong>Atenção — Período de Defeso (Piracema) Ativo:</strong> 
      Entre novembro e janeiro, a pesca de espécies nativas na bacia hidrográfica sofre restrições legais para reprodução. Consulte as normas vigentes antes de pescar.
    `;
  } else {
    alertaEl.innerHTML = `
      <strong>Status Atual — Temporada de Pesca Aberta:</strong> 
      Fora do período de defeso da piracema. Respeite sempre os tamanhos mínimos de captura, a cota permitida e as áreas de preservação do Banhado Grande.
    `;
  }
}

function renderizarEspecies(filtro) {
  const container = document.querySelector("#especies-container");
  if (!container) return;

  const listaFiltrada = filtro === "todos"
    ? especiesPeixes
    : especiesPeixes.filter((peixe) => peixe.modalidade === filtro);

  container.innerHTML = listaFiltrada.map((peixe) => `
    <article class="card">
      <img src="${peixe.imagem}" alt="Ilustração do peixe ${peixe.nome}" width="400" height="220" loading="lazy">
      <span class="badge">${peixe.modalidadeTexto}</span>
      <h3>${peixe.nome} <em>(${peixe.cientifico})</em></h3>
      <p>${peixe.descricao}</p>
      <p><strong>Iscas recomendadas:</strong> ${peixe.isca}</p>
      <p><strong>Tamanho mínimo de referência:</strong> ${peixe.tamanhoMinimo}</p>
    </article>
  `).join("");
}

function configurarFiltrosEspecies() {
  const botoesFiltro = document.querySelectorAll(".filter-btn");
  if (!botoesFiltro.length) return;

  const filtroSalvo = localStorage.getItem("filtroModalidadeGravatai") || "todos";
  renderizarEspecies(filtroSalvo);

  botoesFiltro.forEach((botao) => {
    if (botao.dataset.filter === filtroSalvo) {
      botao.classList.add("active");
    } else {
      botao.classList.remove("active");
    }

    botao.addEventListener("click", () => {
      const escolhido = botao.dataset.filter;
      localStorage.setItem("filtroModalidadeGravatai", escolhido);

      botoesFiltro.forEach((btn) => btn.classList.remove("active"));
      botao.classList.add("active");
      renderizarEspecies(escolhido);
    });
  });
}

function renderizarTabelaEquipamentos() {
  const corpoTabela = document.querySelector("#tabela-equipamentos-body");
  if (!corpoTabela) return;

  corpoTabela.innerHTML = equipamentosComparativos.map((item) => `
    <tr>
      <td><strong>${item.modalidade}</strong></td>
      <td>${item.vara}</td>
      <td>${item.linha}</td>
      <td>${item.anzol}</td>
      <td>${item.alvo}</td>
    </tr>
  `).join("");
}

function configurarFormularioRelato() {
  const form = document.querySelector("#relato-form");
  const resultadoEl = document.querySelector("#relato-feedback");
  const contadorEl = document.querySelector("#contador-relatos");

  if (!form) return;

  let totalRelatos = Number(localStorage.getItem("relatosGravataiCount")) || 0;
  if (contadorEl) {
    contadorEl.textContent = `${totalRelatos}`;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nome = document.querySelector("#nome-pescador").value.trim().replace(/</g, "&lt;");
    const localPesca = document.querySelector("#ponto-pesca").value;
    const especie = document.querySelector("#especie-capturada").value;

    totalRelatos += 1;
    localStorage.setItem("relatosGravataiCount", `${totalRelatos}`);

    if (contadorEl) {
      contadorEl.textContent = `${totalRelatos}`;
    }

    if (resultadoEl) {
      resultadoEl.innerHTML = `
        <div class="feedback-box">
          <p><strong>Relato registrado com sucesso, ${nome}!</strong></p>
          <p>Ponto informado: <strong>${localPesca}</strong> | Espécie principal: <strong>${especie}</strong>.</p>
          <p>Total de relatos enviados neste navegador: <strong>${totalRelatos}</strong>.</p>
        </div>
      `;
    }

    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  configurarMenuMobile();
  verificarStatusPiracema();
  configurarFiltrosEspecies();
  renderizarTabelaEquipamentos();
  configurarFormularioRelato();
});