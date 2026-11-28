// ===========================
// FOOTER
// ===========================

document.querySelector("#currentyear").textContent =
    new Date().getFullYear();

document.querySelector("#lastModified").textContent =
    `Última Modificação: ${document.lastModified}`;

// ===========================
// MENU HAMBÚRGUER
// ===========================

const menuButton = document.querySelector("#menu");
const navigation = document.querySelector(".navigation");

menuButton.addEventListener("click", () => {
    navigation.classList.toggle("open");

    menuButton.textContent =
        navigation.classList.contains("open")
            ? "✖"
            : "☰";
});

// ===========================
// ARRAY DE TEMPLOS
// ===========================

const templos = [
{
    nomeDoTemplo: "Aba Nigeria",
    localizacao: "Aba, Nigéria",
    consagracao: "2005, 7 de agosto",
    area: 11500,
    urlDaImagem: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/aba-nigeria/400x250/aba-nigeria-temple-lds-273999-wallpaper.jpg"
},
{
    nomeDoTemplo: "Manti Utah",
    localizacao: "Manti, Utah, Estados Unidos",
    consagracao: "1888, 21 de maio",
    area: 74792,
    urlDaImagem: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/manti-utah/400x250/manti-temple-768192-wallpaper.jpg"
},
{
    nomeDoTemplo: "Payson Utah",
    localizacao: "Payson, Utah, Estados Unidos",
    consagracao: "2015, 7 de junho",
    area: 96630,
    urlDaImagem: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/payson-utah/400x225/payson-utah-temple-exterior-1416671-wallpaper.jpg"
},
{
    nomeDoTemplo: "Yigo Guam",
    localizacao: "Yigo, Guam",
    consagracao: "2020, 2 de maio",
    area: 6861,
    urlDaImagem: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/yigo-guam/400x250/yigo_guam_temple_2.jpg"
},
{
    nomeDoTemplo: "Washington D.C.",
    localizacao: "Kensington, Maryland, Estados Unidos",
    consagracao: "1974, 19 de novembro",
    area: 156558,
    urlDaImagem: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/washington-dc/400x250/washington_dc_temple-exterior-2.jpeg"
},
{
    nomeDoTemplo: "Lima Peru",
    localizacao: "Lima, Peru",
    consagracao: "1986, 10 de janeiro",
    area: 9600,
    urlDaImagem: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/lima-peru/400x250/lima-peru-temple-evening-1075606-wallpaper.jpg"
},
{
    nomeDoTemplo: "Cidade do México",
    localizacao: "Cidade do México, México",
    consagracao: "1983, 2 de dezembro",
    area: 116642,
    urlDaImagem: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/mexico-city-mexico/400x250/mexico-city-temple-exterior-1518361-wallpaper.jpg"
},
{
    nomeDoTemplo: "Fortaleza Brasil",
    localizacao: "Fortaleza, Brasil",
    consagracao: "2019, 2 de junho",
    area: 36425,
    urlDaImagem: "https://churchofjesuschristtemples.org/assets/img/temples/fortaleza-brazil-temple/fortaleza-brazil-temple-11029.jpg"
},
{
    nomeDoTemplo: "Paris França",
    localizacao: "Le Chesnay, França",
    consagracao: "2017, 21 de maio",
    area: 44175,
    urlDaImagem: "https://churchofjesuschristtemples.org/assets/img/temples/paris-france-temple/paris-france-temple-2054.jpg"
},
{
    nomeDoTemplo: "Roma Itália",
    localizacao: "Roma, Itália",
    consagracao: "2019, 10 de março",
    area: 41010,
    urlDaImagem: "https://churchofjesuschristtemples.org/assets/img/temples/rome-italy-temple/rome-italy-temple-65796.jpg"
}
];

// ===========================
// GALERIA
// ===========================

const gallery = document.querySelector(".gallery");

function displayTemples(filteredTemples) {

    gallery.innerHTML = "";

    filteredTemples.forEach((temple) => {

        const card = document.createElement("section");

        card.innerHTML = `
            <h3>${temple.nomeDoTemplo}</h3>

            <p><strong>Local:</strong> ${temple.localizacao}</p>

            <p><strong>Consagração:</strong> ${temple.consagracao}</p>

            <p><strong>Área:</strong> ${temple.area.toLocaleString()} pés²</p>

            <img
                src="${temple.urlDaImagem}"
                alt="${temple.nomeDoTemplo}"
                loading="lazy">
        `;

        gallery.appendChild(card);
    });
}

// ===========================
// INICIAL
// ===========================

displayTemples(templos);

// ===========================
// FILTROS
// ===========================

document.querySelector("#home").addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelector("main h2").textContent = "Página Inicial";
    displayTemples(templos);
});

document.querySelector("#old").addEventListener("click", (e) => {
    e.preventDefault();

    document.querySelector("main h2").textContent = "Antigo";

    displayTemples(
        templos.filter(
            temple => parseInt(temple.consagracao) < 1900
        )
    );
});

document.querySelector("#new").addEventListener("click", (e) => {
    e.preventDefault();

    document.querySelector("main h2").textContent = "Novo";

    displayTemples(
        templos.filter(
            temple => parseInt(temple.consagracao) > 2000
        )
    );
});

document.querySelector("#large").addEventListener("click", (e) => {
    e.preventDefault();

    document.querySelector("main h2").textContent = "Grande";

    displayTemples(
        templos.filter(
            temple => temple.area > 90000
        )
    );
});

document.querySelector("#small").addEventListener("click", (e) => {
    e.preventDefault();

    document.querySelector("main h2").textContent = "Pequeno";

    displayTemples(
        templos.filter(
            temple => temple.area < 10000
        )
    );
});