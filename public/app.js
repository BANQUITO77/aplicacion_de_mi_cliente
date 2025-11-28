// =========================
// CARGAR GIFS DESDE EL SERVIDOR
// =========================

async function loadGifs() {
    const res = await fetch("/gifs");
    const gifs = await res.json();

    // ordena por popularidad
    gifs.sort((a, b) => b.popularidad - a.popularidad);

    const container = document.getElementById("gifContainer");
    if (!container) return;

    container.innerHTML = "";

    gifs.forEach(g => renderGif(g, container));
}

// =========================
// MOSTRAR GIF
// =========================

function renderGif(gif, container) {
    const card = document.createElement("div");
    card.className = "gif-card";

    card.innerHTML = `
        <p>${gif.titulo}</p>
        <img src="${gif.ruta}">
        <div class="star ${isFav(gif.id) ? "active" : ""}" onclick="toggleFav('${gif.id}')">★</div>
    `;

    container.appendChild(card);
}

// =========================
// SUBIDA DE GIF
// =========================

async function uploadGif() {
    const file = document.getElementById("gifInput").files[0];

    if (!file) return alert("Selecciona un archivo GIF");
    if (file.type !== "image/gif") return alert("Solo se permiten GIFS");

    const formData = new FormData();
    formData.append("gif", file);

    await fetch("/upload", {
        method: "POST",
        body: formData
    });

    loadGifs();
}

// =========================
// FAVORITOS (LocalStorage)
// =========================

function toggleFav(id) {
    let favs = JSON.parse(localStorage.getItem("favs") || "[]");

    if (favs.includes(id)) {
        favs = favs.filter(f => f !== id);
    } else {
        favs.push(id);
    }

    localStorage.setItem("favs", JSON.stringify(favs));
    location.reload();
}

function isFav(id) {
    const favs = JSON.parse(localStorage.getItem("favs") || "[]");
    return favs.includes(id);
}

// =========================
// CARGAR FAVORITOS
// =========================

async function loadFavs() {
    const res = await fetch("/gifs");
    const gifs = await res.json();

    const favs = JSON.parse(localStorage.getItem("favs") || "[]");
    const favGifs = gifs.filter(g => favs.includes(g.id));

    const container = document.getElementById("favContainer");
    if (!container) return;

    favGifs.forEach(g => renderGif(g, container));
}

document.addEventListener("DOMContentLoaded", () => {
    loadGifs();
    loadFavs();
});
