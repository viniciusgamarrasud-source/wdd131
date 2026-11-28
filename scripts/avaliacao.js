let contador =
Number(localStorage.getItem("reviews")) || 0;

contador++;

localStorage.setItem(
    "reviews",
    contador
);

document.querySelector("#contador")
.textContent =
`Você enviou ${contador} avaliações.`;

document.querySelector("#currentyear").textContent =
new Date().getFullYear();

document.querySelector("#lastModified").textContent =
`Última Modificação: ${document.lastModified}`;