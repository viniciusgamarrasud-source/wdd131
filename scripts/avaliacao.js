const parametros = new URLSearchParams(window.location.search);
let total = Number(localStorage.getItem("totalAvaliacoes")) || 0;

// Só conta quando a página é aberta com os dados do formulário
if (parametros.has("produto")) {
    total++;
    localStorage.setItem("totalAvaliacoes", total);
}

document.querySelector("#contador").textContent = `Avaliações concluídas: ${total}`;

document.querySelector("#currentyear").textContent = new Date().getFullYear();
document.querySelector("#lastModified").textContent = `Última modificação: ${document.lastModified}`;